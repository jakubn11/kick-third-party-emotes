// The settings menu's pages (settingsPage and settingsRecentPage): plain
// descriptions of rows, which the shared menu draws. Their order, what each
// value says, and what each row changes.

loadConst(['UI_TEXT', 'PROVIDERS', 'PROVIDER_TITLES', 'MOTION_MODES', 'EMOTE_SIZES', 'KICK_CHECK_WORDS', 'PROVIDER_COLOURS']);
load(['settingsPage', 'settingsKickNote', 'settingsProviderRows', 'settingsRecentPage']);

var t = UI_TEXT.en;
var store = {
  providers: { '7TV': true, BTTV: true, FFZ: true }, globals: { '7TV': true, BTTV: true, FFZ: true },
  motion: 'always', size: 'medium', autocomplete: true, preview: true,
};
var usage = new Map();
var emoteIcon = () => null;
var reduced = false;
var brokenParts = [];
var did = [];
var note = name => () => { did.push(name); };
var kickHealth = { broken: () => brokenParts };
var uiText = () => t;
var chatSettingsRowLabel = () => 'Third-party emotes';
var settingsLoad = () => store;
var settingsUpdate = fn => fn(store);
var providerEnabled = p => store.providers[p];
var globalsEnabled = p => store.globals[p];
var prefersReducedMotion = () => reduced;
var usageLoad = () => usage;
var usageClear = () => { did.push('clear'); usage.clear(); };
var pickerRecentEmotes = () => [...usage.keys()].map(code => ({ code, emote: {} }));
var settingsRecentStrip = recent => ({ strip: recent.length });
var hideTooltip = note('tip'), applyProviderSettings = note('chat'), pickerRefreshIfBuilt = note('picker');
var rerenderEmotes = note('chat'), applyEmoteSize = note('size'), acHide = note('ac'), acRefreshOpen = note('ac');

function rows() { return settingsPage(null).rows.filter(Boolean); }
function row(label, page) { return (page ? page.rows : rows()).find(r => r && r.label === label); }
// The rows of one box.
function box(head) {
  var all = rows(), from = all.findIndex(r => r.head === head) + 1;
  var to = all.findIndex((r, i) => i >= from && (r.head || r.line));
  return all.slice(from, to < 0 ? undefined : to);
}
function inBox(head, label) { return box(head).find(r => r.label === label); }

check('order: what shows, how it looks, then the switches and what is remembered',
  rows().filter(r => r.head || r.line || !(r.pick || r.chip || r.note)).map(r => r.head || r.label || '-').join(' | ') ===
  [t.providers, t.size, t.animated, t.globals, '-', t.suggest, t.preview, t.recent].join(' | '));
check('the header says what is set now', settingsPage(null).status === '7TV, BetterTTV, FFZ' && settingsPage(null).more === 'Always' &&
  row(t.recent).value === '');
check('each provider in its colour', box(t.providers).filter(r => r.chip).every(r => r.colour && r.colour === PROVIDER_COLOURS[r.label === 'BetterTTV' ? 'BTTV' : r.label]));
reduced = true;
check('Reduce motion: the header reads Never, and a note says why', settingsPage(null).more === 'Never' &&
  box(t.animated)[3].note === t.reducedNote);
reduced = false;

var back = () => {};
check('opened from Kick\'s chat settings, it can go back there', settingsPage(back).back === back && settingsPage(null).back === null);

// The "Kick changed something" note (2.23.0).
brokenParts = ['picker', 'channel'];
check('the self-check\'s note comes first and names what broke', rows()[0].warn === t.kickChanged &&
  rows()[0].text === t.kickBroken.replace('{list}', `${t.partPicker}, ${t.partChannel}`));
check('every part has a name in every language', Object.keys(UI_TEXT).every(l =>
  Object.values(KICK_CHECK_WORDS).every(k => !!UI_TEXT[l][k])));
brokenParts = [];

inBox(t.providers, 'BetterTTV').flip();
check('switching a provider off redraws chat and the picker', store.providers.BTTV === false && did.join() === 'chat,picker');
check('…and the header leaves it out', settingsPage(null).status === '7TV, FFZ' && !inBox(t.providers, 'BetterTTV').on);
check('…without touching its emotes for every channel', store.globals.BTTV === true && inBox(t.globals, 'BetterTTV').on);
PROVIDERS.forEach(p => { store.providers[p] = false; });
check('none on reads as a dash', settingsPage(null).status === '–');

row('Large').pick();
check('a size is applied at once', store.size === 'large' && did.includes('size') && row('Large').checked);
row('On hover').pick();
check('and so is an animation mode', store.motion === 'hover' && row('On hover').checked);

did = [];
row(t.suggest).flip();
check('switching suggestions off closes an open strip', store.autocomplete === false && did.join() === 'ac');

check('nothing remembered: a note and no Clear', settingsRecentPage().rows.length === 1 && settingsRecentPage().rows[0].note === t.usedNone);
usage.set('KEKW', {});
check('one remembered', settingsRecentPage().rows[1].note === t.usedOne);
usage.set('Pog', {});
var recent = settingsRecentPage().rows;
check('the emotes, how many, then Clear', recent[0].node.strip === 2 && recent[1].note.startsWith('2 emotes') &&
  recent[2].label === t.clear && row(t.recent).value === 2);
check('Clear is red and asks once more', recent[2].danger && recent[2].confirm === t.confirmClear && recent[2].cancel === t.cancel);
did = [];
recent[2].run();
check('…then clears, and redraws the picker and the suggestions', did.join() === 'clear,picker,ac');
