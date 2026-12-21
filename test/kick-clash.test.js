// Kick's own emote names (2.21.14 follow-up): Kick's chat editor turns a typed
// name from its list into Kick's emote, so autocomplete marks third-party
// emotes that share one. And the popup opens above Kick's quick-emotes strip.

load(['isSafeTextToken', 'kickEmoteNamesFrom']);

var names = kickEmoteNamesFrom([
  { name: 'Global', emotes: [{ name: 'EZ', subscribers_only: false }, { name: 'AYAYA' }] },
  { name: 'Emojis', emotes: [{ name: 'emojiAngel', subscribers_only: false }] },
  { slug: 'xqc', emotes: [{ name: 'xqcLK', subscribers_only: false }, { name: 'xqcSub', subscribers_only: true }] },
  { emotes: [{ name: 'has space' }, { name: '' }, null, { name: 42 }] },
  null,
]);
check('Global, Emojis and the channel set are read', names.has('EZ') && names.has('AYAYA') && names.has('emojiAngel') && names.has('xqcLK'));
check('subscriber-only emotes are left out', !names.has('xqcSub'));
check('malformed names are ignored', names.size === 4);
check('a non-array answer gives no names', kickEmoteNamesFrom({ error: 1 }).size === 0 && kickEmoteNamesFrom(null).size === 0);

loadConst(['AC_ABOVE_INPUT_GAP']);
load(['acAnchorTop']);
var input = { top: 763, bottom: 783, width: 200, height: 20 };
check('no strip: the input\'s top', acAnchorTop(input, [undefined]) === 763);
check('a visible strip just above: its top', acAnchorTop(input, [{ top: 714, bottom: 750, width: 316, height: 36 }]) === 714);
check('a hidden (zero-size) strip is ignored', acAnchorTop(input, [{ top: 0, bottom: 0, width: 0, height: 0 }]) === 763);
check('a strip far above the input is ignored', acAnchorTop(input, [{ top: 100, bottom: 136, width: 316, height: 36 }]) === 763);
check('a strip below the input is ignored', acAnchorTop(input, [{ top: 790, bottom: 826, width: 316, height: 36 }]) === 763);

// A clashing name never leads the list: Tab completes the top match, and Kick
// would swap that name for its own emote.
loadConst(['AC_RESULTS', 'AC_SCAN_CAP']);
load(['acGetIndex', 'acSearch']);
var emoteVersion = 1;
var acIndex = null;
var acIndexVersion = -1;
var emoteMap = new Map([['Clap', {}], ['Clap2', {}], ['ClapClap', {}], ['xClap', {}]]);
var favHas = () => false;
var usageCount = () => 0;
var kickEmoteNames = new Set(['Clap']);
var ranked = acSearch('Cla').map(m => m.code);
check('a clashing prefix match goes after every other match', ranked.join() === 'Clap2,ClapClap,xClap,Clap');
kickEmoteNames = new Set();
check('without clashes the order is unchanged', acSearch('Cla').map(m => m.code).join() === 'Clap,Clap2,ClapClap,xClap');
