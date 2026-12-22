// The settings panel as settingsPanelRender builds it, on a small fake DOM:
// the group order every family card shares, the status line under the title,
// the Recently used empty state, and the destructive action's arm / Cancel /
// Esc / close flow (DESIGN.md's one rule for destructive actions), and the
// header mark against icon.svg.

loadConst(['UI_TEXT', 'PROVIDERS', 'MOTION_MODES', 'EMOTE_SIZES']);
loadConst(['KICK_CHECK_WORDS']);
var brokenParts = [];
var kickHealth = { broken: () => brokenParts };
load(['panelKickNote', 'panelEl', 'panelChip', 'panelGroup', 'panelSwitch', 'panelProviderChips', 'panelStatusText',
  'panelStatusLine', 'panelDisarmClear', 'panelFocusTarget', 'pickerChipState', 'settingsPanelRender',
  'settingsPanelClose', 'settingsPanelKeydown']);

function FakeNode(tag) {
  this.tagName = tag.toUpperCase();
  this.className = '';
  this.children = [];
  this.dataset = {};
  this.style = {};
  this.attrs = {};
  this.listeners = {};
  this.disabled = false;
  this._text = '';
  var self = this;
  this.classList = { add(c) { self.className = (self.className + ' ' + c).trim(); } };
}
Object.defineProperty(FakeNode.prototype, 'textContent', {
  get() { return this._text + this.children.map(c => c.textContent).join(''); },
  set(v) { this.children = []; this._text = String(v); },
});
FakeNode.prototype.appendChild = function (c) { this.children.push(c); return c; };
FakeNode.prototype.append = function (...cs) { cs.forEach(c => this.children.push(c)); };
FakeNode.prototype.setAttribute = function (k, v) { this.attrs[k] = String(v); };
FakeNode.prototype.getAttribute = function (k) { return this.attrs[k] ?? null; };
FakeNode.prototype.addEventListener = function (type, fn) { (this.listeners[type] ||= []).push(fn); };
FakeNode.prototype.click = function () { (this.listeners.click || []).forEach(fn => fn({ target: this })); };
FakeNode.prototype.focus = function () { document.activeElement = this; };
FakeNode.prototype.remove = function () {};
FakeNode.prototype.all = function () {
  return this.children.flatMap(c => (c instanceof FakeNode ? [c, ...c.all()] : []));
};
FakeNode.prototype.contains = function (n) { return n === this || this.all().includes(n); };
FakeNode.prototype.querySelector = function (sel) {
  var m = /^\[data-kte-key="([^"]+)"\]:not\(:disabled\)$/.exec(sel);
  if (!m) throw new Error('unexpected selector ' + sel);
  return this.all().find(n => n.dataset.kteKey === m[1] && !n.disabled) ?? null;
};
FakeNode.prototype.byClass = function (c) {
  return this.all().filter(n => n.className.split(' ').includes(c));
};

var savedDoc = typeof document === 'undefined' ? undefined : document;
globalThis.document = {
  activeElement: null,
  createElement: tag => new FakeNode(tag),
  createTextNode: text => ({ textContent: text }),
  removeEventListener() {},
};

var t = UI_TEXT.en;
var store = { providers: { '7TV': true, BTTV: true, FFZ: true }, globals: { '7TV': true, BTTV: true, FFZ: true }, motion: 'always', size: 'medium', autocomplete: true, preview: true };
var usage = new Map();
var reduced = false;
var cleared = 0;
var card = new FakeNode('div');
var panelBackdrop = { querySelector: () => card, remove() {} };
var panelConfirmClear = false;
var tipAnchor = null;
var uiText = () => t;
var chatSettingsRowLabel = () => 'Third-party emotes';
var settingsLoad = () => store;
var settingsUpdate = fn => fn(store);
var providerEnabled = p => store.providers[p] ?? true;
var globalsEnabled = p => store.globals[p] ?? true;
var prefersReducedMotion = () => reduced;
var usageLoad = () => usage;
var usageClear = () => { cleared++; usage.clear(); };
var pickerRecentEmotes = () => [...usage.keys()].map(code => ({ code, emote: {} }));
var panelRecentStrip = () => { var s = new FakeNode('div'); s.className = 'kte-panel-recent'; return s; };
var showTooltip = () => {}, hideTooltip = () => {}, applyProviderSettings = () => {}, pickerRefreshIfBuilt = () => {};
var panelMarkIcon = () => new FakeNode('svg');
var rerenderEmotes = () => {}, applyEmoteSize = () => {}, acHide = () => {}, acRefreshOpen = () => {};

function render() { settingsPanelRender(); return card; }
function groups() { return card.byClass('kte-panel-group'); }
function label(group) { return group.children[0].textContent; }
function recentGroup() { return groups().find(g => label(g) === t.recent); }
function key(name) { return card.all().find(n => n.dataset.kteKey === name) ?? null; }
function status() { return card.byClass('kte-panel-sub')[0]; }

// ── Group order ─────────────────────────────────────────────────────────
render();
check('groups: Providers · Emote size · Animated · Global emotes · Recently used · Options',
  groups().map(label).join(' | ') === [t.providers, t.size, t.animated, t.globals, t.recent, t.options].join(' | '));

// The "Kick changed something" note (2.23.0).
render();
check('no note while everything works', card.byClass('kte-kick-note').length === 0);
brokenParts = ['picker', 'channel'];
render();
var note = card.byClass('kte-kick-note')[0];
check('the note comes right after the header and names what broke', note === card.children[1]
  && note.textContent === `${t.kickChanged}${t.kickBroken.replace('{list}', `${t.partPicker}, ${t.partChannel}`)}`);
check('every part has a name in every language', Object.keys(UI_TEXT).every(l =>
  Object.values(KICK_CHECK_WORDS).every(k => !!UI_TEXT[l][k])));
brokenParts = [];

// ── Status line ─────────────────────────────────────────────────────────
check('status line sits under the title', status() && card.byClass('kte-panel-titles')[0].children[1] === status());
check('status: "3 providers · Always", the count in green bold',
  status().textContent === '3 providers · Always' && status().children[0].tagName === 'B' &&
  status().children[0].textContent === '3 providers');
key('providers:BTTV').click();
check('…and follows a provider switched off', status().textContent === '2 providers · Always');
key('providers:FFZ').click();
check('…with English\'s singular for one', status().textContent === '1 provider · Always');
key('motion:hover').click();
check('…and the animation mode', status().textContent === '1 provider · On hover');
reduced = true;
render();
check('…which reads Never under Reduce motion', status().textContent === '1 provider · Never');
reduced = false;
check('global sets don\'t count as providers', (store.globals['7TV'] = false, render(), status().textContent === '1 provider · On hover'));
var cs = UI_TEXT.cs;
check('another language puts the count in its own phrase', panelStatusText(store, cs).join('') === 'Poskytovatelé: 1 · Při najetí');

// ── Recently used: empty state ──────────────────────────────────────────
render();
var empty = recentGroup().byClass('kte-panel-empty');
check('nothing remembered: the empty state stands in for the list, inside the group',
  empty.length === 1 && empty[0].textContent === t.usedNone && recentGroup().children.length === 2);
check('…with no Clear button and no note', !key('clear') && !recentGroup().byClass('kte-panel-note').length);

// ── Recently used: the destructive action ───────────────────────────────
usage.set('KEKW', {}).set('Pog', {});
render();
function clearRow() { var g = recentGroup(); return g.children[g.children.length - 1]; }
check('with something to clear: strip, note, then Clear last in the group',
  recentGroup().children[1].className === 'kte-panel-recent' && recentGroup().children[2].className === 'kte-panel-note' &&
  clearRow().children[0] === key('clear') && !recentGroup().byClass('kte-panel-empty').length);
check('…full width, not armed', clearRow().style.gridTemplateColumns === '1fr' && clearRow().children.length === 1 &&
  key('clear').textContent === t.clear && key('clear').dataset.on === '0' && /kte-chip-danger/.test(key('clear').className));
key('clear').click();
check('first click arms it: two columns, Confirm clear and Cancel',
  panelConfirmClear && clearRow().style.gridTemplateColumns === 'repeat(2, minmax(0, 1fr))' &&
  key('clear').textContent === t.confirmClear && key('clear').dataset.on === '1' &&
  clearRow().children[1] === key('cancel') && key('cancel').textContent === t.cancel && key('cancel').dataset.on === '0');
check('…and clears nothing yet', cleared === 0 && usage.size === 2);
key('cancel').click();
check('Cancel disarms', !panelConfirmClear && !key('cancel') && key('clear').textContent === t.clear && cleared === 0);
key('clear').click();
key('clear').click();
check('armed, the second click clears', cleared === 1 && !panelConfirmClear);
check('…and the group goes back to its empty state', !key('clear') && recentGroup().byClass('kte-panel-empty').length === 1);

usage.set('KEKW', {});
render();
key('clear').click();
settingsPanelClose();
check('closing the card disarms', !panelConfirmClear);
panelBackdrop = { querySelector: () => card, remove() {} };
render();
key('clear').click();
var esc = { key: 'Escape', preventDefault() {}, stopPropagation() {} };
settingsPanelKeydown(esc);
check('Esc closes the card, which disarms', !panelConfirmClear && panelBackdrop === null && cleared === 1);

if (savedDoc !== undefined) globalThis.document = savedDoc;

// ── The header mark is icon.svg's face ──────────────────────────────────
var iconSvg = readFile('icon.svg');
var markSrc = fnSource('panelMarkIcon');
var iconPaths = [...iconSvg.matchAll(/ d="([^"]+)"/g)].map(m => m[1]);
var iconCircles = [...iconSvg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)].map(m => m.slice(1));
check('panelMarkIcon draws icon.svg\'s paths and circles, unchanged',
  iconPaths.length === 2 && iconPaths.every(d => markSrc.indexOf(`d: '${d}'`) > 0) &&
  iconCircles.length === 2 && iconCircles.every(([cx, cy, r]) => markSrc.indexOf(`cx: '${cx}', cy: '${cy}', r: '${r}'`) > 0));
check('…as a 6px line with round caps and joins, without the dark square',
  /stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/.test(iconSvg) &&
  /'stroke-width': '6'/.test(markSrc) && /'stroke-linecap': 'round'/.test(markSrc) &&
  /'stroke-linejoin': 'round'/.test(markSrc) && !/#101013|'rect'/.test(markSrc));
