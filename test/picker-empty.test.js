// The 7TV+ tab's empty and loading messages (pickerEmptyNode).

loadConst(['PICKER_STATUS_DELAY_MS']);
load(['pickerEmptyNode']);

var timers = [];
setTimeout = function (fn, ms) { timers.push({ fn: fn, ms: ms }); return timers.length; };
var uiText = function () { return { emptyLoading: 'Emotes loading…' }; };
document = {
  createElement: function (tag) {
    var attrs = {};
    return { tagName: tag, textContent: '', attrs: attrs, setAttribute: function (n, v) { attrs[n] = String(v); } };
  },
};

var empty = pickerEmptyNode('No emotes found');
check('an empty result is plain text, at once, and not a live region',
  empty.textContent === 'No emotes found' && !('role' in empty.attrs) && empty.className === 'kte-picker-empty' && timers.length === 0);

var loading = pickerEmptyNode('Emotes loading…');
check('loading goes in as an empty live region, so a screen reader hears the words arrive',
  loading.attrs.role === 'status' && loading.textContent === '' && timers.length === 1);
timers[0].fn();
check('…and gets its words a moment later', loading.textContent === 'Emotes loading…' && timers[0].ms === PICKER_STATUS_DELAY_MS);

