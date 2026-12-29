import { isValidChoice } from './choice.js';
import { runHook } from './hooks.js';

// Decides what may run. Everything optional is off until a valid choice allows it. A withdrawal counts at once, before any
// callback; a service starts only after its callbacks, its own code and the services it depends on said yes.
export function createEngine(config, deps) {
  const required = new Set(config.categories.filter((c) => c.required === true).map((c) => c.id));
  const used = new Set(config.services.map((s) => s.category));
  // a category without services is a target of its own
  const services = config.services.concat(config.categories.filter((c) => !used.has(c.id))
    .map((c) => ({ id: c.id, category: c.id, priority: 100, dependsOn: [], storage: [], scripts: [] })));
  const byId = new Map(services.map((s) => [s.id, s]));
  const optional = services.filter((s) => !required.has(s.category)).map((s) => s.id);
  const always = services.filter((s) => required.has(s.category)).map((s) => s.id);
  const order = startOrder(services);

  let choice = null;
  let status = 'ask';
  let decision = []; // the optional services the visitor allowed
  let page = 0;
  let stopping = Promise.resolve();
  const active = new Set(); // running on this page
  const settled = new Set(); // targets whose "active" callbacks have run
  const announced = new Set(); // targets reported as granted: their scripts and callbacks have run
  const runs = new Map(); // service => number of its current start; a withdrawal makes older starts stop
  const pending = new Set();
  const asking = new Set(); // allowed on this page, but a callback of the website has not answered yet
  const refused = new Set(); // allowed, but a callback said no, or its code did not load
  const tasks = new Map(); // service => its latest start
  const loaded = new Map(); // address => its loading; a script runs once per page
  const hooks = [];
  const listeners = [];
  const waiting = [];

  const categoryOf = (id) => byId.get(id).category;
  const members = (category) => services.filter((s) => s.category === category).map((s) => s.id);
  const isAllowed = (id) => always.indexOf(id) >= 0 || decision.indexOf(id) >= 0;

  function isGranted(target) {
    if (byId.has(target)) {
      return active.has(target);
    }
    return used.has(target) && members(target).every((id) => active.has(id));
  }

  // Whether the visitor allows a service and nothing on this page speaks against it. It does not matter whether its scripts have loaded. undefined: a callback is still being asked.
  function answer(id) {
    if (order.indexOf(id) < 0 || !isAllowed(id) || refused.has(id)) {
      return false;
    }
    const needed = byId.get(id).dependsOn.map(answer);
    if (needed.indexOf(false) >= 0) {
      return false;
    }
    return asking.has(id) || needed.indexOf(undefined) >= 0 ? undefined : true;
  }

  function safely(fn, ...args) {
    try {
      fn(...args);
    } catch (e) {
      deps.warn('a call failed', e);
    }
  }

  const tellSignals = () => deps.signals(isGranted, choice ? choice.time : 0);

  function emit(name, target, detail) {
    listeners.slice().forEach((l) => {
      if (l.name === name && (l.target === '*' || l.target === target)) {
        safely(l.fn, { target, ...detail });
      }
    });
  }

  // Runs the callbacks of one target one after the other. Returns false when one of them says no, fails or takes too long.
  // still: which services are still meant, asked before every callback. A withdrawal in between ends the round.
  async function fire(name, target, list, context, still = () => true) {
    let ok = true;
    const late = settled.has(target); // then hooks() itself runs what is added from now on
    for (let i = 0, end = hooks.length; i < (late ? end : hooks.length); i++) {
      const h = hooks[i];
      if (h.target === target && typeof h.map[name] === 'function') {
        const services = list.filter(still);
        if (!services.length) {
          return false;
        }
        const result = await runHook(h.map[name], { target, services, ...context, language: deps.language() }, config.callbackTimeout);
        if (!result.ok) {
          deps.warn(name + ' of "' + target + '" failed', result.error);
        }
        ok = ok && result.ok && result.value !== false;
      }
    }
    return ok;
  }

  const groupsOf = (list) => config.categories.map((c) => [c.id, list.filter((id) => categoryOf(id) === c.id && id !== c.id)]).filter((g) => g[1].length);

  function flush() {
    waiting.slice().forEach((w) => {
      if (announced.has(w.target) && (w.page < 0 || (w.everyPage && w.page < page))) {
        w.page = page;
        safely(w.fn, { target: w.target });
      }
    });
  }

  function announce(id, context) {
    const category = categoryOf(id);
    const add = (target) => {
      if (!announced.has(target)) {
        announced.add(target);
        emit('granted', target, context);
      }
    };
    add(id);
    if (isGranted(category) && members(category).every((other) => announced.has(other))) {
      add(category);
    }
    flush();
  }

  function loadOnce(url) {
    if (!loaded.has(url)) {
      const loading = Promise.resolve(deps.loadScript(url));
      loaded.set(url, loading);
      loading.catch(() => loaded.delete(url));
    }
    return loaded.get(url);
  }

  async function activate(id, run, isLoad, context) {
    const service = byId.get(id);
    const alive = () => runs.get(id) === run && isAllowed(id);
    if (!alive() || !service.dependsOn.every((other) => active.has(other))) {
      return;
    }
    active.add(id);
    asking.delete(id);
    tellSignals();
    let complete = true;
    for (const url of service.scripts) {
      try {
        await loadOnce(url);
      } catch (e) {
        complete = false;
        deps.warn('a script of "' + id + '" did not load', e);
        break;
      }
      if (!alive()) {
        return;
      }
    }
    await deps.release(id);
    if (complete && alive()) {
      await fire('active', id, [id], context, alive);
      if (alive()) {
        settled.add(id);
      }
    }
    if (!isLoad && alive()) {
      await fire('afterGrant', id, [id], context, alive);
    }
    if (alive()) {
      announce(id, context);
    }
  }

  async function startServices(ids, isLoad, context) {
    const list = order.filter((id) => ids.indexOf(id) >= 0 && !active.has(id) && !pending.has(id));
    const run = new Map();
    const known = new Map(); // service => tells those that depend on it how its start went on
    list.forEach((id) => {
      pending.add(id);
      run.set(id, (runs.get(id) || 0) + 1);
      runs.set(id, run.get(id));
      tasks.set(id, new Promise((resolve) => known.set(id, resolve)));
    });
    const alive = (id) => runs.get(id) === run.get(id) && isAllowed(id);
    const off = new Set();
    try {
      const needsCode = (id) => ['*', id, categoryOf(id)].some((t) => config.codeTargets.indexOf(t) >= 0);
      if (list.some(needsCode)) {
        try {
          await deps.loadCode();
        } catch (e) {
          deps.warn('the own code of this banner did not load', e);
          list.filter(needsCode).forEach((id) => off.add(id));
        }
      }
      if (!isLoad && list.length) {
        if (!(await fire('beforeGrant', '*', list, context, alive))) {
          return;
        }
        for (const [category, own] of groupsOf(list)) {
          if (!(await fire('beforeGrant', category, own, context, alive))) {
            own.forEach((id) => off.add(id));
          }
        }
      }
      const started = [];
      for (const id of list) {
        // the order is fixed: whoever comes later also waits for the services this one depends on
        await Promise.all(byId.get(id).dependsOn.map((other) => tasks.get(other)));
        if (!off.has(id) && alive(id) && (isLoad || (await fire('beforeGrant', id, [id], context, alive))) && alive(id)) {
          const task = activate(id, run.get(id), isLoad, context);
          known.get(id)(task);
          started.push(task);
        }
        known.get(id)();
      }
      await Promise.all(started);
      const isOn = (id) => active.has(id) && alive(id);
      const running = list.filter(isOn);
      for (const [target, own] of groupsOf(running).concat(running.length ? [['*', running]] : [])) {
        await fire('active', target, own, context, isOn);
        if (own.some(isOn)) {
          settled.add(target);
        }
        if (!isLoad) {
          await fire('afterGrant', target, own, context, isOn);
        }
      }
    } finally {
      const missing = list.filter((id) => {
        known.get(id)();
        if (runs.get(id) !== run.get(id)) {
          return false;
        }
        pending.delete(id);
        asking.delete(id);
        return !active.has(id);
      });
      if (missing.length) {
        missing.forEach((id) => refused.add(id));
        tellSignals();
      }
    }
  }

  function clean() {
    const lists = (ids) => [].concat(...ids.map((id) => byId.get(id).storage));
    const off = lists(optional.filter((id) => !isAllowed(id) && !deps.keeps(id)));
    const cleaning = off.length ? Promise.resolve(deps.clean(off, lists(optional.concat(always).filter((id) => isAllowed(id) || deps.keeps(id))))) : Promise.resolve();
    // the browser may never answer when asked for its databases
    return Promise.race([cleaning, new Promise((resolve) => setTimeout(resolve, config.callbackTimeout))]).catch((e) => deps.warn('cleaning failed', e));
  }

  async function stopServices(list, ran, context) {
    const groups = groupsOf(list);
    if (list.length) {
      await fire('beforeRevoke', '*', list, context);
    }
    for (const [category, own] of groups) {
      await fire('beforeRevoke', category, own, context);
    }
    for (const id of list) {
      await fire('beforeRevoke', id, [id], context);
    }
    await clean();
    for (const id of list) {
      await fire('afterRevoke', id, [id], context);
    }
    for (const [category, own] of groups) {
      await fire('afterRevoke', category, own, context);
    }
    if (list.length) {
      await fire('afterRevoke', '*', list, context);
    }
    if (ran.some((id) => byId.get(id).reload && !active.has(id))) {
      deps.reload();
    }
  }

  // Makes the given services the only allowed optional ones.
  function apply(next, trigger) {
    const context = { before: decision, after: next, trigger };
    const removed = decision.filter((id) => next.indexOf(id) < 0);
    decision = next;
    // a service also stops when one it depends on is off
    let stopped = removed;
    for (let more = true; more;) {
      const found = [...active].filter((id) => stopped.indexOf(id) < 0 && byId.get(id).dependsOn.some((other) => stopped.indexOf(other) >= 0));
      stopped = stopped.concat(found);
      more = found.length > 0;
    }
    stopped = order.filter((id) => stopped.indexOf(id) >= 0).reverse();
    const ran = stopped.filter((id) => active.has(id));
    stopped.forEach((id) => {
      active.delete(id);
      pending.delete(id);
      settled.delete(id);
      runs.set(id, (runs.get(id) || 0) + 1);
    });
    optional.filter((id) => !active.has(id) && !pending.has(id)).forEach((id) => {
      refused.delete(id);
      if (isAllowed(id)) {
        asking.add(id);
      } else {
        asking.delete(id);
      }
    });
    tellSignals(); // also when nothing stops: a new choice is newer than an opt-out in Matomo
    // Frames go at once too, those loaded a single time included. Only "always load" at one frame leaves the others alone.
    stopped.concat(trigger === 'placeholder' ? [] : optional.filter((id) => !isAllowed(id) && stopped.indexOf(id) < 0)).forEach((id) => safely(deps.withhold, id));
    groupsOf(stopped).filter((g) => !members(g[0]).some((id) => active.has(id))).forEach((g) => settled.delete(g[0]));
    [...announced].filter((target) => !isGranted(target)).forEach((target) => {
      announced.delete(target);
      settled.delete(target);
      emit('revoked', target, context);
    });
    emit('change', '*', context);
    stopping = stopping.then(() => stopServices(stopped, ran, context)).catch((e) => deps.warn('stopping failed', e));
    // the browser first shows that the click has worked: the scripts of the services may keep it busy for a while
    return stopping.then(() => next.length && deps.drawn()).then(() => startServices(next.filter(isAllowed), false, context)).catch((e) => deps.warn('starting failed', e));
  }

  const known = (targets) => optional.filter((id) => targets.indexOf(id) >= 0);
  const withoutChoice = () => (deps.gpc() ? 'gpc' : 'ask');

  function readChoice() {
    const stored = deps.store.read();
    // an id from the time when the owner wanted ids goes
    return isValidChoice(stored, config, deps.now()) ? { ...stored, id: config.proof === 'id' ? stored.id : '' } : null;
  }

  return {
    isGranted,
    // the services behind a target: a service, a category, or nothing for an unknown one
    members: (target) => (byId.has(target) ? [target] : members(target)),
    status: () => status,
    getChoice: () => ({ status, granted: decision.slice(), time: choice ? choice.time : 0, id: choice ? choice.id : '' }),
    optional: () => optional.slice(),
    isAllowed: (id) => byId.has(id) && isAllowed(id),
    answer,

    async start() {
      choice = readChoice();
      status = withoutChoice();
      if (choice) {
        status = 'known';
        decision = known(choice.granted);
        // Safari drops a cookie of a script after seven days. Writing it again keeps it alive for regular visitors, never beyond the
        // end that the decision itself has.
        const days = choice.kind === 'r' ? config.rejectDays : config.acceptDays;
        deps.store.write(choice, days - (deps.now() - choice.time) / 86400);
      }
      const first = status;
      if (status !== 'ask') {
        clean(); // nobody waits for it: what starts now is not on its list
      }
      await startServices(always.concat(decision), true, { before: decision, after: decision, trigger: 'load' });
      return first;
    },

    decide(targets, trigger) {
      const next = known(targets);
      const kind = !next.length ? 'r' : next.length === optional.length ? 'a' : 's';
      const isWithdrawal = kind === 'r' && decision.length > 0;
      choice = { revision: config.askRevision, time: deps.now(), kind, id: kind === 'r' || config.proof !== 'id' ? '' : (choice && choice.id) || deps.newId(), granted: next };
      status = 'known';
      deps.store.write(choice, kind === 'r' ? config.rejectDays : config.acceptDays);
      deps.report(choice, trigger, isWithdrawal);
      return apply(next, trigger);
    },

    // Takes over what another tab or page decided meanwhile.
    sync() {
      const valid = readChoice();
      const same = valid && choice && valid.time === choice.time && valid.granted.join() === choice.granted.join();
      if (same || (!valid && !choice) || (valid && choice && valid.time < choice.time)) {
        return Promise.resolve(status);
      }
      choice = valid;
      status = valid ? 'known' : withoutChoice();
      return apply(valid ? known(valid.granted) : [], 'sync').then(() => status);
    },

    // It is known now which exceptions count for this visitor.
    recheck() {
      if (!choice) {
        status = withoutChoice();
      }
      tellSignals();
      if (status !== 'ask') {
        clean();
      }
    },

    hooks(target, map) {
      hooks.push({ target, map });
      if (settled.has(target) && typeof map.active === 'function') {
        const list = (target === '*' ? [...active] : byId.has(target) ? [target] : members(target)).filter((id) => active.has(id));
        if (list.length) {
          runHook(map.active, { target, services: list, before: decision, after: decision, trigger: 'load', language: deps.language() }, config.callbackTimeout)
            .then((result) => result.ok || deps.warn('active of "' + target + '" failed', result.error));
        }
      }
    },

    on(name, target, fn) {
      listeners.push({ name, target, fn });
    },

    off(name, fn) {
      for (let i = listeners.length - 1; i >= 0; i--) {
        if (listeners[i].name === name && listeners[i].fn === fn) {
          listeners.splice(i, 1);
        }
      }
    },

    whenGranted(target, fn, options) {
      waiting.push({ target, fn, everyPage: !!(options && options.everyPage), page: -1 });
      flush();
    },

    pageChanged() {
      page++;
      flush();
    },
  };
}

// Dependencies first, then the lower priority number, then the place in the list. Services in a circle or with an unknown
// dependency are left out, so they never start.
function startOrder(services) {
  const rest = services.map((s, i) => [s, i]).sort((a, b) => a[0].priority - b[0].priority || a[1] - b[1]).map((e) => e[0]);
  const order = [];
  for (let next = true; next;) {
    next = rest.find((s) => s.dependsOn.every((other) => order.indexOf(other) >= 0));
    if (next) {
      order.push(next.id);
      rest.splice(rest.indexOf(next), 1);
    }
  }
  return order;
}
