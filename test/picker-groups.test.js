// The 7TV+ tab's groups: what each holds, which one shows, and when the line at
// the bottom follows the pointer.

loadConst(['PICKER_GROUP_FALLBACK', 'PICKER_RECENT_LIMIT']);
load(['pickerCompareEmotes', 'pickerFavouriteEmotes', 'pickerRecentEmotes', 'pickerGroupEmotes', 'pickerGroupToShow', 'pickerMovesDown', 'pickerInsertFirst']);

var emoteMap = new Map(['Pog', 'KEKW', 'catPog', 'AYAYA'].map(code => [code, { source: '7TV' }]));
var channelEmoteCodes = new Set(['KEKW', 'catPog']);
var favCodes = () => ['KEKW', 'gone'];
var usageLoad = () => new Map([['Pog', { n: 1, t: 1 }], ['AYAYA', { n: 1, t: 2 }]]);
var codes = list => list.map(e => e.code).join(' ');

var all = pickerGroupEmotes('');
check('each group holds its own', codes(all.favourites) === 'KEKW' && codes(all.recent) === 'AYAYA Pog'
  && codes(all.channel) === 'KEKW catPog' && codes(all.everywhere) === 'AYAYA Pog');
var found = pickerGroupEmotes('pog');
check('a search narrows every group', codes(found.favourites) === '' && codes(found.recent) === 'Pog'
  && codes(found.channel) === 'catPog' && codes(found.everywhere) === 'Pog');

check('the group picked shows', pickerGroupToShow(all, 'recent') === 'recent');
check('an empty one gives way to the channel (the last star removed)', pickerGroupToShow({ ...all, favourites: [] }, 'favourites') === 'channel');
check('no channel emotes: the global ones', pickerGroupToShow({ ...all, channel: [] }, 'channel') === 'everywhere');
check('nothing at all: none', pickerGroupToShow({ favourites: [], recent: [], channel: [], everywhere: [] }, 'channel') === null);

var at = (clientX, clientY) => ({ clientX, clientY });
check('on the way down to the star, the line waits', pickerMovesDown(at(10, 10), at(60, 60)) && pickerMovesDown(at(200, 10), at(200, 60)));
check('along a row or up, it follows', !pickerMovesDown(at(10, 10), at(60, 12)) && !pickerMovesDown(at(10, 60), at(10, 10)));
check('the first emote pointed at: it follows', !pickerMovesDown(null, at(10, 10)));

var inserted = [];
var pickerInsert = code => inserted.push(code);
check('Enter in the search takes the first result', pickerInsertFirst({ querySelector: () => ({ dataset: { code: 'Pog' } }) }) && inserted.join() === 'Pog');
check('and nothing when there is none', !pickerInsertFirst({ querySelector: () => null }) && inserted.length === 1);
