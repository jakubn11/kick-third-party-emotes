// The 7TV+ tab against Kick's own: which native tab gets its highlight back,
// the tooltip of a button a rebuild removes, and the button's aria-label.

load(['pickerNativeTabs', 'pickerClearNativeActive', 'pickerRestoreNativeActive', 'pickerSetActive',
  'pickerRefreshContent', 'pickerBuildButton']);

function button(id, active) {
  var attrs = { 'data-active': active };
  return {
    id,
    dataset: {},
    attrs,
    getAttribute: name => attrs[name] ?? null,
    setAttribute: (name, value) => { attrs[name] = String(value); },
  };
}
var isLit = b => b.getAttribute('data-active') === 'true';

// ─── data-active on Kick's tabs ───────────────────────────────────────────
// Kick (React) writes data-active only when its own active tab changes, so a
// click on the tab it already thinks active writes nothing.
var emotes, emojis, ours, panel;
function freshPanel() {
  emotes = button('', 'true');
  emojis = button('', 'false');
  ours = button('kte-picker-tab', 'false');
  panel = {
    querySelector: selector => (selector === '#kte-picker-tab' ? ours : null),
    querySelectorAll: selector => {
      if (selector !== 'button[data-active]') throw new Error('unexpected selector ' + selector);
      return [emotes, emojis, ours];
    },
  };
}
var pickerApplyActiveState = () => {};

freshPanel();
pickerSetActive(panel, true);
check('selecting 7TV+ takes the highlight off Kick\'s tab', isLit(ours) && !isLit(emotes) && !isLit(emojis));
pickerSetActive(panel, false); // back to the same tab: Kick wrote nothing
check('back on the same Kick tab: its highlight returns', isLit(emotes) && !isLit(emojis) && !isLit(ours));
check('and nothing is left marked', !('kteNativeActive' in emotes.dataset));

freshPanel();
pickerSetActive(panel, true);
emojis.setAttribute('data-active', 'true'); // Kick switched to another tab itself
pickerSetActive(panel, false);
check('on to a different Kick tab: only that one is lit', isLit(emojis) && !isLit(emotes) && !isLit(ours));
pickerSetActive(panel, true);
pickerSetActive(panel, false);
check('then 7TV+ and back: the newer tab returns, not the first', isLit(emojis) && !isLit(emotes));

freshPanel();
pickerSetActive(panel, true);
pickerSetActive(panel, true); // a second click on 7TV+ finds nothing lit
pickerSetActive(panel, false);
check('clicking 7TV+ twice still remembers Kick\'s tab', isLit(emotes) && !isLit(ours));

freshPanel();
pickerSetActive(panel, true);
pickerRestoreNativeActive(panel); // resetPicker, before it removes the tab
check('removing the tab on navigation gives the highlight back', isLit(emotes));

freshPanel();
emotes.setAttribute('data-active', 'false');
pickerSetActive(panel, true);
pickerSetActive(panel, false);
check('no Kick tab was lit: none is lit afterwards', !isLit(emotes) && !isLit(emojis));

// ─── A rebuild under the pointer ──────────────────────────────────────────
var hides = 0, hovered = { name: 'hovered button' };
var hideTooltip = () => hides++;
var tipAnchor = hovered, channelSlug = 'chan', emoteVersion = 3;
var oldContent, replaced;
function rebuildPanel(holdsAnchor) {
  replaced = null;
  oldContent = {
    dataset: { kteChannel: 'chan', kteView: 'channel ' },
    querySelector: () => null,
    contains: node => holdsAnchor && node === hovered,
    replaceWith: next => { replaced = next; },
  };
  return { querySelector: selector => (selector === '#kte-picker-content' ? oldContent : null) };
}
var pickerFindParts = () => ({ searchInput: { value: '' }, mainGrid: {}, scrollViewport: {} });
var pickerBuildContent = () => ({ dataset: {} });
var pickerScroller = () => ({ scrollTop: 0 });
var pickerFit = () => {};
var pickerForgetView = () => {};
var pickerShownCounts = () => new Map();
var hidesAtStale = null;
var pickerMarkContentStale = () => { hidesAtStale = hides; };
var pickerAttachImageLoader = () => {};

pickerRefreshContent(rebuildPanel(true));
check('the hovered button\'s tooltip is hidden before the rebuild removes it', hides === 1 && hidesAtStale === 1 && replaced);
hides = 0;
pickerRefreshContent(rebuildPanel(false));
check('a tooltip anchored elsewhere (a chat emote) is left alone', hides === 0 && replaced);
tipAnchor = null;
pickerRefreshContent(rebuildPanel(true));
check('no open tooltip: nothing to hide', hides === 0);

// ─── aria-label ───────────────────────────────────────────────────────────
function el() {
  var attrs = {};
  return {
    dataset: {},
    attrs,
    setAttribute: (name, value) => { attrs[name] = String(value); },
    addEventListener: () => {},
    appendChild: () => {},
  };
}
document = { createElement: el };
var uiText = () => ({ insert: 'Insert {code}' });
var setEmoteTooltip = () => {}, emoteHoverUrl = e => e.url, favHas = () => false;
var safeUrl = url => url, motionMode = () => 'always';
var label = code => pickerBuildButton(code, { url: 'https://cdn.7tv.app/x', source: '7TV' }).attrs['aria-label'];
check('an ordinary code', label('KEKW') === 'Insert KEKW');
check('`$&` in a code is not expanded', label('a$&b') === 'Insert a$&b');
check('nor `$\'`, `$`` or `$$`', label('$\'') === 'Insert $\'' && label('$`') === 'Insert $`' && label('$$') === 'Insert $$');
