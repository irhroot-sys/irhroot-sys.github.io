// Datadog Real User Monitoring (US5): page speed, errors, API timing and
// anonymous visit statistics for the live site.
//
//  · Runs only on aalkc.com. Local and preview addresses send nothing.
//  · Sets no cookies and stores nothing on the visitor's device. A session
//    lives in memory, so each full page load counts as a new one.
//  · Never records what is typed into a form. The "slim" SDK has no session
//    replay code in it at all.
//  · Loads after the page has finished, in its own chunk, so it cannot delay
//    the first paint; a blocked or failed download changes nothing on the page.
const PRODUCTION_HOST = "aalkc.com";

// Public by design: a client token ships in every page and can only send
// events in. It cannot read anything. Never put a Datadog API key here.
const APPLICATION_ID = "e5a118cb-8c89-4d17-b093-c8f6ac482b4c";
const CLIENT_TOKEN = "pub43d5aafe9e7c59a0aab197adfb71443b";

const MAX_EARLY_ERRORS = 20;

const EMAIL = /[\p{L}\p{N}._%+-]+@[\p{L}\p{N}-]+(?:\.[\p{L}\p{N}-]+)+/gu;
// Nine digits or more, in Latin or Arabic numerals, with the usual separators.
const PHONE = /\+?[\d٠-٩۰-۹](?:[\s().-]*[\d٠-٩۰-۹]){8,}/g;
// The query and fragment of an address quoted inside other text; a stack
// trace keeps the :line:column that follows.
const URL_QUERY = /(https?:\/\/[^\s?#)]+)[?#][^\s):]*/g;
const EXTENSION_CODE = /\b(?:chrome|moz|safari-web)-extension:\/\//;

export function scrubText(text) {
  return text.replace(URL_QUERY, "$1").replace(EMAIL, "[email]").replace(PHONE, "[phone]");
}

// Query strings can carry anything a visitor or another site put there. Only
// campaign tags are kept, because they say which advert or link was used.
export function scrubUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    return value.split(/[?#]/)[0];
  }
  for (const name of [...url.searchParams.keys()]) {
    if (!name.startsWith("utm_")) url.searchParams.delete(name);
    else url.searchParams.set(name, scrubText(url.searchParams.get(name)));
  }
  url.hash = "";
  return url.toString();
}

// Cleans every string in place, wherever the SDK keeps it: page addresses, for
// one, also turn up in the script list of a slow task.
function scrubAll(node) {
  for (const [key, value] of Object.entries(node)) {
    if (typeof value === "string") node[key] = /^https?:\/\/\S+$/.test(value) ? scrubUrl(value) : scrubText(value);
    else if (value && typeof value === "object") scrubAll(value);
  }
}

// Last stop before an event leaves the browser. Returning false drops it.
// The SDK copies back only the fields it allows to change, which covers every
// one that can hold an address or free text.
export function beforeSend(event) {
  if (event.type === "error" && EXTENSION_CODE.test(event.error.stack ?? "")) return false;
  for (const part of ["view", "resource", "error", "action", "long_task", "vital"]) {
    if (event[part]) scrubAll(event[part]);
  }
  return true;
}

// The SDK configuration for this page, or null when nothing should be sent.
export function monitoringConfig({ version, hostname, navigator }) {
  if (hostname !== PRODUCTION_HOST) return null;
  // Automated browsers (the 15-minute synthetic check, most crawlers) are not
  // visitors, and a Global Privacy Control signal is an opt-out.
  if (navigator.webdriver || navigator.globalPrivacyControl) return null;

  return {
    applicationId: APPLICATION_ID,
    clientToken: CLIENT_TOKEN,
    site: "us5.datadoghq.com",
    service: "aalkc-website",
    env: "production",
    version: version || undefined,
    sessionSampleRate: 100,
    sessionReplaySampleRate: 0,
    telemetrySampleRate: 0,
    sessionPersistence: "memory",
    trackAnonymousUser: false,
    trackUserInteractions: true,
    trackResources: true,
    trackLongTasks: true,
    // Send each page view whole. The SDK's partial updates (7.22.0) can count an
    // update as sent while its batch is still filling, and drop LCP and FCP.
    betaEnableViewUpdates: false,
    defaultPrivacyLevel: "mask-user-input",
    enablePrivacyForActionName: true,
    beforeSend,
  };
}

function whenPageIsIdle(callback) {
  const schedule = () => (window.requestIdleCallback
    ? window.requestIdleCallback(callback, { timeout: 2000 })
    : window.setTimeout(callback, 200));
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });
}

// The SDK writes a random tab identifier to sessionStorage as it starts, then
// works from its own copy in memory. Removing it by the first event keeps the
// promise that nothing stays on the device.
function forgetTabId() {
  try {
    window.sessionStorage.removeItem("_dd_tab_id");
  } catch {
    // Storage is unavailable, so nothing was written.
  }
}

export function startMonitoring() {
  const config = monitoringConfig({
    version: import.meta.env.VITE_RELEASE,
    hostname: window.location.hostname,
    navigator: window.navigator,
  });
  if (!config) return;

  // Errors thrown before the SDK arrives are kept and handed over to it.
  const early = [];
  const remember = (event) => {
    const error = event.error ?? event.reason;
    if (error && early.length < MAX_EARLY_ERRORS) early.push(error);
  };
  window.addEventListener("error", remember);
  window.addEventListener("unhandledrejection", remember);
  const stopRemembering = () => {
    window.removeEventListener("error", remember);
    window.removeEventListener("unhandledrejection", remember);
  };

  whenPageIsIdle(() => {
    import("@datadog/browser-rum-slim").then(({ datadogRum }) => {
      stopRemembering();
      datadogRum.init({
        ...config,
        beforeSend(event) {
          forgetTabId();
          return config.beforeSend(event);
        },
      });
      early.forEach((error) => datadogRum.addError(error));
    }).catch(stopRemembering); // Blocked or offline: the site does not need it.
  });
}
