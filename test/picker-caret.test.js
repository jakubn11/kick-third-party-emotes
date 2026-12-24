// Where an emote picked in the picker lands: at the last text cursor in the
// chat input, else after the text.
load(['rememberInputCaret', 'restoreInputCaret']);

var Node = { TEXT_NODE: 3, ELEMENT_NODE: 1 };
var inputCaret = null;
var text = data => ({ nodeType: 3, data, lastChild: null });
var input = (...nodes) => {
  var el = { nodeType: 1, _kteAC: true, childNodes: nodes, lastChild: nodes[nodes.length - 1] ?? null };
  el.contains = node => node === el || nodes.includes(node);
  el.closest = () => el;
  nodes.forEach(node => { node.parentElement = el; });
  return el;
};
var sel = {
  rangeCount: 1,
  collapse(node, offset) { this.at = [node, offset]; },
  selectAllChildren(el) { this.at = [el, 'all']; },
  collapseToEnd() { this.at = [this.at[0], 'end']; },
};
var window = { getSelection: () => sel };
var cursor = (node, offset) => { sel.focusNode = node; sel.focusOffset = offset; rememberInputCaret(); };

var words = text('hello there');
var box = input(words);
restoreInputCaret(box);
check('never focused: after the text', sel.at[0] === words && sel.at[1] === 11);

cursor(words, 5);
cursor({ nodeType: 1, closest: () => null }, 0);
restoreInputCaret(box);
check('back where the cursor was, though the search box had it since', sel.at[0] === words && sel.at[1] === 5);

words.data = 'hey';
restoreInputCaret(box);
check('text shorter now: its end', sel.at[0] === words && sel.at[1] === 3);

var rebuilt = text('new words');
box = input(rebuilt);
restoreInputCaret(box);
check('text rebuilt or another input: after the text', sel.at[0] === rebuilt && sel.at[1] === 9);

restoreInputCaret(input());
check('an empty input gets the cursor too', sel.at[1] === 'end');
