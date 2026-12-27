// Runs one callback. It may return a promise; an error or a timeout is reported, never thrown.
export function runHook(fn, info, timeout) {
  return new Promise((resolve) => {
    const fail = (error) => resolve({ ok: false, error });
    const timer = setTimeout(() => fail(new Error('no answer within ' + timeout + ' ms')), timeout);
    const settle = (result) => {
      clearTimeout(timer);
      resolve(result);
    };
    try {
      Promise.resolve(fn(info)).then((value) => settle({ ok: true, value }), (error) => settle({ ok: false, error }));
    } catch (error) {
      settle({ ok: false, error });
    }
  });
}
