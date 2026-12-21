// Family style checks, shared by every kick-* script. Run from the repo root
// with macOS's JavaScriptCore shell (test/run.sh does):
//
//   jsc test/family-style.js
//
// 1. Palette: every colour in the script is one of the family's (FAMILY
//    below), or listed in EXCEPTIONS with the reason it may differ. This is
//    what would have caught Kick's neon green on kick-chat-utils' Clear all.
// 2. Shared CSS: the "Family rows" block that kick-chat-utils and
//    kick-third-party-emotes both ship must match the sibling's copy.
// 3. DESIGN.md: the family design spec is in this repo, word for word the
//    same as in every sibling repo checked out next to it, and its palette
//    names every colour in FAMILY.
// 4. Alphas: every rgba() of a family colour uses an alpha DESIGN.md
//    documents for that colour, or its exact rgba string is in EXCEPTIONS.
// 5. Shape and type: every corner radius is one DESIGN.md lists, no text is
//    smaller than 12px, the system font never comes without Inter in front,
//    and the focus ring is the solid green one. EXCEPTIONS takes 'radius 4px'
//    and 'font 9px'.
//
// Only the config block differs between repos.

// ── Config for this repo ────────────────────────────────────────────────────
var SCRIPT = 'kick-third-party-emotes.user.js';
var SIBLINGS = ['../kick-chat-utils/kick-chat-utils.user.js'];
var EXCEPTIONS = {
  '#4da6ff':          "7TV's brand blue on its provider chip",
  'rgb(77,166,255)':  "7TV's chip tints",
  '#ff6b6b':          "BTTV's brand red on its provider chip",
  'rgb(255,107,107)': "BTTV's chip tints",
  '#c084fc':          "FFZ's brand purple on its provider chip",
  'rgb(192,132,252)': "FFZ's chip tints",
  '#facc15':          "the gold favourite star",
  '#efeff1':          "text in the 7TV+ tab, matching Kick's own emote picker around it",
  'radius 4px':       "the emote cells in Kick's old picker design",
  'font 9px':         "the favourite star over an emote cell",
  '#475054':          "inside a Kick class name copied for the picker tab's underline",
};

// ── Shared code: keep everything below identical in every kick-* repo ──────
var FAMILY = [
  '#181b1f',          // surface
  '#23272b',          // raised: chips, the lifted choice, an on button
  '#090b0f',          // sunken: a segmented control's track
  '#101013',          // icon.svg's square and the cut-outs in its mark
  '#ffffff',          // text
  '#a9adb5',          // quiet text
  '#22c55e',          // accent green
  '#4ade80',          // green text on a green tint
  '#f87171',          // red: bans
  '#fca5a5',          // red text (danger chips, the banned badge)
  'rgb(252,165,165)', // the same red, quieter: a count on a pressed red chip
  '#fb923c',          // amber: timeouts
  'rgb(255,255,255)', // white alphas: the hover wash, hairlines, tracks
  'rgb(0,0,0)',       // shadows of thumbs and text
  'rgb(9,11,15)',     // surface shadows, modal backdrop
  'rgb(34,197,94)',   // green tints
  'rgb(74,222,128)',
  'rgb(248,113,113)',
  'rgb(239,68,68)',   // red hover tint
  'rgb(251,146,60)',
];
var START = "/* Family rows in Kick's chat settings menu";
var END = '/* End of family rows';

var failures = 0;
function ok(msg) { print('ok   ' + msg); }
function fail(msg) { print('FAIL ' + msg); failures++; }

var source = readFile(SCRIPT);

// 1. Palette.
var seen = {};
var m;
var hex = /#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-zA-Z_-])/g;
while ((m = hex.exec(source))) {
  var h = m[1].toLowerCase();
  if (h.length === 3) h = h.replace(/./g, '$&$&');
  seen['#' + h] = true;
}
var rgb = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/g;
while ((m = rgb.exec(source))) seen['rgb(' + m[1] + ',' + m[2] + ',' + m[3] + ')'] = true;
var used = Object.keys(seen);
var off = used.filter(function (c) { return FAMILY.indexOf(c) < 0 && !EXCEPTIONS[c]; });
if (off.length) fail('colours outside the family palette (use a family one, or list it in EXCEPTIONS with why): ' + off.join(', '));
else ok('every colour is a family colour or a listed exception');
var stale = Object.keys(EXCEPTIONS).filter(function (c) { return !/^(radius|font) /.test(c) && !/^rgba\(/.test(c) && !seen[c]; });
if (stale.length) fail('EXCEPTIONS lists colours the script no longer uses: ' + stale.join(', '));
else ok('every listed exception is still used');

// 2. Blocks of CSS shipped by two scripts must stay equal (comments and
// whitespace aside). A sibling that isn't checked out next to this repo is
// skipped, not failed.
function block(text) {
  var a = text.indexOf(START);
  if (a < 0) return null;
  var b = text.indexOf(END, a);
  if (b < 0) return null;
  return text.slice(a, b).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim();
}
if (SIBLINGS.length) {
  var own = block(source);
  if (!own) fail('no family rows block between "' + START + '" and "' + END + '"');
  SIBLINGS.forEach(function (path) {
    var text;
    try { text = readFile(path); } catch (e) { print('skip ' + path + ' is not checked out next to this repo'); return; }
    var other = block(text);
    if (!other) { fail(path + ' has no family rows block'); return; }
    if (!own) return;
    if (other === own) { ok('family rows block matches ' + path); return; }
    var i = 0;
    while (i < own.length && own[i] === other[i]) i++;
    fail('family rows block differs from ' + path + ' at:\n       here:  ...' + own.slice(Math.max(0, i - 40), i + 60) +
      '\n       there: ...' + other.slice(Math.max(0, i - 40), i + 60));
  });
}

// 3. DESIGN.md, the same file in every kick-* repo.
var REPOS = ['kick-chat-utils', 'kick-fullscreen-chat', 'kick-quality-saver', 'kick-third-party-emotes', 'kick-vod-resume'];
var design = null;
try { design = readFile('DESIGN.md'); } catch (e) { fail('no DESIGN.md here: copy it from a sibling kick-* repo'); }
if (design !== null) {
  var self = SCRIPT.replace(/\.user\.js$/, '');
  REPOS.forEach(function (repo) {
    if (repo === self) return;
    var path = '../' + repo + '/DESIGN.md';
    var other;
    try { other = readFile(path); } catch (e) { print('skip ' + path + ' is not checked out next to this repo'); return; }
    if (other === design) { ok('DESIGN.md matches ' + path); return; }
    var mine = design.split('\n'), theirs = other.split('\n'), n = 0;
    while (n < mine.length && mine[n] === theirs[n]) n++;
    fail('DESIGN.md differs from ' + path + ' at line ' + (n + 1) + ' (edit one copy, then copy it to every repo):' +
      '\n       here:  ' + (mine[n] === undefined ? '(end of file)' : mine[n].slice(0, 100)) +
      '\n       there: ' + (theirs[n] === undefined ? '(end of file)' : theirs[n].slice(0, 100)));
  });
  var flat = design.replace(/\s+/g, '').toLowerCase();
  var missing = FAMILY.filter(function (c) {
    if (c[0] === '#') return flat.indexOf(c) < 0 && flat.indexOf(c.replace(/^#(.)\1(.)\2(.)\3$/, '#$1$2$3')) < 0;
    var parts = c.match(/\d+/g).join(',');
    return flat.indexOf('rgba(' + parts) < 0 && flat.indexOf('rgb(' + parts) < 0;
  });
  if (missing.length) fail('family colours missing from DESIGN.md\'s palette: ' + missing.join(', '));
  else ok('DESIGN.md names every family colour');
}

// 4. Alphas: every rgba(r,g,b,a) of a family colour the script uses has an
// alpha DESIGN.md documents for that colour, in one of its alpha tables (a
// line naming `rgba(r,g,b,…)` followed by a table whose first column holds
// the alphas) or as an rgba(...) literal in its text; or the exact rgba
// string is in EXCEPTIONS with the reason. Colours outside FAMILY are check 1's
// business. ALPHA_MODE 'report' lists the undocumented ones without failing;
// 'enforce' fails on them.
var ALPHA_MODE = 'enforce';
function alphaKey(a) { return String(Number(a)).replace(/^0\./, '.'); }
function rgbaKey(r, g, b, a) { return 'rgba(' + r + ',' + g + ',' + b + ',' + alphaKey(a) + ')'; }
if (design !== null) {
  var documented = {};
  var note = function (rgbStr, a) { (documented[rgbStr] = documented[rgbStr] || {})[alphaKey(a)] = true; };
  var table = null;
  design.split('\n').forEach(function (line) {
    var head = line.match(/`rgba\((\d+),(\d+),(\d+),…\)`/);
    if (line[0] !== '|' && head) { table = 'rgb(' + head[1] + ',' + head[2] + ',' + head[3] + ')'; return; }
    if (line[0] === '|') {
      if (!table) return;
      var cell = line.split('|')[1] || '';
      var am, aRe = /`(0?\.\d+|1)`/g;
      while ((am = aRe.exec(cell))) note(table, am[1]);
      return;
    }
    if (line.trim()) table = null; // prose after the table ends it
  });
  var lit, litRe = /rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(0?\.\d+|0|1)\s*\)/g;
  while ((lit = litRe.exec(design))) note('rgb(' + lit[1] + ',' + lit[2] + ',' + lit[3] + ')', lit[4]);

  var undocumented = {};
  var um, useRe = /rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(0?\.\d+|0|1)\s*\)/g;
  while ((um = useRe.exec(source))) {
    var col = 'rgb(' + um[1] + ',' + um[2] + ',' + um[3] + ')';
    if (FAMILY.indexOf(col) < 0) continue;
    var exact = rgbaKey(um[1], um[2], um[3], um[4]);
    if ((documented[col] || {})[alphaKey(um[4])] || EXCEPTIONS[exact]) continue;
    undocumented[exact] = (undocumented[exact] || 0) + 1;
  }
  var staleAlpha = Object.keys(EXCEPTIONS).filter(function (k) {
    if (!/^rgba\(/.test(k)) return false;
    var p = k.match(/[\d.]+/g);
    var re = new RegExp('rgba\\(\\s*' + p[0] + '\\s*,\\s*' + p[1] + '\\s*,\\s*' + p[2] + '\\s*,\\s*0?' + alphaKey(p[3]).replace('.', '\\.') + '\\s*\\)');
    return !re.test(source);
  });
  if (staleAlpha.length) fail('EXCEPTIONS lists alphas the script no longer uses: ' + staleAlpha.join(', '));
  var list = Object.keys(undocumented).sort();
  if (!list.length) ok('every alpha of a family colour is documented in DESIGN.md or a listed exception');
  else if (ALPHA_MODE === 'enforce') fail('alphas DESIGN.md doesn\'t document (document them, move to a documented step, or list the exact rgba in EXCEPTIONS with why): ' + list.join(', '));
  else {
    print('note alphas DESIGN.md doesn\'t document yet (report mode, not failing):');
    list.forEach(function (k) { print('       ' + k + (undocumented[k] > 1 ? '  ×' + undocumented[k] : '')); });
  }
}

// 5. Shape and type.
var RADII = [6, 8, 9, 12, 14, 16, 18, 999];
var oddShape = {}, usedShape = {};
function shape(key, bad) {
  if (!bad) return;
  usedShape[key] = true;
  if (!EXCEPTIONS[key]) oddShape[key] = true;
}
var css = source.replace(/\/\*[\s\S]*?\*\//g, '');
var sm, radiusRe = /border-?(?:(?:top|bottom)-(?:left|right)-)?radius:\s*'?([\d.]+)px/gi;
while ((sm = radiusRe.exec(css))) shape('radius ' + sm[1] + 'px', RADII.indexOf(Number(sm[1])) < 0);
var fontRe = /(?:font-size|fontSize):\s*'?([\d.]+)px|\bfont:\s*[`'"]?\d{3} ([\d.]+)px/g;
while ((sm = fontRe.exec(css))) shape('font ' + (sm[1] || sm[2]) + 'px', Number(sm[1] || sm[2]) < 12);
var oddKeys = Object.keys(oddShape);
if (oddKeys.length) fail('corners or text sizes DESIGN.md doesn\'t list (use one it does, or list them in EXCEPTIONS with why): ' + oddKeys.join(', '));
else ok('corner radii and text sizes are DESIGN.md\'s or a listed exception');
var staleShape = Object.keys(EXCEPTIONS).filter(function (k) { return /^(radius|font) /.test(k) && !usedShape[k]; });
if (staleShape.length) fail('EXCEPTIONS lists shapes the script no longer uses: ' + staleShape.join(', '));
if (/(?:^|[^,]) *system-ui, -apple-system/.test(css.replace(/"Inter Fallback", system-ui/g, ''))) fail('the system font stack without Inter in front');
else ok('the family font stack is used throughout');
if (/outline:\s*2px solid (?!#22c55e)/.test(css)) fail('a focus ring that isn\'t 2px solid #22c55e');
else ok('every focus ring is the family one');

if (failures) throw new Error(failures + ' family style check(s) failed');
print('all family style checks passed');
