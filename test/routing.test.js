// currentChannelSlug, the picker search debounce, and autocomplete attach.

// ─── Channel slug ─────────────────────────────────────────────────────────
loadConst(['NON_CHANNEL_SLUGS']);
load(['currentChannelSlug']);
var location = { pathname: '/' };
var slugAt = path => { location.pathname = path; return currentChannelSlug(); };

check('channel page', slugAt('/xqc') === 'xqc');
check('channel subpage keeps the channel', slugAt('/xqc/videos/abc') === 'xqc');
check('slug is lowercased', slugAt('/XQC') === 'xqc');
check('popout chat reads the second segment', slugAt('/popout/xqc/chat') === 'xqc');
check('home is not a channel', slugAt('/') === null);
for (var page of ['category/just-chatting', 'terms-of-service', 'privacy-policy', 'cookie-policy',
  'community-guidelines', 'dmca-policy', 'browse/clips', 'login']) {
  check(`/${page} is not a channel`, slugAt(`/${page}`) === null);
}

// ─── Picker search debounce ───────────────────────────────────────────────
loadConst(['PICKER_SEARCH_DELAY']);
var timers = new Map(), nextTimer = 1;
setTimeout = (fn, delay) => { var id = nextTimer++; timers.set(id, { fn, delay }); return id; };
clearTimeout = id => { timers.delete(id); };
var runTimers = () => { var due = [...timers.values()]; timers.clear(); due.forEach(t => t.fn()); };

var pickerSearchTimer = null, refreshes = 0, active = true;
var pickerIsActive = () => active;
var pickerRefreshContent = () => { refreshes++; };
var pickerApplyActiveState = () => {};
load(['pickerAttachSearch']);

var listeners = [];
var input = { addEventListener: (type, fn) => { if (type === 'input') listeners.push(fn); } };
var panel = { isConnected: true };
pickerAttachSearch(panel, input);
pickerAttachSearch(panel, input);
check('search listener attached once', listeners.length === 1);
for (var k = 0; k < 6; k++) listeners[0]();
check('a burst of keystrokes leaves one pending rebuild', timers.size === 1 && [...timers.values()][0].delay === PICKER_SEARCH_DELAY);
runTimers();
check('which rebuilds once', refreshes === 1);
active = false;
listeners[0]();
runTimers();
check('no rebuild when the tab has been switched away', refreshes === 1);

// ─── Autocomplete attach ──────────────────────────────────────────────────
// Kick keeps the pages you came from in the document, hidden, each with its own
// chat input (seen live 2026-12-22): the new one comes first, the old one stays
// connected.
loadConst(['INPUT_SELECTORS']);
var inputEl = onScreen => ({ onScreen, isConnected: true, getClientRects() { return this.onScreen ? [{}] : []; } });
var pageInputs = [], attached = [];
var document = {
  querySelectorAll: sel => (sel === INPUT_SELECTORS[0] ? pageInputs : []),
  querySelector: sel => (sel === INPUT_SELECTORS[0] ? pageInputs[0] ?? null : null),
};
var attachAutocomplete = el => { if (!attached.includes(el)) attached.push(el); };
load(['isOnScreen', 'acInputs', 'acFindInput', 'attemptAcAttach']);

attemptAcAttach();
check('no input yet: nothing attached', attached.length === 0 && acFindInput() === null);
var first = inputEl(true);
pageInputs = [first];
attemptAcAttach();
check('the chat observer path attaches once the input appears', attached.length === 1 && acFindInput() === first);
first.onScreen = false;
var second = inputEl(true);
pageInputs = [second, first];
attemptAcAttach();
check('a new channel attaches its own input while the old one stays, hidden', attached.includes(second));
check('the visible input is the one used', acFindInput() === second);
pageInputs = [first, second];
check('the visible input is the one used, whatever the order', acFindInput() === second);

// ─── Navigation within one channel (2.21.6) ───────────────────────────────
// /chan → /chan/videos/… has the same emotes: nothing is torn down or reloaded.
var calls = [];
var initSeq = 0, emotesSettled = true, lastNavigationAt = 0, chatObserver = { disconnect: () => calls.push('disconnect') };
var visibleRefreshTimer = null, messageProcessQueue = [], messageProcessQueued = false, emoteVersion = 0;
var emoteMap = new Map([['KEKW', {}]]), activePickerImageLoader = null;
var channelSlug = 'xqc';
acHide = () => calls.push('acHide');
var hideTooltip = () => calls.push('hideTooltip');
var hideEmoteMenu = () => calls.push('hideEmoteMenu');
var queueVisibleEmoteRefresh = () => calls.push('refresh');
var routeChatRefreshDelay = () => 0;
var pickerMarkContentStale = (content) => calls.push(content.isConnected ? 'stale-open' : 'stale');
var resetPicker = () => calls.push('resetPicker');
var waitForDOMThenInit = () => calls.push('init');
var rerunIncompleteLoaders = () => calls.push('rerun');
load(['handleNavigation']);
location.pathname = '/xqc/videos/abc';
handleNavigation();
check('same channel: the emotes stay', emoteMap.size === 1 && emoteVersion === 0 && initSeq === 0);
check('…no reload, no picker reset, the observer kept', !calls.includes('init') && !calls.includes('resetPicker') && !calls.includes('disconnect'));
check('…the floating UI closes and chat is refreshed', ['acHide', 'hideTooltip', 'hideEmoteMenu', 'refresh'].every(c => calls.includes(c)));
check('…and providers that failed or only guessed get another go (2.21.7)', calls.includes('rerun'));
check('…an open picker keeps its images', !calls.includes('stale') && !calls.includes('stale-open'));
calls = [];
activePickerImageLoader = { isConnected: false };
handleNavigation();
check('same channel: a picker Kick removed releases its images (2.21.9)', calls.includes('stale'));
activePickerImageLoader = { isConnected: true };
calls = [];
handleNavigation();
check('…one still on the page is left alone', !calls.includes('stale-open'));
activePickerImageLoader = null;
calls = [];
location.pathname = '/trainwreckstv';
handleNavigation();
check('another channel: torn down and reloaded', emoteMap.size === 0 && initSeq === 1 && calls.includes('init') && calls.includes('disconnect'));
