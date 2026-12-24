// Family style checks, shared by every kick-* script. Run from the repo root
// with macOS's JavaScriptCore shell (test/run.sh does):
//
//   jsc test/family-style.js
//
// 1. Palette: every colour in the script is one of the family's (FAMILY
//    below), or listed in EXCEPTIONS with the reason it may differ. This is
//    what would have caught Kick's neon green on kick-chat-utils' Clear all.
// 2. Shared code: every "── Family: …" section of the script must match the
//    copy in each sibling repo's script that has it.
// 3. DESIGN.md: the family design spec is in this repo, word for word the
//    same as in every sibling repo checked out next to it, and its palette
//    names every colour in FAMILY.
// 4. Alphas: every rgba() of a family colour uses an alpha DESIGN.md
//    documents for that colour, or its exact rgba string is in EXCEPTIONS.
// 5. Shape and type: every corner radius is one DESIGN.md lists, no text is
//    smaller than 12px, the system font never comes without Inter in front,
//    and the focus ring is the green one. EXCEPTIONS takes 'radius 4px'
//    and 'font 9px'.
// 6. Building: familyNode() gives append() and appendChild() nodes only.
//
// Only the config block differs between repos.

// ── Config for this repo ────────────────────────────────────────────────────
var SCRIPT = 'kick-third-party-emotes.user.js';
var EXCEPTIONS = {
  'font 9px':   "the favourite star over an emote cell",
  '#475054':    "inside a Kick class name copied for the picker tab's underline",
  '#4da6ff':    "7TV's category in the picker",
  '#ff6b6b':    "BetterTTV's category in the picker",
  '#c084fc':    "FFZ's category in the picker",
  'rgb(77,166,255)':  "the tint of 7TV's track in the picker",
  'rgb(255,107,107)': "the tint of BetterTTV's track in the picker",
  'rgb(192,132,252)': "the tint of FFZ's track in the picker",
};

// ── Shared code: keep everything below identical in every kick-* repo ──────
var FAMILY = [
  '#121417',          // surface: menus, notices, the control bar's group
  '#181b1f',          // Kick's surface: what shows emotes
  '#23272b',          // Kick's raised grey: a highlighted emote, the own-ban notice
  '#101013',          // icon.svg's square and the cut-outs in its mark
  '#ffffff',          // text
  '#a9adb5',          // quiet text
  '#22c55e',          // the accent: what is on, focused or ours
  '#4ade80',          // the accent as text, on its own tint: what is chosen
  '#fca5a5',          // red text: bans, destructive actions
  '#fb923c',          // amber: timeouts, the Kick-changed warning
  'rgb(255,255,255)', // white alphas: the hover wash, lines, tracks
  'rgb(0,0,0)',       // text shadows, gradients over the video
  'rgb(34,197,94)',   // the tint behind what is chosen
  'rgb(18,20,23)',    // the surface over the video, let through a little
  'rgb(9,11,15)',     // Kick's dialog shadow, the dimming of a watched VOD
  'rgb(248,113,113)', // an armed destructive row
  'rgb(251,146,60)',  // the warning's tint
];
var REPOS = ['kick-chat-utils', 'kick-fullscreen-chat', 'kick-quality-saver', 'kick-third-party-emotes', 'kick-vod-resume'];
var SELF = SCRIPT.replace(/\.user\.js$/, '');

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

// 2. The code every script pastes in ("── Family: …" up to the next section or
// "── End of family") must stay equal. A sibling that isn't checked out next to
// this repo is skipped, not failed.
function familySections(text) {
  var found = {};
  var end = text.indexOf('  // ── End of family');
  if (end < 0) return found;
  var parts = text.slice(0, end).split('  // ── Family: ').slice(1);
  parts.forEach(function (part) { found[part.slice(0, part.indexOf(' ─'))] = part; });
  return found;
}
var own = familySections(source);
if (!Object.keys(own).length) fail('no family sections between "── Family: …" and "── End of family"');
REPOS.forEach(function (repo) {
  if (repo === SELF) return;
  var path = '../' + repo + '/' + repo + '.user.js';
  var text;
  try { text = readFile(path); } catch (e) { print('skip ' + path + ' is not checked out next to this repo'); return; }
  var theirs = familySections(text);
  var bad = Object.keys(own).filter(function (name) { return theirs[name] !== undefined && theirs[name] !== own[name]; });
  if (bad.length) fail('shared code differs from ' + path + ' (change it in every script): ' + bad.join(', '));
  else ok('shared code matches ' + path);
});

// 3. DESIGN.md, the same file in every kick-* repo.
var design = null;
try { design = readFile('DESIGN.md'); } catch (e) { fail('no DESIGN.md here: copy it from a sibling kick-* repo'); }
if (design !== null) {
  REPOS.forEach(function (repo) {
    if (repo === SELF) return;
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
var RADII = [6, 8, 10, 12, 14, 18, 20, 999];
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

// 6. Elements are built without handing words to append(): a wrapped append()
// on the page (another script, an extension) may take nodes only.
var builders = ['familyNode', 'familyAppend'].map(function (name) {
  var from = source.indexOf('  function ' + name + '(');
  return from < 0 ? '' : source.slice(from, source.indexOf('\n  }\n', from) + 5);
}).join('');
var fakeNode = function (name) {
  return {
    nodeName: name,
    kids: [],
    appendChild: function (el) { el.nodeName.toLowerCase(); this.kids.push(el); return el; },
    append: function (el) { el.nodeName.toLowerCase(); Array.prototype.push.apply(this.kids, arguments); },
  };
};
var fakeDocument = {
  createElement: fakeNode,
  createTextNode: function (text) { return { nodeName: '#text', text: text }; },
};
try {
  var made = new Function('document', builders + 'return familyNode;')(fakeDocument);
  var built = made('div', 'x', 'words', null, made('span', ''), '', 0);
  var got = built.kids.map(function (k) { return k.text === undefined ? k.nodeName : k.text; }).join('|');
  if (got === 'words|span|0') ok('elements are built without handing words to append()');
  else fail('familyNode() built the wrong children: ' + got);
} catch (e) { fail('familyNode() breaks when append() takes nodes only: ' + e.message); }

if (failures) throw new Error(failures + ' family style check(s) failed');
print('all family style checks passed');
