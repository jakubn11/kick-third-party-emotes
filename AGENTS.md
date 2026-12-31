# Kick Third-Party Emotes — Agent Context

Browser userscript that adds BetterTTV, 7TV, and FrankerFaceZ emotes to Kick.com chat.

This file holds the rules. The reasons behind them, the verification history and the full maps are in [docs/implementation-notes.md](docs/implementation-notes.md), and the full manual test steps are in [docs/manual-testing.md](docs/manual-testing.md). **Before changing a mechanism, read its section in the notes.**

## Project Overview

**Type:** Single-file JavaScript userscript  
**Primary file:** `kick-third-party-emotes.user.js`  
**Install docs:** `INSTALL.md`  
**Target:** Any userscript manager (Tampermonkey, Violentmonkey, Greasemonkey, ScriptCat, or other) on any browser; developed and tested on Safari + Userscripts  
**Git:** `git@github.com:jakubn11/kick-third-party-emotes.git` (default branch: `main`).

## Commands

There is no package manager, build step, or linter. Tests run on macOS's built-in JavaScript engine, with no Node or dependencies:

- Tests: `test/run.sh` — the one entry point: runs the syntax check below, then every `test/*.test.js`, then `test/family-style.js` (shared by all five kick-* repos; only its config block differs) checks that every colour in the script is a family colour at an alpha DESIGN.md documents, or a listed exception with its reason, and that the shared family code matches the copy in every sibling repo checked out next to this one, that `DESIGN.md` matches every sibling repo's copy and names every family colour. It exits non-zero on any failure, including a test file that throws partway (jsc's exit code is checked, not just the FAIL/PASS lines).
- There is no CI — don't add GitHub workflows. `test/run.sh` is the gate, run locally before every commit.

- Syntax check: `node --check kick-third-party-emotes.user.js`. Without Node installed, macOS ships a JavaScript engine that can parse-check without executing (the file is an IIFE, so it must not be *run* to be checked):
  `/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc -e 'try { new Function(readFile("kick-third-party-emotes.user.js")); print("syntax OK"); } catch (e) { print("SYNTAX ERROR: " + e); }'`
- No build step — the `.user.js` is shipped as-is.

### Tests

What each test file covers and how the bundle is built — in [docs/implementation-notes.md](docs/implementation-notes.md) (*Tests*).

## Userscript Metadata

The userscript header controls permissions and host access. Keep it valid across all common userscript managers (Tampermonkey, Violentmonkey, Greasemonkey, ScriptCat, or other):

- `@match` should remain scoped to `https://kick.com/*` unless the target changes.
- Add any new remote domains to `@connect`. It lists only hosts requested through the GM request function (the three provider APIs). The image CDNs are `<img>` loads: they belong in `ALLOWED_CDN_HOSTS`, not `@connect`.
- Keep `@grant GM_xmlhttpRequest` and `@grant GM.xmlHttpRequest` (Greasemonkey 4's only name for it) if fetching third-party APIs cross-origin. `gmRequest()` picks whichever exists; call it through `fetchJSON`, never directly.
- `@grant GM_registerMenuCommand` only adds **Emote settings** (`uiText().menuSettings`, in Kick's language at page load since 2.20.0) to the manager's menu. Keep the call behind its `typeof` check: Safari's Userscripts and Greasemonkey 4 don't define it, and the row in Kick's chat settings menu is the entry point there.
- `@updateURL` / `@downloadURL` point at the latest GitHub release's attached script, `https://github.com/jakubn11/kick-third-party-emotes/releases/latest/download/kick-third-party-emotes.user.js`. Pushing to `main` reaches no one; publishing a release ships it. **Every release must attach the script as exactly `kick-third-party-emotes.user.js`** — a release without it breaks auto-update until the next one. If the repo moves, update both URLs.
- `@version` and `VERSION` change only in the `Release x.y.z` commit `./bump-version.sh` makes — see **Before Every Commit**.

Do not add `Co-Authored-By:` trailers to git commits.

## Implementation Map

The function-by-function map — in [docs/implementation-notes.md](docs/implementation-notes.md) (*Implementation Map — moved from AGENTS.md*).

### Invariants: do not undo

- **Two storage namespaces.** `CACHE_PREFIX` is provider data; `Cache.set` writes `ts` first (`cacheValueTs` reads it unparsed). The `kte_v2_*` user-state keys are in `PRESERVED_KEYS`, skipped by the sweep and never derived from `CACHE_PREFIX`.
- **Every tab writes the user-state keys.** Every write goes read → change → write (`usageBump()`, `usageClear()`, `favToggle()`, `settingsUpdate()`, the only way to change a setting). Never save an in-memory copy on a timer. A read that throws keeps the in-memory copy. Chat re-renders on sync only when `settingsRenderKey()` changed.
- `settingsFromRecord()` reads field by field against `settingsDefaults()`.
- **Self-check** (`createKickHealth()`, the same in every kick-* script): a check answers `false` only with evidence that the part should be there, never for a missing element alone (offline, signed out, closed menu, slow load), and has to do so for `KICK_CHECK_GRACE_MS`. Can't tell is `null`. Nothing is stored or sent. A new thing taken from Kick's page gets a backup way to find it and, where there is evidence to go by, a check.
- `kickChannel()` tries both generations of Kick's endpoint, and rejects (never `null`) when both answer 404 while the channel's chat is on the page: `null` is cached as empty sets.
- Read the picker panel only through `pickerPanel()` / `pickerPanelOf()`, and chat messages through `messageSelector()`: each has a backup for renamed markup. The menu's by-shape lookup runs only after a click on the chat gear.
- **Hidden providers are still fetched**; `rebuildEmoteMap()` filters by `providerEnabled()` and the globals switch. Don't skip the fetch (re-enabling would need `init()`, which tears down the picker).
- **Turning a provider off un-renders** via `unrenderEmoteWraps()`, which rebuilds tokens from each image's `alt`. Keep `alt` = the emote code on `.kte-img` and `.kte-zw`.
- `size` is the `--kte-emote-size` CSS variable, not a re-render. `autocomplete: false` leaves the listeners attached and returns early. `preview: false` drops only the image.
- Context-menu item actions stay inside the menu's guard, not their own `click` listeners.
- **Kick keeps the pages you came from in the document, hidden**, chat input and all, so "still connected" is not "still in use". `attemptAcAttach()` (run by the chat observer) attaches to every input `acInputs()` finds and measures nothing; `acFindInput()` prefers the visible one.
- **Picker images**: `PICKER_MAX_LOADED` never takes out an emote in view, and what it does take out is queued again once in view (`pickerEvictFarOrCapped()`): the observer won't report it.
- **Picker tab**: `pickerBuildTab()` clones a native tab button (one with an `svg`) and swaps the icon via `pickerBuildTabIcon()`. A `data-active` the script clears on Kick's tab is remembered and put back (`pickerClearNativeActive()` / `pickerRestoreNativeActive()`). Don't hand-write it. Size lives in `flex-basis` with `width: auto`, and the floor stays above the 28px icon. Don't copy size attributes onto the icon or give it a backplate. Don't hide the strip's scrollbar.

## External APIs

- Kick `/api/v2/channels/<slug>`, same-origin with the page's `fetch` (no `@connect`). Kick `/emotes/<slug>` likewise, once per channel, only for the autocomplete's *→ Kick* mark (`kickEmoteNames`); a failure leaves nothing marked.
- BTTV `https://api.betterttv.net/3`, 7TV `https://7tv.io/v3`, FFZ `https://api.frankerfacez.com/v1`. Endpoints, quirks and the channel-lookup steps are in the notes (*External APIs*).

Rules:
- The slug is not an identity: resolve through the Kick lookup (slug dashes can be username underscores). 7TV is Kick first, then Twitch. BTTV and FFZ are Twitch only. A 7TV outage is swallowed in `linkedTwitchId` so BTTV and FFZ degrade to the by-name lookup. That lookup is then `degraded`, a guess: pass its result through `channelEntries()`, which rejects an empty one and marks any other so `cachedLoad` returns it without caching it or replacing a cached set.
- BTTV's user endpoint takes a numeric id, never a name. `BTTV_ZERO_WIDTH` is a hardcoded list. 7TV zero-width is bit `1` on the **set entry**, not `flags & 256`. 7TV stills come from `static_name`. FFZ animated URLs are a second map. FFZ `modifier: true` entries are not emotes.
- One provider failing never stops the others. A loader returns `[]` only for a 404 (`fetchJSONOrNull` / `fetchKickJSONOrNull`). A rejected loader is retried after `PROVIDER_RETRY_DELAYS` (5, 15, 45 s), keeps any stale cache and caches nothing. A page of the same channel keeps the emotes instead of re-running `init()` (2.21.6), so `handleNavigation` calls `rerunIncompleteLoaders()` (2.21.7): it runs again the loaders that gave up, returned a guessed set, or kept a stale one after a failed refresh (`cachedLoad`'s `onIncomplete`). `fetchJSON` wraps the GM request's `onerror` / `onabort` in a real `Error`.
- Small global sets are normal. 7TV returns sporadic 502s.

## DOM And Routing Notes

Kick is an SPA and renames classes. Selectors: `MSG_SELECTORS`, `SKIP_TEXT_SELECTORS` (chrome text, not message content), `INPUT_SELECTORS`, `NON_CHANNEL_SLUGS`. When fixing breakage, **add fallback selectors, don't replace working ones**. How to check them on a live channel without an account, and the measured observer cost (not worth scoping), are in the notes.

- **Chat settings menu** (signed-in only): since Kick's December 2026 redesign a `[role="dialog"]` in `#chatroom-footer` with `<button>` rows; before it, `#chat-settings-panel` with `li` rows (kept first in `CHAT_SETTINGS_PANEL_SELECTORS`). Only a dialog holding a `ChevronRight` row counts, since the footer has other dialogs and the picker; the observer flags them without skipping the node. Find the top level by its `ChevronRight` rows; `init()` also runs the row injection once for a menu already open. The template is always a native row, never one tagged `data-kick-family-row`.
- **Emote picker** `#chat-emotes-picker-panel` exists only where you can post (not logged out, not followers-only you don't follow). Its search box is found through `PICKER_SEARCH_SELECTORS` (`#search-emotes-input` lost its id in the redesign).
- Keep working: existing messages, new messages, autocomplete, and channel navigation without a reload.

## Emote Rendering Notes

- Emote images use `.kte-img`, sized by `--kte-emote-size` (28px by default; the size setting changes it), with zero-width overlays matching at `.kte-zw`. Change both together.
- Zero-width emotes overlay the previous emote via `.kte-zw` — 7TV emotes flagged by the provider, plus the BTTV codes in `BTTV_ZERO_WIDTH`. The whitespace token preceding an absorbed overlay is dropped: the overlay is absolutely positioned, so that space renders as a stray gap (chat is `pre-wrap`) and orphans on un-render, growing by one space per toggle cycle.
- **Motion.** Every place that shows an emote image takes it from `emoteDisplayUrl(emote)`, not `emote.url`, and the hover preview from `emoteHoverUrl(emote)`. Both follow `motionMode()`: the `motion` setting, forced to `'never'` under `prefers-reduced-motion: reduce`. Anything but `'always'` shows the `staticUrl` still frame at rest (7TV and FFZ animated emotes have one; BTTV has none, so its animated emotes keep moving); `'hover'` records the animated URL on chat images (`setEmoteHoverSrc()`, the same `data-kte-src` / `data-kte-anim-src` pair the picker uses) and `emoteWrapAnimate()` swaps it in on `mouseenter`, overlays included. `'never'` also drops the picker's animate-on-hover. The `reducedMotionQuery` `change` listener calls `rerenderEmotes()` and `pickerRefreshIfBuilt()`, so the switch is live. `emote.url` is still what *Copy image URL* and the provider-page link use — they describe the emote, not what is on screen.
- Every emote `img` keeps its code in `alt`, on `.kte-zw` overlays as much as on `.kte-img`. That is not just for copy/paste — `unrenderEmoteWraps()` reconstructs the original message tokens from the alts when a provider is switched off.
- `makeEmoteWrap` returns a plain text node when `safeUrl()` rejects the emote's URL. Only elements may anchor a zero-width overlay — a text node has no `dataset` and throws on `appendChild`, which would abort rendering for the whole message. Keep the element check on the zero-width anchor.
- Text nodes are split on whitespace; exact token matches are replaced. Text under a `SKIP_TEXT_SELECTORS` ancestor (links, the username button) is left alone — see DOM And Routing Notes.
- Processed message elements receive `data-kte-version="<emoteVersion>"` to avoid duplicate rendering; bumping `emoteVersion` (provider refresh, channel change, provider toggled in settings) makes them eligible for reprocessing.

Be careful when changing text processing: chat messages can contain links, existing elements, and text nodes inserted incrementally by the Kick frontend.

## Autocomplete Notes

Autocomplete is intentionally lightweight and local:

- It searches loaded emote names with prefix matching first, padding remaining slots with substring matches. Within each group, favourites rank first, then local usage counts (most-used first), with shortest-name-then-alphabetical as the stable tiebreak.
- It displays up to 8 results.
- It supports contenteditable inputs and textarea/input fallbacks.
- It uses `document.execCommand('insertText')` for contenteditable insertion to preserve frontend reactivity.
- A code in `kickEmoteNames` is dimmed and marked *→ Kick*: Kick's editor swaps a typed Kick emote name for Kick's emote. It is listed after every other match, so Tab never completes it first. The strip opens above any of Kick's in `AC_ABOVE_INPUT_SELECTORS` (`acAnchorTop()`).
- Tab completes the top match; Enter completes only an explicitly focused row and otherwise closes the popup and lets Kick send. Closing on Enter is not cosmetic: Kick clears the Lexical editor programmatically, which fires no `input` event, so nothing else would take the popup down.

If modifying autocomplete, test both insertion and keyboard handling in the actual Kick chat input.

## Security

### Rules — always follow these

- **Never use `innerHTML`, `outerHTML`, or `insertAdjacentHTML`** with any data that comes from a provider API, the DOM, or user input. Use `textContent` for text and `createElement` + `appendChild` for structure.
- **Always pass emote image URLs through `safeUrl()`** before assigning to `img.src`. `safeUrl` validates both the protocol (`https:`) and the hostname against `ALLOWED_CDN_HOSTS`. Never bypass it.
- **Never add a new CDN domain to `ALLOWED_CDN_HOSTS` without a clear reason.** Each entry is a trusted image source. Adding one carelessly expands the attack surface.
- **Never use native `title` attributes** on script-injected elements. Use `data-kte-tip` + `showTooltip`/`hideTooltip` instead (see UI Design System).
- **Never use `eval`, `new Function(string)`, `setTimeout(string)`, or `setInterval(string)`.**
- **Never trust provider API responses without validation.** Use optional chaining (`?.`) and nullish defaults. Validate shapes before use — see `isValidCacheEntry` as a reference.
- **Never store sensitive data in `localStorage`.** The cache stores emote codes, URLs, and source names; the usage record stores emote codes with insert counts and timestamps; the favourites record stores emote codes. Nothing sensitive, and nothing leaves the machine.
- **Never read back `localStorage` data without validation.** Always run it through the cache schema check (`isValidCacheEntry`) before putting it into `emoteMap`.

### Checks — run mentally before every commit

The pre-commit security checks (each restates a rule above) — in [docs/implementation-notes.md](docs/implementation-notes.md) (*Checks — run mentally before every commit*).

### Existing security measures (do not remove or weaken)

- `safeUrl()` — CDN allowlist + `https:` protocol check on all emote image URLs
- `isValidCacheEntry()` — schema validation on every `localStorage` cache read
- `ALLOWED_CDN_HOSTS` — explicit set of trusted image hostnames
- `try/catch` on all `localStorage` reads — handles quota errors and malformed JSON silently
- All DOM text written via `textContent` — no HTML injection possible
- Channel slug percent-encoded (`encodeURIComponent`) when interpolated into the Kick API path, and the Kick username likewise in the FFZ by-name path — a crafted kick.com URL can't steer a request to a different path. Kick user IDs and Twitch IDs are checked against `isNumericId` before they go into any provider URL.

## UI Design System

The family spec is [DESIGN.md](DESIGN.md), identical in every kick-* repo and checked by `test/family-style.js`. Where it and this file disagree, DESIGN.md wins. Full component notes and reference implementations are in the notes (*UI Design System*).

- Every value is a literal in `_style.textContent`. The script defines **no CSS variables** for colours; don't add `var(--kte-…)`.
- **The emotes' UI is in the family's style** (since the user picked the redesigned original look, 2026-12-28): `#kte-ac`, `#kte-tip` and `#kte-menu` are cards like the menus. The chat-settings row is a clone of Kick's row; only its icon (`EMOTE_ICON`, green) is ours.
- Providers are words in grey (`sourceName()`), except in the picker tab (a dot before the name) and the settings (`PROVIDER_COLOURS`, the outline of a provider that is on), where each has its own colour: 7TV `#4da6ff`, BetterTTV `#ff6b6b`, FFZ `#c084fc` (the user's wish; listed in `test/family-style.js`). The favourite star is green.
- `#kte-ac` is one strip (`.kte-ac-strip`) with a line for the highlighted emote (`acShowName()`). Left / Right move only once an emote is highlighted, so they keep moving the text cursor before that.
- `#kte-menu` heads its actions with the emote, its name and provider. Its rows have a `20px` green icon and `11px` corners.
- **The picker tab** has the layout of Kick's tabs and the style of our menus (the user turned down another layout): sections Favourites, Recently used, then one per provider in `PROVIDERS` order with its channel and global emotes together (`pickerBuildContent()`), each a box with its name, its count and the emotes (`pickerBuildSection()`). It has no settings of its own. The strip's track is drawn only in Kick's old design.
- The preview goes only through `showTooltip()` / `hideTooltip()`, never a native `title`. It tracks its anchor via `tipAnchor` plus a capture-phase `scroll` listener.
- **Settings** are the family menu (`createFamilyMenu()`, `settingsMenu`), a window in the middle of the stream (`over`, `familyStream()`), with `back` to Kick's chat settings (`chatGear()`). One page (`settingsPage`): Providers · Emote size · Animated emotes · Global emotes, the two switches, then Recently used, which has its own page. *Clear recently used* is there only with something to clear.
- The code between `── Family: …` and `── End of family` is identical in all five scripts: change it everywhere at once. `test/family-style.js` compares the copies.
- Never hand words to `append()` / `replaceChildren()` and the like: use `familyNode()`, `familyAppend()` or a text node. Another script or extension may have wrapped them, and one in Safari throws on a string, which left every menu empty.
- `EMOTE_ICON` is `icon.svg`'s face as a line; `pickerBuildTabIcon()` draws it filled. Change them together.

## Code Style

The kick-* scripts share these conventions. Follow them in new and edited code; don't reformat whole files just to comply — existing code converges as it's touched.

- 2-space indent, no tabs, no trailing whitespace; semicolons; single-quoted strings, template literals when interpolating.
- `const` by default, `let` only when the binding is reassigned, never `var`; `===` / `!==` only.
- Named functions are `function` declarations (`function applyQuality() {…}`); arrow functions are for callbacks and short inline helpers.
- Injected CSS is one readable template literal, one declaration per line.
- Section dividers: `// ── Name ───…` — two box-drawing dashes, a space, the name, then a run of dashes.
- Log through the script's `log()` / `warn()` helpers, which carry the `[Name]` prefix.
- Comments say why, not what. History belongs in `CHANGELOG.md`, not in comments.

## Manual Testing

Run `test/run.sh` first. Live checks need a **live** Kick channel (offline ones have no chat). The full steps are in [docs/manual-testing.md](docs/manual-testing.md):

- **1–6** install, console lines, global and channel emotes, autocomplete, channel navigation
- **7–14** context menu, Recently used, favourites, tooltip preview and tracking, providers on and off, Load more / Show less, the picker's sections
- **15–18** popout chat, zero-width overlays, the 7TV+ tab against Kick's tabs, dash/underscore slugs
- **19–21** two copies, Reduce motion, the chat settings row

## Documentation

Update `INSTALL.md` when installation steps, supported providers, troubleshooting guidance, or user-visible behavior changes.

`DESIGN.md` is the kick-* family design spec, shared word for word by all five repos: change it in every repo at once (the command is at its top), never in one.

`GREASYFORK.md` is the Greasy Fork page description, written for people reading the listing: what the script does now, a **Latest changes** section for the newest version, and no installation steps. Keep its features, numbers, permissions and storage keys in step with the code, as for `README.md`.

Keep docs browser-agnostic. When mentioning installation steps, cover the general flow and call out manager-specific differences (Tampermonkey, Violentmonkey, Greasemonkey, ScriptCat, or other) where they matter.

## Before Every Commit

1. `test/run.sh` passes (it must end with `all tests passed`); add or update tests for any logic you change.
2. Add a `CHANGELOG.md` entry under `## [Unreleased]`.
3. Leave `@version` and the `VERSION` constant (what the boot line and the duplicate warning report) alone: they change only in the `Release x.y.z` commit that `./bump-version.sh x.y.z` makes. It moves `[Unreleased]` under `## [x.y.z] - <date>`, sets both, runs `test/run.sh`, commits and creates the annotated tag `vx.y.z`; it pushes nothing. Pick the number by what has landed since the last release: **minor** for a new user-facing feature, **patch** for a bug fix, style tweak, refactor or internal change, **major** for a breaking change or full rewrite.
4. Update `README.md` if the change is user-facing (features, behaviour, shortcuts, providers, troubleshooting steps); not for internal refactors or fixes users won't see.
5. Say "this looks like a good point to publish a GitHub Release" after a commit with a security fix, a user-facing feature, or a fix to core functionality (emotes not loading, autocomplete broken, picker missing). Not for docs, internal refactors, formatting or unnoticeable style tweaks. How to publish (tag, attached file, `release-notes`, `GREASYFORK.md`, Greasy Fork) is in the notes (*Before Every Commit — moved from AGENTS.md*).

**Commit when a task is finished** and the checks above pass — one commit per finished task, in this repo's commit-message style. **Push only when the user asks.**
