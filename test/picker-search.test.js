// Picker search order within a provider group: exact match, then names that
// start with the query, then the rest; alphabetical within each, and plain
// alphabetical with no search.

load(['pickerCompareEmotes']);

function order(query, codes) {
  return codes.map(code => ({ code })).sort(pickerCompareEmotes(query)).map(e => e.code).join(' ');
}

var codes = ['AYAYApog', 'POGGERS', 'Pog', 'catPOG', 'PogU', 'KEKW'];
check('no search: alphabetical', order('', codes) === 'AYAYApog KEKW POGGERS Pog PogU catPOG');
check('exact, then prefix, then substring', order('pog', codes.filter(c => /pog/i.test(c))) === 'Pog POGGERS PogU AYAYApog catPOG');
check('no exact match: prefix first', order('pogg', ['xPOGGERS', 'POGGERS', 'POGGIES']) === 'POGGERS POGGIES xPOGGERS');
check('case-insensitive exact match', order('kekw', ['KEKWait', 'KEKW', 'aKEKW']) === 'KEKW KEKWait aKEKW');

// The search box: by its id until Kick's December 2026 redesign, then by type.
loadConst(['PICKER_SEARCH_SELECTORS']);
load(['pickerFindSearchInput']);
function panelWith(found) { return { querySelector: sel => found[sel] || null }; }
var byId = {}, byType = {};
check('old picker: found by id',
  pickerFindSearchInput(panelWith({ '#search-emotes-input': byId, 'input[type="search"]': byType })) === byId);
check('redesigned picker (generated id): found by type',
  pickerFindSearchInput(panelWith({ 'input[type="search"]': byType })) === byType);
check('no search box: null', pickerFindSearchInput(panelWith({})) === null);
