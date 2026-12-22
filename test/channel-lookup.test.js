// The channel lookup when 7TV can't be asked for the linked Twitch account.
// BTTV and FFZ then fall back to the Kick name as a Twitch login, which is a
// guess: it must never be cached, and "found nothing" must reject (so the
// loader is retried) instead of reading as an empty set.

loadConst(['BTTV_CDN', 'BTTV_API', 'SEVENTV_API', 'FFZ_API', 'KICK_CHANNEL_APIS', 'MSG_SELECTORS', 'MSG_SELECTOR', 'BTTV_ZERO_WIDTH',
  'ALLOWED_CDN_HOSTS', 'GLOBAL_CACHE_TTL', 'CHANNEL_CACHE_TTL', 'EMPTY_CACHE_TTL',
  'CHANNEL_LOOKUP_TTL', 'channelLookups']);
load(['httpError', 'fetchJSONOrNull', 'isSafeTextToken', 'isSafeTextLabel', 'safeUrl', 'isValidCacheEntry',
  'cacheTtlFor', 'cachedRecord', 'isFreshCacheRecord', 'sameEmoteEntry', 'sameEmoteEntries',
  'fetchAndCache', 'cachedLoad', 'channelLookup', 'isNumericId', 'kickChannel', 'sevenTvKickUser',
  'linkedTwitchId', 'ffzRoom', 'channelTwitchId', 'channelEntries', 'bttvEntries', 'loadBTTVChannel',
  'parse7TVEmotes', 'load7TVChannel', 'ffzEntries', 'loadFFZChannel']);

var now = 1e12;
Date.now = () => now;
var memoryCache = new Map(), pendingLoads = new Map(), stored = new Map();
var memoryCacheTouch = (key, record) => { memoryCache.delete(key); memoryCache.set(key, record); };
var RIC = fn => fn();
var Cache = {
  read: key => stored.get(key) ?? null,
  set: (key, data) => { stored.set(key, { ts: now, data }); },
};

// Kick: /streamer-one is the user Streamer_One. On Twitch the streamer is
// "realstreamer" (id 999, linked on 7TV); "streamer_one" may be someone else.
var fetchKickJSONOrNull = async () => ({ user_id: 123, user: { username: 'Streamer_One' } });
var routes, requested;
var fetchJSON = async url => {
  requested.push(url);
  var answer = routes[url];
  if (answer === undefined) throw new Error('unexpected request ' + url);
  if (typeof answer === 'number') throw httpError(answer);
  return answer;
};

var SEVENTV_KICK = 'https://7tv.io/v3/users/kick/123';
var FFZ_BY_ID = 'https://api.frankerfacez.com/v1/room/id/999';
var FFZ_BY_NAME = 'https://api.frankerfacez.com/v1/room/streamer_one';
var BTTV_REAL = 'https://api.betterttv.net/3/cached/users/twitch/999';
var BTTV_OTHER = 'https://api.betterttv.net/3/cached/users/twitch/555';
var ffzSet = (id, name) => ({
  room: { twitch_id: id },
  sets: { 1: { emoticons: [{ name, urls: { 2: `//cdn.frankerfacez.com/emote/${id}/2` } }] } },
});
var bttvSet = code => ({ channelEmotes: [{ id: 'abc', code }], sharedEmotes: [] });
var linked7tv = { user: { connections: [{ platform: 'TWITCH', id: '999' }] }, emote_set: { emotes: [] } };

function scene(table) {
  routes = table;
  requested = [];
  channelLookups.clear();
  memoryCache.clear();
  stored.clear();
}
// Runs both loaders the way init() does, at once → { bttv, ffz }, each
// { entries } or { error }.
function loadBoth(options) {
  var out = {};
  var settle = name => [v => { out[name] = { entries: v }; }, e => { out[name] = { error: e.message }; }];
  loadBTTVChannel('streamer-one', options).then(...settle('bttv'));
  loadFFZChannel('streamer-one', options).then(...settle('ffz'));
  drainMicrotasks();
  return out;
}
var codes = result => (result.entries ?? []).map(e => e[0]).join();

// ─── 7TV answers ──────────────────────────────────────────────────────────
scene({ [SEVENTV_KICK]: linked7tv, [FFZ_BY_ID]: ffzSet(999, 'realFFZ'), [BTTV_REAL]: bttvSet('realBTTV') });
var r = loadBoth();
check('linked on 7TV: both load the linked account\'s sets', codes(r.bttv) === 'realBTTV' && codes(r.ffz) === 'realFFZ');
check('and cache them', stored.get('bttv_c_streamer-one')?.data.length === 1 && stored.get('ffz_c_streamer-one')?.data.length === 1
  && memoryCache.has('bttv_c_streamer-one'));
check('the by-name room is not asked', !requested.includes(FFZ_BY_NAME));

scene({ [SEVENTV_KICK]: 404, [FFZ_BY_NAME]: 404 });
r = loadBoth();
check('7TV says no account, no room by name: empty sets, not failures',
  r.bttv.entries?.length === 0 && r.ffz.entries?.length === 0);
check('which are safe to cache', stored.get('bttv_c_streamer-one')?.data.length === 0
  && stored.get('ffz_c_streamer-one')?.data.length === 0);

scene({ [SEVENTV_KICK]: 404, [FFZ_BY_NAME]: ffzSet(555, 'nameFFZ'), [BTTV_OTHER]: bttvSet('nameBTTV') });
r = loadBoth();
check('7TV says no account: the by-name sets load and are cached', codes(r.bttv) === 'nameBTTV'
  && codes(r.ffz) === 'nameFFZ' && stored.has('bttv_c_streamer-one') && stored.has('ffz_c_streamer-one'));

// ─── 7TV fails, nothing under the Kick name ───────────────────────────────
scene({ [SEVENTV_KICK]: 502, [FFZ_BY_NAME]: 404 });
r = loadBoth();
check(`both loaders reject (${r.bttv.error})`, /7TV lookup failed \(HTTP 502\)/.test(r.bttv.error ?? '')
  && /7TV lookup failed \(HTTP 502\)/.test(r.ffz.error ?? ''));
check('nothing is cached', stored.size === 0 && memoryCache.size === 0);
check('the failed lookups are not kept for the retry', channelLookups.size === 1 && channelLookups.has('kick:streamer-one'));

// A good set cached earlier, now past its TTL: the refresh must leave it be.
var good = [['realBTTV', { url: 'https://cdn.betterttv.net/emote/abc/2x', source: 'BTTV (twitch)', animated: false, zeroWidth: false }]];
function withStaleCache(table) {
  scene(table);
  stored.set('bttv_c_streamer-one', { ts: now - CHANNEL_CACHE_TTL - 1, data: good });
  var refreshed = [], incomplete = [];
  var result = loadBoth({ onRefresh: entries => refreshed.push(entries), onIncomplete: () => incomplete.push(1) });
  return { result, refreshed, incomplete };
}
var s = withStaleCache({ [SEVENTV_KICK]: 502, [FFZ_BY_NAME]: 404 });
check('with a stale cached set: it is served', s.result.bttv.entries === good);
check('and not replaced by an empty one', s.refreshed.length === 0 && stored.get('bttv_c_streamer-one').data === good
  && memoryCache.get('bttv_c_streamer-one').data === good);
check('the failed refresh is reported as incomplete, to be run again on the next navigation (2.21.7)', s.incomplete.length === 1);

// ─── 7TV fails, the Kick name is someone's Twitch login ───────────────────
var guess = { [SEVENTV_KICK]: 502, [FFZ_BY_NAME]: ffzSet(555, 'nameFFZ'), [BTTV_OTHER]: bttvSet('nameBTTV') };
scene(guess);
var guessedIncomplete = 0;
r = loadBoth({ onIncomplete: () => guessedIncomplete++ });
check('a guessed set is reported as incomplete (2.21.7)', guessedIncomplete === 2);
check('the by-name sets still load: 7TV being down does not take BTTV and FFZ down',
  codes(r.bttv) === 'nameBTTV' && codes(r.ffz) === 'nameFFZ');
check('but are not cached, in memory or in storage', stored.size === 0 && memoryCache.size === 0);
check('nor is the degraded lookup kept', !channelLookups.has('ffz:streamer-one') && !channelLookups.has('7tv:streamer-one'));

// 7TV is back for the next load: it is asked again, and the real sets land.
routes = { [SEVENTV_KICK]: linked7tv, [FFZ_BY_ID]: ffzSet(999, 'realFFZ'), [BTTV_REAL]: bttvSet('realBTTV') };
requested = [];
guessedIncomplete = 0;
r = loadBoth({ onIncomplete: () => guessedIncomplete++ });
check('a full lookup is not reported as incomplete', guessedIncomplete === 0);
check('once 7TV answers again the linked account\'s sets replace the guess',
  codes(r.bttv) === 'realBTTV' && codes(r.ffz) === 'realFFZ' && requested.includes(SEVENTV_KICK));
check('and those are cached', stored.get('bttv_c_streamer-one')?.data[0][0] === 'realBTTV'
  && stored.get('ffz_c_streamer-one')?.data[0][0] === 'realFFZ');

s = withStaleCache(guess);
check('a guessed set does not replace a cached one', s.result.bttv.entries === good && s.refreshed.length === 0
  && stored.get('bttv_c_streamer-one').data === good && memoryCache.get('bttv_c_streamer-one').data === good);
check('…and is reported as incomplete, as is the FFZ set guessed with it', s.incomplete.length === 2);

// The name belongs to an account with no emotes there: not proof of anything.
scene({ [SEVENTV_KICK]: 502, [FFZ_BY_NAME]: { room: { twitch_id: 555 }, sets: {} }, [BTTV_OTHER]: 404 });
r = loadBoth();
check('a guessed empty set rejects instead of reading as "no emotes"',
  /7TV lookup failed/.test(r.bttv.error ?? '') && /7TV lookup failed/.test(r.ffz.error ?? '') && stored.size === 0);

// ─── 7TV's own loader ─────────────────────────────────────────────────────
scene({ [SEVENTV_KICK]: 502, [FFZ_BY_NAME]: 404 });
var sevenTv = {};
load7TVChannel('streamer-one').then(v => { sevenTv.entries = v; }, e => { sevenTv.error = e.message; });
drainMicrotasks();
check('7TV failing still fails the 7TV loader with its own error', sevenTv.error === 'HTTP 502');
scene({ [SEVENTV_KICK]: 404, [FFZ_BY_NAME]: 404 });
sevenTv = {};
load7TVChannel('streamer-one').then(v => { sevenTv.entries = v; }, e => { sevenTv.error = e.message; });
drainMicrotasks();
check('not on 7TV at all: an empty set', sevenTv.entries?.length === 0 && stored.get('7tv_c_streamer-one')?.data.length === 0);

// ─── Kick's own lookup changes (2.23.0) ───────────────────────────────────
// Two generations of the endpoint. An answer that means the API changed must
// reject: null reads as "no such channel" and gets cached as empty sets.
var chatOnPage = false, chatHidden = false;
load(['isOnScreen']);
var acFindInput = () => (chatOnPage ? { getClientRects: () => (chatHidden ? [] : [{}]) } : null);
globalThis.document = { querySelector: () => null };
var kickLookupWorks = null;
var realUser = { user_id: 123, user: { username: 'Streamer_One' } };
function lookup(v2, v1) {
  channelLookups.clear();
  kickLookupWorks = null;
  var asked = [];
  fetchKickJSONOrNull = async path => {
    asked.push(path);
    var answer = path.startsWith('/api/v2/') ? v2 : v1;
    if (answer instanceof Error) throw answer;
    return answer;
  };
  var out = {};
  kickChannel('streamer-one').then(v => { out.value = v; }, e => { out.error = e.message; });
  drainMicrotasks();
  out.asked = asked.length;
  return out;
}
var found = lookup(realUser, realUser);
check('the newer endpoint answers: the older one is not asked', found.value?.userId === '123' && found.asked === 1
  && kickLookupWorks === true);
check('the newer one is gone: the older one steps in', lookup(null, realUser).value?.userId === '123' && kickLookupWorks === true);
check('the newer one answers something else: likewise', lookup({ data: {} }, realUser).value?.userId === '123'
  && kickLookupWorks === true);
check('an outage: likewise', lookup(new Error('HTTP 503'), realUser).value?.userId === '123');
var gone = lookup(null, null);
check('neither knows the channel, and no chat on the page: no such channel', gone.value === null && kickLookupWorks === null);
chatOnPage = true;
gone = lookup(null, null);
check('neither knows it although its chat is open: rejects, so nothing is cached', !!gone.error && kickLookupWorks === false);
chatHidden = true;
gone = lookup(null, null);
check('only a hidden chat left from another channel: rejects, but raises no warning', !!gone.error && kickLookupWorks === null);
chatHidden = false;
check('both answer something else: rejects', !!lookup({}, {}).error && kickLookupWorks === false);
check('both are down: rejects, but that is no change on Kick\'s side',
  !!lookup(new Error('HTTP 503'), new Error('HTTP 503')).error && kickLookupWorks === null);
