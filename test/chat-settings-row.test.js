// The "Third-party emotes" row in Kick's chat settings menu. The chat observer
// adds it when the menu changes; init() also adds it once at startup, so a
// menu that was already open when the script loaded gets it too (2.15.9).

loadConst(['CHAT_SETTINGS_ROW_ID', 'CHAT_SETTINGS_CHEVRON']);
var chatSettingsRowWorks = null;
load(['chatSettingsMenuRowOf', 'chatSettingsMenuList', 'chatSettingsInject']);

var built = 0;
var chatSettingsBuildRow = () => { built++; return { id: CHAT_SETTINGS_ROW_ID, hasAttribute: () => true }; };

// A stand-in for the menu: its top-level list holds rows with a ChevronRight
// icon. `tag` is the row's element: li in the old #chat-settings-panel, a
// <button> in the redesigned dialog (2026-12).
function makeMenu(tag) {
  var rows = [];
  var list = {
    children: rows,
    appendChild(row) { rows.push(row); },
    querySelector: sel => rows.find(r => sel === '#' + r.id) || null,
  };
  var row = {
    parentElement: list,
    hasAttribute: () => false,
    querySelector: sel => (sel === CHAT_SETTINGS_CHEVRON ? chevron : null),
  };
  var chevron = { closest: sel => (sel === tag ? row : null) };
  rows.push(row);
  return {
    list: list,
    querySelectorAll: sel => (sel === CHAT_SETTINGS_CHEVRON ? [chevron] : []),
  };
}

chatSettingsInject(null);
check('menu closed (no panel): nothing is built', built === 0);

['li', 'button'].forEach(function (tag) {
  built = 0;
  var menu = makeMenu(tag);
  check(tag + ' rows: the list is found from the chevron', chatSettingsMenuList(menu) === menu.list);
  chatSettingsInject(menu);
  check(tag + ' rows: an open menu gets the row', built === 1 && menu.list.children.length === 2);
  chatSettingsInject(menu);
  check(tag + ' rows: a second pass does not add it twice', built === 1 && menu.list.children.length === 2);
});

check('a dialog without chevron rows is not the menu',
  chatSettingsMenuList({ querySelectorAll: () => [] }) === null);

var initSrc = fnSource('init');
var observerAt = initSrc.indexOf('startChatObserver();');
var injectAt = initSrc.indexOf('chatSettingsInject(chatSettingsPanel());');
check('init() adds the row at startup, after starting the observer', observerAt >= 0 && injectAt > observerAt);

// The row's family look (2.15.10): it keeps Kick's cloned row (and so its
// place and metrics) but is tagged for the shared stylesheet and the chevron
// becomes the green tile.
(function () {
  function Node(tag, cls) {
    this.tag = tag; this.tagName = tag.toUpperCase(); this.attrs = {}; this.kids = []; this.parent = null; this.listeners = {};
    if (cls) this.attrs.class = cls;
  }
  Node.prototype.setAttribute = function (k, v) { this.attrs[k] = String(v); };
  Node.prototype.getAttribute = function (k) { return k in this.attrs ? this.attrs[k] : null; };
  Node.prototype.hasAttribute = function (k) { return k in this.attrs; };
  Node.prototype.removeAttribute = function (k) { delete this.attrs[k]; };
  Node.prototype.appendChild = function (c) { c.parent = this; this.kids.push(c); return c; };
  Node.prototype.addEventListener = function (t, f) { this.listeners[t] = f; };
  Node.prototype.all = function () { return this.kids.reduce((a, k) => a.concat(k, k.all()), []); };
  Node.prototype.remove = function () { var k = this.parent.kids; k.splice(k.indexOf(this), 1); this.parent = null; };
  Node.prototype.querySelectorAll = function (sel) {
    if (sel === '*') return this.all();
    if (sel === CHAT_SETTINGS_CHEVRON) return this.all().filter(n => n.tag === 'svg' && n.getAttribute('data-ds-icon') === 'ChevronRight');
    if (sel === '[id], [data-testid]') return this.all().filter(n => n.hasAttribute('id') || n.hasAttribute('data-testid'));
    return this.all().filter(n => n.tag === sel);
  };
  Node.prototype.querySelector = function (sel) { return this.querySelectorAll(sel)[0] || null; };
  Node.prototype.replaceWith = function (n) { var k = this.parent.kids; k[k.indexOf(this)] = n; n.parent = this.parent; };
  Node.prototype.cloneNode = function () {
    var c = new Node(this.tag); Object.assign(c.attrs, this.attrs); c.text = this.text;
    this.kids.forEach(k => c.appendChild(k.cloneNode())); return c;
  };
  Object.defineProperty(Node.prototype, 'textContent', {
    get() { return (this.text || '') + this.kids.map(k => k.textContent).join(''); },
    set(v) { this.text = v; this.kids = []; },
  });

  var savedDoc = typeof document === 'undefined' ? undefined : document;
  globalThis.document = {
    createElement: t => new Node(t),
    createElementNS: (ns, t) => new Node(t),
  };
  globalThis.chatSettingsRowOpen = () => {};
  loadConst(['CHAT_SETTINGS_ROW_LABELS']);
  load(['panelMarkIcon', 'kickLang', 'chatSettingsRowLabel', 'familyRowStripKickStates', 'chatSettingsBuildRow']);

  var li = new Node('li', 'h-10 px-1.5');
  var div = li.appendChild(new Node('div', 'flex items-center hover:bg-surface-tint rounded'));
  div.appendChild(new Node('span'));
  var chev = div.appendChild(new Node('svg')); chev.setAttribute('data-ds-icon', 'ChevronRight');

  var row = chatSettingsBuildRow(li);
  var tile = row.all().find(n => n.hasAttribute('data-kick-family-tile'));
  check('the row is tagged as a family row and keeps Kick\'s classes',
    row.hasAttribute('data-kick-family-row') && row.getAttribute('class') === 'h-10 px-1.5');
  check('the chevron is swapped for the tile holding the panel mark',
    !!tile && tile.kids[0].tag === 'svg' && !row.all().some(n => n.getAttribute('data-ds-icon') === 'ChevronRight'));
  check('Kick\'s own row is untouched', !li.hasAttribute('data-kick-family-row') && div.kids[1] === chev);

  // Kick's layered !important hover would outrank the family hover (2.21.1).
  var stateLi = new Node('li', 'h-10 betterhover:hover:bg-[#2A2D32]! focus-within:bg-[#2A2D32]! px-1.5');
  var stateDiv = stateLi.appendChild(new Node('div', 'flex data-highlighted:bg-state-hovered hover:bg-white/10 active:scale-95 rounded'));
  stateDiv.appendChild(new Node('span'));
  stateDiv.appendChild(new Node('svg'));
  var stateRow = chatSettingsBuildRow(stateLi);
  check('Kick\'s hover, focus and highlight classes come off the copy, the rest stay',
    stateRow.getAttribute('class') === 'h-10 px-1.5' && stateRow.kids[0].getAttribute('class') === 'flex rounded');
  check('…and stay on Kick\'s own row', stateLi.getAttribute('class').includes('betterhover:hover:'));

  // The redesigned menu (2026-12): the row is a <button> with a leading icon,
  // the label, Identity's empty unread dot, and the chevron at the end.
  var button = new Node('button', 'h-auto min-h-11.5 w-full betterhover:transition-state-layer gap-3');
  button.setAttribute('type', 'button');
  var lead = button.appendChild(new Node('svg')); lead.setAttribute('data-ds-icon', 'PersonOutline');
  button.appendChild(new Node('span', 'min-w-0 flex-1 truncate')).textContent = 'Identity';
  var dot = button.appendChild(new Node('span', 'size-3 rounded-full')); dot.setAttribute('aria-hidden', 'true');
  var endChev = button.appendChild(new Node('svg')); endChev.setAttribute('data-ds-icon', 'ChevronRight');
  var newRow = chatSettingsBuildRow(button);
  var newTile = newRow.all().find(n => n.hasAttribute('data-kick-family-tile'));
  check('new markup: the leading icon becomes the tile, first in the row', newRow.kids[0] === newTile);
  check('new markup: the chevron goes (the row opens a panel, not a sub-page)',
    !newRow.all().some(n => n.getAttribute('data-ds-icon') === 'ChevronRight'));
  check('new markup: Kick\'s empty unread dot is not copied', newRow.kids.length === 2);
  check('new markup: still a plain button, with no role or tabindex added',
    newRow.getAttribute('role') === null && newRow.tabIndex === undefined && newRow.getAttribute('type') === 'button');
  check('new markup: no keydown handler of its own (a button clicks on Enter and Space)',
    !newRow.listeners.keydown && typeof newRow.listeners.click === 'function');
  check('old markup: the li still gets the button role and a keydown handler',
    row.getAttribute('role') === 'button' && typeof row.listeners.keydown === 'function');
  check('new markup: Kick\'s state-layer hover class comes off the copy',
    !newRow.getAttribute('class').includes('hover'));

  var labelOf = r => r.all().find(n => n.hasAttribute('data-kick-family-label'));
  check('the label is English by default, and tagged', labelOf(row) && labelOf(row).text === 'Third-party emotes');

  // Kick's language (2.16.0), read from <html lang>.
  globalThis.document.documentElement = { lang: 'cs' };
  check('Kick in Czech: Czech label', labelOf(chatSettingsBuildRow(li)).text === 'Emoty třetích stran');
  document.documentElement.lang = 'pt-BR';
  check('a regional code uses its language (pt-BR → pt)', labelOf(chatSettingsBuildRow(li)).text === 'Emotes de terceiros');
  document.documentElement.lang = 'xx';
  check('no translation: English', labelOf(chatSettingsBuildRow(li)).text === 'Third-party emotes');
  check('every Kick language has a label, and none is empty',
    ['en', 'ar', 'bg', 'cs', 'da', 'de', 'el', 'es', 'fi', 'fr', 'hu', 'id', 'it', 'ja', 'ko', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sk', 'sv', 'th', 'tr', 'uk', 'vi', 'zh']
      .every(l => typeof CHAT_SETTINGS_ROW_LABELS[l] === 'string' && CHAT_SETTINGS_ROW_LABELS[l].length > 0) &&
    Object.keys(CHAT_SETTINGS_ROW_LABELS).length === 28);

  if (savedDoc !== undefined) globalThis.document = savedDoc;
})();
