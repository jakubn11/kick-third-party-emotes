// fetchJSON's error paths, and init()'s retry backoff for failed providers.

loadConst(['FETCH_TIMEOUT', 'PROVIDER_RETRY_DELAYS']);
var logs = [];
var log = (...a) => logs.push(a.join(' '));

// ─── fetchJSON ────────────────────────────────────────────────────────────
// fetchJSON's own deadline needs timers; these are replaced again below.
var fetchTimers = new Map();
var nextFetchTimer = 1;
setTimeout = (fn, delay) => { var id = nextFetchTimer++; fetchTimers.set(id, { fn, delay }); return id; };
clearTimeout = id => { fetchTimers.delete(id); };
var nextGM;
var GM_xmlhttpRequest = o => nextGM(o);
load(['httpError', 'gmRequest', 'fetchJSON']);

var errors = [];
nextGM = o => o.onerror({ status: 0, error: 'blocked' });
fetchJSON('x').catch(err => errors.push(err.message));
nextGM = o => o.onerror({});
fetchJSON('x').catch(err => errors.push(err.message));
nextGM = o => o.onabort();
fetchJSON('x').catch(err => errors.push(err.message));
nextGM = o => o.onload({ status: 502 });
fetchJSON('x').catch(err => errors.push(`${err.message}/${err.status}`));
nextGM = o => o.onload({ status: 200, responseText: '{"ok":1}' });
var ok;
fetchJSON('x').then(v => { ok = v; });
drainMicrotasks();
check('onerror carries the manager detail', errors[0] === 'network error: blocked');
check('onerror without detail', errors[1] === 'network error');
check('onabort rejects instead of hanging', errors[2] === 'aborted');
check('non-2xx keeps its status', errors[3] === 'HTTP 502/502');
check('2xx resolves parsed JSON', ok?.ok === 1);

// Greasemonkey 4 has no GM_xmlhttpRequest, only GM.xmlHttpRequest.
var legacyCalls = 0;
nextGM = o => { legacyCalls++; o.onload({ status: 200, responseText: '{"via":"GM_"}' }); };
var gmSeen = null;
var gm4 = {
  xmlHttpRequest(o) {
    gmSeen = { self: this, url: o.url, method: o.method, timeout: o.timeout, anonymous: o.anonymous };
    o.onload({ status: 200, responseText: '{"via":"GM."}' });
  },
};
var GM = gm4;
var via = [];
fetchJSON('both').then(v => via.push(v.via));
var legacy = GM_xmlhttpRequest;
GM_xmlhttpRequest = undefined;
fetchJSON('https://7tv.io/v3/x').then(v => via.push(v.via));
GM = { xmlHttpRequest: o => o.onload({ status: 503 }) };
fetchJSON('x').catch(err => via.push(`${err.message}/${err.status}`));
GM = undefined;
fetchJSON('x').catch(err => via.push(err instanceof Error && err.message));
GM = {};
fetchJSON('x').catch(err => via.push(err instanceof Error && err.message));
drainMicrotasks();
check('GM_xmlhttpRequest is used when the manager has it', via[0] === 'GM_' && legacyCalls === 1);
check('otherwise GM.xmlHttpRequest, called on GM with the same options', via[1] === 'GM.'
  && gmSeen.self === gm4 && gmSeen.url === 'https://7tv.io/v3/x' && gmSeen.method === 'GET'
  && gmSeen.timeout === FETCH_TIMEOUT);
check('provider requests go without the user\'s cookies', gmSeen.anonymous === true);
check('its failures keep their status', via[2] === 'HTTP 503/503');
check('neither: a rejected Error that names both, not a ReferenceError',
  /GM_xmlhttpRequest/.test(via[3]) && /GM\.xmlHttpRequest/.test(via[3]) && via[4] === via[3]);
GM_xmlhttpRequest = legacy;
check('a settled request leaves no deadline behind', fetchTimers.size === 0);

// A request the manager never settles — Tampermonkey ignores `timeout` for an
// anonymous request — is ended by the script's own deadline, and aborted.
var aborted = 0;
nextGM = () => ({ abort() { aborted++; } });
var hung = null;
fetchJSON('https://7tv.io/v3/x').catch(err => { hung = err.message; });
drainMicrotasks();
check('a hung request is pending until the deadline', hung === null && fetchTimers.size === 1);
var deadline = [...fetchTimers.values()][0];
check('…which comes after the manager\'s own timeout', deadline.delay > FETCH_TIMEOUT);
fetchTimers.clear();
deadline.fn();
drainMicrotasks();
check('…then it rejects with a timeout and aborts the request', hung === 'timeout' && aborted === 1);
// A manager whose request object has no abort still gets the rejection.
nextGM = () => undefined;
hung = null;
fetchJSON('x').catch(err => { hung = err.message; });
[...fetchTimers.values()][0].fn();
fetchTimers.clear();
drainMicrotasks();
check('…also when the manager gives nothing to abort', hung === 'timeout');

// ─── init() retries ───────────────────────────────────────────────────────
var timers = [];
setTimeout = (fn, delay) => { timers.push({ fn, delay }); };
function runTimers() {
  var due = timers;
  timers = [];
  due.forEach(t => t.fn());
  drainMicrotasks();
  return due.map(t => t.delay);
}

var initSeq = 0, emoteMap = new Map(), loadedProviders, activeLoaders, emoteVersion = 0, channelSlug;
var currentChannelSlug = () => 'chan';
for (var noop of ['preconnectEmoteHosts', 'acHide', 'hideTooltip', 'hideEmoteMenu', 'resetPicker',
  'startChatObserver', 'attemptAcAttach', 'queueVisibleEmoteRefresh', 'queueProviderPickerRefresh',
  'acRefreshOpen', 'rebuildEmoteMap', 'chatSettingsInject', 'chatSettingsPanel', 'loadKickEmoteNames']) this[noop] = () => {};
if (typeof document === 'undefined') document = { getElementById: () => null };
// The status lines come from UI_TEXT (2.20.0); with no <html lang> they're English.
document.documentElement = { lang: '' };
loadConst(['UI_TEXT']);
load(['kickLang', 'uiText']);
var routeChatRefreshDelay = () => 0;
var sameEmoteEntries = () => false;

// Failures left per loader key; 7tv_g recovers on the second retry, 7tv_c never.
var fails = { bttv_g: 0, '7tv_g': 2, ffz_g: 0, bttv_c: 0, '7tv_c': 99, ffz_c: 0 };
var stub = key => async () => {
  if (fails[key]-- > 0) throw new Error('HTTP 502');
  return [[key, {}]];
};
var loadBTTVGlobal = stub('bttv_g'), load7TVGlobal = stub('7tv_g'), loadFFZGlobal = stub('ffz_g');
var loadBTTVChannel = stub('bttv_c'), load7TVChannel = stub('7tv_c'), loadFFZChannel = stub('ffz_c');
(0, eval)(fnSource('init').replace(/`(\w+)_c_\$\{slug\}`/g, "'$1_c'"));

init();
drainMicrotasks();
var delays = [];
for (var pass = 0; pass < 5; pass++) delays.push(...runTimers());
check(`retries after 5/15/45 s, then stops (${delays})`, delays.join() === '5000,15000,45000');
check('a provider that recovers on a retry is applied', loadedProviders.has('7tv_g'));
check('a provider that never recovers stays out', !loadedProviders.has('7tv_c'));
check('later passes retry only the still-failing', logs.filter(l => /retrying/.test(l)).join('|')
  === '2 provider(s) failed, retrying in 5s…|2 provider(s) failed, retrying in 15s…|1 provider(s) failed, retrying in 45s…');
check('giving up is logged', logs.some(l => /^Giving up on 7tv_c until the next page load$/.test(l)));

// ─── Another go on a page of the same channel (2.21.7) ───────────────────
// Navigating within the channel keeps the emotes instead of re-running
// init(), so loaders that gave up, or found only a guessed set, run again then.
fails['7tv_c'] = 0;
rerunIncompleteLoaders();
drainMicrotasks();
check('a provider given up on loads on the next navigation in the channel', loadedProviders.has('7tv_c'));
var runs = 0;
load7TVChannel = async () => { runs++; return [['7tv_c', {}]]; };
rerunIncompleteLoaders();
drainMicrotasks();
check('…and is not run again once it loaded', runs === 0);

var guessRuns = 0, guessing = true;
loadBTTVChannel = async (slug, options) => {
  guessRuns++;
  if (guessing) options?.onIncomplete?.();
  return [['guess' + guessRuns, {}]];
};
init();
drainMicrotasks();
check('a guessed set is shown', loadedProviders.get('bttv_c')?.[0][0] === 'guess1');
rerunIncompleteLoaders();
drainMicrotasks();
check('…and its loader runs again on the next navigation', guessRuns === 2 && loadedProviders.get('bttv_c')?.[0][0] === 'guess2');
guessing = false;
rerunIncompleteLoaders();
drainMicrotasks();
check('…until it finds the real set', guessRuns === 3);
rerunIncompleteLoaders();
drainMicrotasks();
check('…after which it is left alone', guessRuns === 3);
initSeq++;
fails['7tv_c'] = 99;
check('an old channel\'s loaders are not rerun after leaving it', (() => { var before = guessRuns; rerunIncompleteLoaders(); drainMicrotasks(); return guessRuns === before; })());

