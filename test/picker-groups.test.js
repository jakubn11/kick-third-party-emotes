// The 7TV+ tab's sections: favourites and recently used, then one category per
// provider with its channel and global emotes together.

loadConst(['PROVIDERS', 'PROVIDER_TITLES']);
load(['sourceName', 'pickerCompareEmotes', 'pickerBuildContent']);

var document = { createElement: () => ({ children: [], appendChild(c) { this.children.push(c); } }) };
var uiText = () => ({ favourites: 'Oblíbené', recent: 'Nedávno použité' });
var e = source => ({ source });
var emoteMap = new Map([
  ['Zeta', e('7TV')], ['alpha', e('7TV')], ['Dog', e('BTTV')], ['Cat', e('BTTV (twitch)')], ['Fish', e('FFZ (channel)')],
]);
var starred = [{ code: 'Zeta', emote: emoteMap.get('Zeta') }];
var pickerFavouriteEmotes = lower => starred.filter(s => s.code.toLowerCase().includes(lower));
var pickerRecentEmotes = lower => (lower ? [] : [{ code: 'Dog', emote: emoteMap.get('Dog') }]);
var pickerBuildSection = (label, emotes, shown, key) => ({ text: `${key}|${label}|${emotes.map(x => x.code)}|${shown}` });
var pickerEmptyMessage = q => `nothing for ${q}`;
var pickerEmptyNode = text => ({ text });
var sections = (q, shown) => pickerBuildContent(q, shown).children[0].children?.map(s => s.text);

check('favourites and recently used, then 7TV, BetterTTV and FFZ',
  sections('', new Map([['BTTV', 80]])).join('\n') === [
    'Favourites|Oblíbené|Zeta|undefined',
    'Recently used|Nedávno použité|Dog|undefined',
    '7TV|7TV|Zeta,alpha|undefined',
    'BTTV|BetterTTV|Cat,Dog|80',
    'FFZ|FFZ|Fish|undefined',
  ].join('\n'));
check('a search leaves out the providers without a match', sections('cat').join() === 'BTTV|BetterTTV|Cat|undefined');
check('no match anywhere: the message', pickerBuildContent('zzz').children[0].text === 'nothing for zzz');
