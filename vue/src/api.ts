/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { AjaxHelper } from 'CoreHome';
import { fromServer } from './model';
import { plain } from './text';
import {
  Banner, BannerSummary, Check, CheckStart, Config, Decision, DecisionCount, EmbedCode,
  PrivacySample, Regions, Service, TextTemplate, Version, VersionWording,
} from './types';

type Params = Record<string, string | number | boolean>;

const PLUGIN = 'FeinwerkConsentControl';
/** the page shows an error where it belongs */
const OPTIONS = { createErrorNotification: false };

type Failed = { status: number; getResponseHeader: (name: string) => string | null };
type Request = { fail?: (told: (xhr: Failed) => void) => void };

/**
 * Matomo's helper never answers when the connection breaks (status 0) or the session has ended (it
 * reloads the page, and whoever has work to save may stay): the page would wait for ever, with its
 * buttons locked. The request itself, the newest in Matomo's queue, tells it.
 */
function heard<T>(answer: Promise<T>): Promise<T> {
  const queue = (window as unknown as { globalAjaxQueue?: Request[] }).globalAjaxQueue || [];
  const request = queue[queue.length - 1];
  return new Promise((resolve, reject) => {
    answer.then(resolve, reject);
    if (request && request.fail) {
      request.fail((xhr) => {
        if (xhr.status === 0 || xhr.getResponseHeader('X-Matomo-Session-Timed-Out') === '1') {
          reject(new Error()); // without a message: the page has its own words
        }
      });
    }
  });
}

function read<T>(method: string, params: Params): Promise<T> {
  return heard(AjaxHelper.fetch<T>(
    { method: `${PLUGIN}.${method}`, filter_limit: -1, ...params },
    OPTIONS,
  ));
}

function write<T>(method: string, idSite: number, params: Params): Promise<T> {
  return heard(AjaxHelper.post<T>({ method: `${PLUGIN}.${method}`, idSite }, params, OPTIONS));
}

function banner(answer: Promise<Banner>): Promise<Banner> {
  return answer.then((b) => ({ ...b, config: fromServer(b.config) }));
}

export const api = {
  siteName(idSite: number): Promise<string> {
    return heard(AjaxHelper.fetch<{ name: string }>(
      { method: 'SitesManager.getSiteFromId', idSite },
      OPTIONS,
    )).then((site) => plain(site.name));
  },
  banners(idSite: number): Promise<BannerSummary[]> {
    return read('getBanners', { idSite });
  },
  banner(idSite: number, idBanner: number): Promise<Banner> {
    return banner(read('getBanner', { idSite, idBanner }));
  },
  create(
    idSite: number,
    name: string,
    languages: string[],
    owner: { operator: string; privacyUrl: string; imprintUrl: string },
  ): Promise<Banner> {
    return banner(write('createBanner', idSite, { name, languages: languages.join(','), ...owner }));
  },
  save(b: Banner, config: Config, name: string): Promise<Banner> {
    return banner(write('updateDraft', b.idSite, {
      idBanner: b.idBanner, config: JSON.stringify(config), draftRevision: b.draftRevision, name,
    }));
  },
  check(b: Banner, config: Config): Promise<Check> {
    return write('checkDraft', b.idSite, {
      idBanner: b.idBanner, config: JSON.stringify(config),
    });
  },
  publish(b: Banner, askAgain: boolean, note: string): Promise<Banner> {
    return banner(write('publishBanner', b.idSite, {
      idBanner: b.idBanner,
      draftRevision: b.draftRevision,
      confirmed: 1,
      askAgain: askAgain ? 1 : 0,
      note,
    }));
  },
  unpublish(b: BannerSummary): Promise<Banner> {
    return banner(write('unpublishBanner', b.idSite, { idBanner: b.idBanner }));
  },
  remove(b: BannerSummary): Promise<{ failedContainers: string[] }> {
    return write('deleteBanner', b.idSite, { idBanner: b.idBanner });
  },
  versions(b: BannerSummary): Promise<Version[]> {
    return read('getVersions', { idSite: b.idSite, idBanner: b.idBanner });
  },
  wording(b: BannerSummary, version: number): Promise<VersionWording> {
    return read('getVersionWording', { idSite: b.idSite, idBanner: b.idBanner, version });
  },
  restore(b: Banner, version: number): Promise<Banner> {
    return banner(write('restoreVersion', b.idSite, {
      idBanner: b.idBanner, version, draftRevision: b.draftRevision,
    }));
  },
  serviceTemplates(idSite: number, languages: string[]): Promise<Service[]> {
    return read('getServiceTemplates', { idSite, languages: languages.join(',') });
  },
  textTemplates(idSite: number, languages: string[]): Promise<Record<string, TextTemplate>> {
    return read('getTextTemplates', { idSite, languages: languages.join(',') });
  },
  regions(idSite: number): Promise<Regions> {
    return read('getRegions', { idSite });
  },
  embedCode(b: BannerSummary): Promise<EmbedCode> {
    return read('getEmbedCode', { idSite: b.idSite, idBanner: b.idBanner });
  },
  /**
   * a sign for a check in the browser, which tells its findings to this page; POST: it stays out of
   * the addresses in the server's log
   */
  websiteCheck(b: BannerSummary): Promise<CheckStart> {
    return write('createWebsiteCheck', b.idSite, {
      idBanner: b.idBanner, openedFrom: window.location.origin,
    });
  },
  /** textLanguage: one of the five with a template */
  privacyText(b: BannerSummary, textLanguage: string): Promise<PrivacySample> {
    return read('getPrivacyText', { idSite: b.idSite, idBanner: b.idBanner, textLanguage });
  },
  counts(b: BannerSummary): Promise<DecisionCount[]> {
    return read('getDecisionCounts', { idSite: b.idSite, idBanner: b.idBanner });
  },
  /** from: first day, YYYY-MM-DD; id: only the records with this ID, empty for all */
  decisions(
    b: BannerSummary,
    id: string,
    limit: number,
    offset: number,
    from: string,
  ): Promise<Decision[]> {
    return read('getDecisions', {
      idSite: b.idSite, idBanner: b.idBanner, id, limit, offset, from,
    });
  },
  /** sent: it has arrived; else reason says why not: off, wait, full, email or failed */
  report(
    idSite: number,
    report: { topic: string; message: string; email: string; place: string; detail: string },
  ): Promise<{ sent: boolean; reason: string }> {
    return write('sendReport', idSite, report);
  },
  deleteDecisions(b: BannerSummary, id: string): Promise<{ deleted: number }> {
    return write('deleteDecisions', b.idSite, { idBanner: b.idBanner, id });
  },
};
