// What happens when Kick changes its page (2.23.0): the backup ways to find
// chat messages, the picker and the chat settings menu, and the self-check
// that names what broke.

loadConst(['MSG_SELECTORS', 'MSG_SELECTOR', 'MSG_ROW_SELECTORS', 'MSG_ROW_SELECTOR', 'CHAT_LIST_SELECTOR',
  'PICKER_PANEL_ID', 'PICKER_SEARCH_SELECTORS', 'CHAT_SETTINGS_ROW_ID', 'CHAT_SETTINGS_CHEVRON',
  'KICK_CHECK_MS', 'KICK_CHECK_GRACE_MS', 'PICKER_LOOK_MS']);
load(['createKickHealth', 'isOnScreen', 'messageSelector', 'setMsgRowFallback', 'checkChatMessages',
  'pickerFindSearchInput', 'pickerPanel', 'pickerPanelByParts', 'pickerPanelOf', 'lookForRenamedPicker', 'checkPickerTab',
  'chatSettingsOpenDialog', 'chatSettingsMenuRowOf', 'chatSettingsMenuList', 'chatSettingsIsMenuRow', 'chatSettingsListByShape',
  'chatSettingsInject']);

// ─── the self-check ───────────────────────────────────────────────────────
var answer = false;
var health = createKickHealth({ part: () => answer, throws: () => { throw new Error('no'); } });
var now = 1e6;
function run(times, page) {
  for (var i = 0; i < times; i++) health.run(now += KICK_CHECK_MS, page ?? 'a');
  return health.broken().join();
}
check('missing for less than the grace period: not reported', run(4) === '');
check('past it: reported; a check that throws never is', run(1) === 'part');
answer = null;
check('"can\'t tell" keeps what was found', run(1) === 'part');
answer = true;
check('working again: cleared', run(1) === '');
answer = false;
run(3); answer = null; run(1); answer = false;
check('"can\'t tell" restarts the grace period', run(4) === '');
run(2);
check('another channel starts over', run(1, 'b') === '');
run(2, 'b'); now += 3600e3;
check('so does a gap (sleep, a hidden tab)', run(1, 'b') === '');

// ─── a page ───────────────────────────────────────────────────────────────
// Nodes that answer to the selectors in `sels`.
function el(tag, sels, ...kids) {
  var n = {
    tagName: tag.toUpperCase(), sels, children: kids, parentElement: null, text: '',
    getClientRects: () => [1],
    get textContent() { return this.text + this.children.map(c => c.textContent).join(''); },
    matches: sel => sel.split(', ').some(s => s === tag || sels.includes(s)),
    all: () => kids.flatMap(k => [k, ...k.all()]),
    querySelectorAll: sel => n.all().filter(k => k.matches(sel)),
    querySelector: sel => n.querySelectorAll(sel)[0] ?? null,
    contains: o => o === n || n.all().includes(o),
    closest: sel => { for (var e = n; e; e = e.parentElement) if (e.matches(sel)) return e; return null; },
    hasAttribute: () => false,
    appendChild(k) { kids.push(k); k.parentElement = n; },
  };
  kids.forEach(k => { k.parentElement = n; });
  return n;
}
function page(...kids) {
  var body = el('body', [], ...kids);
  globalThis.document = {
    body,
    querySelector: sel => body.querySelector(sel),
    querySelectorAll: sel => body.querySelectorAll(sel),
    getElementById: id => body.querySelector('#' + id),
  };
}

// ─── chat messages ────────────────────────────────────────────────────────
var msgRowFallback = false, rerendered = 0;
var unrenderEmoteWraps = () => {}, rerenderEmotes = () => { rerendered++; }, log = () => {};
var rows = (n, ...sels) => Array.from({ length: n }, () => el('div', [MSG_ROW_SELECTORS[0]], el('div', sels)));
var list = (...kids) => el('div', ['#chatroom-messages'], ...kids);

page(list(...rows(8, MSG_SELECTORS[0])));
check('known messages: fine, read as before', checkChatMessages() === true && messageSelector() === MSG_SELECTOR);
page(list(...rows(8, '.something-new')));
check('rows with nothing known in them: whole rows are read', checkChatMessages() === true
  && messageSelector() === MSG_ROW_SELECTOR && rerendered === 1);
checkChatMessages();
check('…switched once, not on every check', rerendered === 1);
// Which of a row's texts are read for emotes in that mode.
loadConst(['SKIP_TEXT_SELECTORS', 'SKIP_TEXT_SELECTOR']);
load(['processMessageEl']);
var emoteVersion = 1, accept = null, processTextNode = () => {};
var NodeFilter = { SHOW_TEXT: 4, FILTER_REJECT: 2, FILTER_ACCEPT: 1 };
document.createTreeWalker = (_, __, f) => { accept = f.acceptNode; return { nextNode: () => null }; };
processMessageEl({ dataset: {} });
var reads = (inside) => {
  var p = { classList: { contains: () => false }, closest: sel => sel.split(', ').includes(inside) || null };
  return accept({ parentElement: p }) === NodeFilter.FILTER_ACCEPT;
};
check('…the message, not the name or the level badge', reads('span') && !reads('button') && !reads('svg'));
page(list(...rows(8, MSG_SELECTORS[1])));
check('known messages again: back to them', checkChatMessages() === true && messageSelector() === MSG_SELECTOR);
page(list(...rows(2, '.something-new')));
check('a quiet chat says nothing', checkChatMessages() === null && !msgRowFallback);
page(list());
check('neither does an empty one', checkChatMessages() === null);
page();
check('nor a page without chat', checkChatMessages() === null);
var full = list(); full.text = 'x'.repeat(500);
page(full);
check('chat text with no rows is a change', checkChatMessages() === false);

// ─── the picker ───────────────────────────────────────────────────────────
var injected = 0;
var queuePickerInject = () => { injected++; };
var section = el('div', ['[id^="emote-picker-section-"]']);
var tabs = el('div', [], el('button', ['button[data-active]']), el('button', ['button[data-active]']));
var grid = el('div', [], el('div', [], el('input', ['input[type="search"]']), tabs), el('div', [], section));
var renamed = el('div', [], grid);
page(el('div', []), el('div', [], renamed));
check('a picker without its id is found around its parts', pickerPanel() === renamed);
check('…also from inside it', pickerPanelOf(section) === renamed && pickerPanelOf(document.body) === null);
check('open without our tab: tried again, and counted', checkPickerTab() === false && injected === 1);
tabs.appendChild(el('button', ['#kte-picker-tab']));
check('with our tab: fine', checkPickerTab() === true);
renamed.getClientRects = () => [];
check('a closed picker says nothing', checkPickerTab() === null);
page(el('div', []));
check('neither does no picker at all', checkPickerTab() === null);

// ─── the chat settings menu ───────────────────────────────────────────────
var chatSettingsRowWorks = null;
var chatSettingsBuildRow = () => el('button', ['#' + CHAT_SETTINGS_ROW_ID]);
var menuRow = (label) => { var b = el('button', [], el('svg', [])); b.text = label; return b; };
var close = el('button', [], el('svg', []));
var menuList = el('div', [], menuRow('Identity'), menuRow('Chat appearance'), menuRow('Muted users'));
var dialog = el('div', [], el('div', [], close), menuList);
chatSettingsInject(dialog);
check('a menu without chevrons is left alone by the observer', menuList.children.length === 3 && chatSettingsRowWorks === null);
chatSettingsInject(dialog, true);
check('…but gets the row by its shape after a click on the gear', menuList.children.length === 4 && chatSettingsRowWorks === true);
chatSettingsRowWorks = null;
chatSettingsInject(el('div', [], el('div', [], close)), true);
check('a dialog that is no menu gets nothing', chatSettingsRowWorks === null);
dialog.matches = (s) => s === '[role="dialog"]'; dialog.closest = () => null; dialog.getClientRects = () => [1];
var realQueryAll = document.querySelectorAll;
var CHAT_GEAR_AREA_SELECTOR = '#chatroom-footer';
document.querySelectorAll = (s) => s === '[role="dialog"]' ? [dialog] : [];
check('a dialog opened by the click is the menu', chatSettingsOpenDialog([]) === dialog);
check('…one that was open before it is not', chatSettingsOpenDialog([dialog]) === null);
document.querySelectorAll = realQueryAll;

// ─── looking for a renamed picker ─────────────────────────────────────────
// It reads the whole page, so a busy chat must not have it look every time.
{
  const keep = { setTimeout: globalThis.setTimeout, now: Date.now, doc: globalThis.document, parts: pickerPanelByParts };
  let clock = 1e7, looks = 0, timers = [], found = null, injected = 0;
  Date.now = () => clock;
  globalThis.setTimeout = (fn, ms) => { timers.push({ fn, at: clock + ms }); return timers.length; };
  const tickTo = t => { clock = t; const due = timers.filter(x => x.at <= t); timers = timers.filter(x => x.at > t); due.forEach(x => x.fn()); };
  globalThis.document = { getElementById: () => null };
  pickerPanelByParts = () => { looks++; return found; };
  globalThis.queuePickerInject = () => { injected++; };
  pickerInjectTimer = null; pickerLookTimer = null; pickerLookedAt = 0;

  lookForRenamedPicker();
  check('the first change looks at once', looks === 1);
  for (let i = 0; i < 40; i++) { tickTo(clock + 10); lookForRenamedPicker(); }
  check('40 messages in 400 ms: no second look yet', looks === 1);
  found = { querySelector: () => null };
  tickTo(clock + 200);
  check('one look after the last of them, which finds the picker', looks === 2 && injected === 1);
  pickerInjectTimer = 1; tickTo(clock + 1000); lookForRenamedPicker();
  check('none while an inject is pending', looks === 2);

  globalThis.setTimeout = keep.setTimeout; Date.now = keep.now; globalThis.document = keep.doc; pickerPanelByParts = keep.parts;
}
