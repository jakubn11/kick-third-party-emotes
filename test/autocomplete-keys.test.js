// Autocomplete keys run in window capture, ahead of Kick's editor. A key the
// popup takes must be stopped there, or Lexical's own Enter handler (on the
// editor, registered first) sends the half-typed message before the pick goes
// in. Keys from elsewhere, and Enter with nothing highlighted, pass through.

load(['acOnKeydown']);

var editor = { contains: n => n === editor || n === inner };
var inner = {};
var acDropdown, acInput, acMatches, acFocusIdx, committed, hidden;
function reset(focus) {
  acDropdown = {}; acInput = editor; acMatches = [{ code: 'KEK' }, { code: 'KEKW' }];
  acFocusIdx = focus; committed = null; hidden = 0;
}
function acCommit(code) { committed = code; }
function acHide() { hidden++; }
function acSetFocus(i) { acFocusIdx = i; }
function key(k, target, extra) {
  var e = Object.assign({ key: k, target: target ?? inner, prevented: false, stopped: false }, extra);
  e.preventDefault = () => { e.prevented = true; };
  e.stopPropagation = () => { e.stopped = true; };
  acOnKeydown(e);
  return e;
}

reset(1);
var e = key('Enter');
check('Enter on a highlighted row inserts it', committed === 'KEKW');
check('and is kept from Kick (stopped and prevented)', e.stopped && e.prevented);

reset(-1);
e = key('Enter');
check('Enter with nothing highlighted closes the popup', hidden === 1 && committed === null);
check('and goes on to Kick, so the message sends', !e.stopped && !e.prevented);

reset(-1);
e = key('Tab');
check('Tab completes the top match and is stopped', committed === 'KEK' && e.stopped && e.prevented);

reset(-1);
e = key('ArrowDown');
check('ArrowDown moves the highlight and is stopped', acFocusIdx === 0 && e.stopped);
e = key('ArrowUp');
check('ArrowUp is stopped too', acFocusIdx === 0 && e.stopped);

reset(-1);
e = key('ArrowRight');
check('with nothing highlighted, left and right move the text cursor', acFocusIdx === -1 && !e.stopped);
reset(0);
e = key('ArrowRight');
check('with an emote highlighted, right goes to the next one', acFocusIdx === 1 && e.stopped && e.prevented);
e = key('ArrowLeft');
check('…and left goes back', acFocusIdx === 0 && e.stopped);
e = key('ArrowLeft', null, { metaKey: true });
check('…but not with a modifier held', !e.stopped);

reset(-1);
e = key('Escape');
check('Escape closes the popup and is stopped', hidden === 1 && e.stopped);

reset(1);
e = key('Enter', {});
check('a key from outside the chat input is left alone', committed === null && !e.stopped && !e.prevented);

reset(1);
acDropdown = null;
e = key('Enter');
check('with the popup closed every key passes', committed === null && !e.stopped && !e.prevented);

reset(-1);
e = key('a');
check('other keys pass', !e.stopped && !e.prevented);

// An input method (Japanese, Korean, Chinese) uses the arrows, Enter and Tab
// for its own candidate list while composing; the popup leaves them alone.
reset(1);
e = key('Enter', null, { isComposing: true });
check('Enter while composing goes to the IME', committed === null && !e.stopped && !e.prevented);
reset(1);
e = key('ArrowDown', null, { keyCode: 229 });
check('Safari\'s composing keydown (229) goes to the IME', acFocusIdx === 1 && !e.stopped && !e.prevented);

// acOnInput: no suggestions for unfinished composition text.
var rendered = 0, searched = [];
var settingsLoad = () => ({ autocomplete: true });
var acWordBeforeCursor = () => 'nihon';
var acSearch = w => { searched.push(w); return [{ code: 'NiHon' }]; };
var acRender = () => { rendered++; };
load(['acOnInput']);
reset(-1);
acOnInput({ isComposing: true, currentTarget: editor });
check('while composing: popup closed, nothing searched', hidden === 1 && searched.length === 0 && rendered === 0);
acOnInput({ isComposing: false, currentTarget: editor });
check('the committed text is searched again', searched.length === 1 && rendered === 1);
