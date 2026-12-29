# Kick Third-Party Emotes — Implementation Notes

The long form of [AGENTS.md](../AGENTS.md): why each piece is the way it is, what was verified and when, and the bugs each rule prevents. AGENTS.md keeps the short rules and points here. Read the section for the code you are changing before changing it. Section names in bold, like **Commands**, refer to AGENTS.md.

When something new is learned (a verification, a root cause, an upstream change), record it here and in `CHANGELOG.md`. Add to AGENTS.md only if it creates a new rule.

## The new look (new in 2.24.0)

What the sections below say about the settings panel (`#kte-panel`, `panel…()`, `settingsPanel…()`), the picker's provider chips (`pickerBuildSettings()`, the auto-hiding row), the autocomplete rows and the provider colours (`sourceClass()`) describes the code before this change. What replaced it:

- **Suggestions.** `acSearch()` and the key handling are the same; `#kte-ac` is a strip of cells with one line under it (`acShowName()`), so eight emotes take one row. Left and Right count as Up and Down once a cell is focused (`inStrip`).
- **Picker tab.** 2.24.0 split the emotes into the channel's and the global ones, with the providers named in grey. Jakub didn't like it (2026-12-24): a side bar layout was built and turned down, and he asked for his old design back, with three categories in their colours under Favourites and Recently used, and the old **Load more** / **Show less** buttons, all in the current style. So `pickerBuildContent()` groups `emoteMap` by `sourceName()` as up to 2.23.3, and each section is a box (`.kte-picker-section`) with its name in it. Counts for **Load more** are kept per section key (the provider's short name), so a redraw keeps them. The cells keep their `38px` height; the column minimum went from 38 to 36px, which makes up for the track's `4px` padding, so a row still holds as many emotes.
- **Blank emotes (2026-12-24).** `PICKER_MAX_LOADED` (40) is less than the 42 to 49 cells in view, so the cap unloaded visible images; and an image it unloaded inside the observer's margin was still "intersecting", so scrolling to it reported nothing. On a stand-in page 12 to 28 cells in view stayed blank. `pickerEvictFarOrCapped()` now keeps what is in view, marks what it takes out (`data-kte-capped`) and queues it once in view. Queue only what is strictly in view: a margin there would unload and load the same image forever.
- **Text cursor (2026-12-24, found live).** The picker's search box takes the focus as it opens, and `focus()` on Kick's editor then puts the cursor at the start, so a picked emote landed before the text. `rememberInputCaret()` (on `selectionchange`) keeps the last spot in a chat input and `restoreInputCaret()` puts it back; without one, the end of the text.
- **Settings.** `settingsMenu` is the shared `createFamilyMenu()`; `settingsPage` holds everything but `settingsRecentPage`, as functions returning rows, redrawn by `settingsRefresh()` (also on a sync from another tab).
- **The chat-settings row** is a plain clone of Kick's row, chevron included, with our icon in green. The *Family rows* CSS is gone.
- **Loading, caching, rendering in chat and syncing are unchanged.**
- **Checked live 2026-12-29** (the look of 2026-12-28, Chrome, signed in): the picker's sections, preview, search, favourites, a picked emote going into the message box, the right-click menu, the strip with Tab, the row in Kick's chat settings, the settings and **Recently used** pages, and the way back. Not checked: Safari, sending a message.
- **Checked live 2026-12-22** in Chrome: chat, the strip with Tab, the right-click menu, the picker tab, the row and the menu. Not checked: Safari.

## Implementation Map

`kick-third-party-emotes.user.js` is organized into these areas:

- Userscript metadata and constants
- `VERSION` — bumped with `@version` on every release; logged once at boot (`[KickEmotes] v… active`) and named in the duplicate warning
- Single-instance guard (2.11.2) — right after `VERSION` and the `UI_TEXT` table, before any state or listener exists. Marks `<html>` with `data-kte-running="<version>"`; a later copy sees the marker, `console.warn`s naming both versions (`uiText().duplicate`, since 2.20.0 — which is why `UI_TEXT` / `uiText()` sit above the guard: a `const` read before its line throws; `kickLang()` is a hoisted function declaration further down), and `return`s. On `<html>`, not `window`, because the script runs sandboxed and managers disagree on whether sandboxes share a JS context — they always share the DOM
- Cache helper using `localStorage` keys prefixed with `kte_v5_` (old-prefix and long-expired keys are swept once per page load)
- Local emote-usage tracker (`kte_v2_usage`) powering autocomplete ranking and the picker's "Recently used" section
- Local favourites store (`kte_v2_favs`) powering the picker's "Favourites" section, the top of the autocomplete ranking, and the ★ markers
- Local settings store (`kte_v2_settings`) — provider visibility, global sets, autocomplete, motion, emote size and hover preview — the providers surfaced as the chip row at the top of the picker tab, everything in the settings panel
- Settings panel (`#kte-panel` in `.kte-panel-backdrop`) — a modal card opened by a row in Kick's chat settings menu and the manager menu command. The picker's chip row stays providers-only: a **Settings** chip there wrapped onto a second line, the same reason 2.11.0 took the size chips out of it. Its words (2.17.0) come from `uiText()` — `UI_TEXT[kickLang()]`, the same languages as `CHAT_SETTINGS_ROW_LABELS` (the panel's title), else English — read on every `settingsPanelRender()`. Chip labels are keyed by the `MOTION_MODES` / `EMOTE_SIZES` keys; `usedNote` takes the count as `{n}` in a count-first wording that needs no plural, and English alone adds `usedOne`. Chip labels must fit the 3-column grid at 380px without the ellipsis (several were shortened for that: *Beim Hover*, *Ao passar*, …); `test/ui-text.test.js` checks every language has every key and placeholder. The 7TV+ tab takes its words from the same table since 2.18.0 (headings, Load more / Show less, the *Showing* count, empty messages, tooltips and labels; read on every build). Its sections keep English keys in `data-kte-label` (`pickerBuildSection(label, emotes, saved, key)`), so the shown-count restore doesn't depend on the language. The right-click menu (`showEmoteMenu()`) and the autocomplete's heading and key hint (`acRender()`) use it too since 2.19.0; `acHint` keeps the key names. Since 2.20.0 the console lines do too — the boot line (`active`), the duplicate warning (`duplicate`), *Autocomplete attached* and the load / ready / retry / give-up status lines in `init()` — and the manager-menu entry (`menuSettings`, registered once at boot, so it keeps the language of page load). A provider's `… failed:` / `… failed again:` lines stay English, for bug reports. Provider names stay as they are
- Cross-tab sync (`onStorageSync`, the `storage` listener) — takes in the user-state keys written by other Kick tabs; see Storage keys
- Chat settings row (`#kte-chat-settings-row`) — **Third-party emotes** in Kick's own chat settings menu; see DOM And Routing Notes
- Module-level provider layers (`loadedProviders` / `activeLoaders`) and `rebuildEmoteMap()`, so a settings change can refilter `emoteMap` without re-running `init()`
- Emote context menu (`#kte-menu`) on right-clicked chat **and picker** emotes. It lives in `<body>`, outside Kick's picker, which closes on any outside press; `emoteMenuGuard` stops presses on the menu in window capture (ahead of any of Kick's document listeners) and cancels mousedown so focus stays put, then runs the clicked item's `_kteAction` itself. Don't move item actions back to their own `click` listeners — the guard stops the event before it reaches them
- Channel lookup (`kickChannel` → `sevenTvKickUser` / `ffzRoom` → `channelTwitchId`), shared by the three channel loaders through the short-lived `channelLookups` memo
- Provider loaders for BTTV, 7TV, and FFZ
- DOM message processing and emote replacement
- Autocomplete popup and chat input handling
- Chat `MutationObserver` — the only body-wide observer; it also attaches autocomplete (`attemptAcAttach()`) to every chat input on the page. Measured live 2026-12-22: after an in-app channel switch Kick keeps the old page connected under a `display: none` parent (up to three of them, the current page first in the document). Until then the script tracked the one input it had attached to and tried again only when that one left the page, so the new channel had no autocomplete
- SPA route detection and reinitialization

The central data structure is:

```js
Map<string, { url: string, source: string, animated: boolean, zeroWidth: boolean, staticUrl?: string }>
```

`staticUrl` is optional: a frozen first-frame variant (populated for animated 7TV and FFZ emotes; BTTV has none) used by the picker's animate-on-hover behaviour and, under reduced motion, everywhere an emote is shown (`emoteDisplayUrl`).

Each provider loader should add `[code, emote]` entries through `cachedLoad()`.

When two sets share a code, `rebuildEmoteMap()` keeps the one from the higher-ranked layer (`loaderRank`): every channel set outranks every global set, and within a tier the `PROVIDERS` order applies — 7TV, then BTTV, then FFZ. 7TV leads because it is the only provider that knows Kick accounts. Precedence is explicit on purpose: it used to fall out of `allLoaders` order, which made channel sets last-wins and let an old Twitch FFZ emote shadow the streamer's 7TV one. Reordering `allLoaders` changes nothing now.

### Storage keys

Two separate namespaces, deliberately:

- **`CACHE_PREFIX` (`kte_v5_`)** — provider data. Bump the prefix whenever the emote schema *or the meaning of a field* changes, so stale entries are refetched instead of served for up to their TTL. (`v2` added `staticUrl`; `v3` gave BTTV entries real `zeroWidth` flags; `v4` fixed 7TV's `zeroWidth` bit and dropped channel sets that had been cached as empty after a failed or misaddressed lookup; `v5` replaced FFZ's cached still frames with animated URLs.) `sweepCache` deletes keys from older prefixes.
  Provider data is capped at `CACHE_BUDGET` (1.5M UTF-16 code units, the unit browsers count against the ~5M quota): `Cache.set` evicts our oldest entries until the write fits, and if the browser still throws on quota it keeps evicting ours before giving up the write. The quota belongs to kick.com and is shared with Kick's own data, and one big channel's sets run to ~200K, so uncapped the cache could fill it within the 7-day sweep window and break Kick's writes as well as ours. Ages come from `cacheValueTs`, which reads the `ts` off the front of the string without parsing the set — `Cache.set` must keep writing `ts` as the first property.
- **`USAGE_KEY` / `FAVS_KEY` / `SETTINGS_KEY` (`kte_v2_*`)** — user state. **Every open Kick tab writes these keys**, so each store has a `*Read()` (the stored copy, or `null` when storage can't be read), and every write goes read → change → write at once: `usageBump()` / `usageClear()`, `favToggle()`, and `settingsUpdate(mutate)`, the only way to change a setting. Never save a tab's in-memory copy on a timer — that is how a cleared *Recently used* list came back before 2.13.0. Between writes, `onStorageSync()` (the `storage` listener, which fires only in the other tabs) takes in the new value and repaints: chat re-renders only when `settingsRenderKey()` (providers, globals, motion) changed, since every insert anywhere rewrites the usage key. A read that throws keeps the in-memory copy; don't let it fall back to defaults and get written over the store. All three are listed in `PRESERVED_KEYS` and are skipped by the sweep, so a cache-prefix bump never wipes someone's favourites, ranking, or settings. Do not derive them from `CACHE_PREFIX`.

### Settings

`kte_v2_settings` holds `{ providers: { '7TV': bool, BTTV: bool, FFZ: bool }, globals: { same keys }, autocomplete: bool, motion: 'always' | 'hover' | 'never', size: 'small' | 'medium' | 'large', preview: bool }`. `settingsFromRecord()` reads it field by field against `settingsDefaults()`, so a 2.12 record (`providers` only) keeps its choices and takes the defaults for the rest. Add new fields the same way rather than versioning the key.

- **`globals` filters in `rebuildEmoteMap()`**, next to `providerEnabled()`: a loader with `isChannel: false` is skipped when its provider's globals are off. Same reasoning as below — the set stays loaded.
- **`size` is a CSS variable, not a re-render.** `applyEmoteSize()` sets `--kte-emote-size` on `<html>` (from `EMOTE_SIZES`, px) at boot and on change; `.kte-img` and `.kte-zw` read it, so rendered emotes resize in place, inside fullscreen too.
- **`preview: false` drops only the image** from `showTooltip()`; the name/provider label still shows.
- **The Recently used group shows the emotes** from `pickerRecentEmotes('')`, the picker's own list, so the two always agree (only codes in the current `emoteMap`; the count in the note is every remembered code). With nothing remembered (2.21.10) the group holds only `.kte-panel-empty` (`usedNone`), the family empty state (kick-chat-utils' `.kcu-h-empty`: centred, `14px 10px`, `400 14px/1.4`, `#a9adb5`) in place of the strip, with no note and no Clear button. `panelRecentStrip()` tiles carry the chat tooltip and animate-on-hover but no click or context menu, since the chat input and Kick's UI sit behind the modal. `#kte-tip` is at the top `z-index` so it shows above the panel's backdrop.
- **Clear recently used** is `usageClear()` on `kte_v2_usage`, not a setting. It follows the family's destructive-action rule (2.21.10), as kick-quality-saver's *Reset all pins* does: shown only while something is remembered, last in its group, full width (`1fr`); the first click arms it (`panelConfirmClear`) into two columns, the armed danger chip with *Confirm clear* and a neutral *Cancel* (`panelDisarmClear()`). Esc and every other close go through `settingsPanelClose()`, which disarms, and a render with nothing to clear disarms too. Favourites are their own key and stay. `test/panel-render.test.js` walks the flow on a fake DOM.
- **Group order** (2.21.10, the family order): Providers · Emote size in chat · Animated emotes · Global emotes · Recently used · Options.
- **Status line** (2.21.10): `panelStatusLine()` under the title, kick-quality-saver's `.kqs-sub` as `.kte-panel-sub` — `<b>` with the providers on (`statusProviders`, `{n}` in each language's plural-free wording; English adds `statusOne`), then ` · ` and the effective animation mode (`never` under Reduce motion, as `motionMode()`). `panelStatusText()` returns the two parts. The card re-renders on every change, on sync and on the Reduce motion `change`, so the line is always current.
- **`autocomplete: false` leaves the listeners attached.** `acOnInput()` returns early, and `acOnKeydown()` already does nothing without an open popup, so Tab and Enter reach Kick untouched. Switching it back on needs no re-attach.

Two things are load-bearing for the provider toggles:

- **Hidden providers are still fetched.** `allLoaders` runs every provider regardless; `rebuildEmoteMap()` is what filters by `providerEnabled()`. The fetches are cache-backed and cheap, and keeping the layers in `loadedProviders` is what makes re-enabling instant. Do not "optimize" this into skipping the fetch — re-enabling would then need a refetch, and the obvious way to trigger one (`init()`) tears down the picker the user is clicking in.
- **Turning a provider off has to un-render.** Message processing only ever goes text → image, so `unrenderEmoteWraps()` walks `.kte-wrap` elements back to text before the reprocess. It rebuilds tokens from each `img`'s `alt`, which is why the alt must stay set to the emote code on both `.kte-img` and `.kte-zw`. `processTextNode` drops the whitespace preceding an absorbed overlay for the same reason: left in, it orphans on un-render and grows the gap by one space on every toggle cycle. Round-trip stability was verified against a live page across three render/un-render cycles.

`pickerBuildTab()` clones a native tab button (preferring one with an `svg`, so it doesn't copy the avatar tab's `<img>` classes) and replaces its icon with `pickerBuildTabIcon()`, carrying over only the icon's `class`. Do not go back to hand-writing the button's markup: the tabs' sizing, hover and active underline are all Tailwind classes on Kick's side, and a hand-written copy drifts as soon as they restyle — that is how the tab lost its underline once already (`group-data-[active=true]:!bg-green-500` became `group-data-[active=true]:bg-green-500!`, and by November 2026 the green itself was `bg-kick-voltGreen-150!`). The hand-built fallback, used only when there is no native tab to clone, carries that class; refresh it from a live tab when Kick restyles. The clone has its `id`/`data-testid` attributes and any label text stripped.

Kick's tabs are highlighted by `data-active`, and selecting ours sets it to `false` on Kick's active tab. Kick's frontend writes the attribute only when its own active tab changes, so a click back on that same tab would leave every tab unlit. Since 2.21.5 `pickerClearNativeActive()` tags the tabs it clears with `data-kte-native-active`, and `pickerRestoreNativeActive()` (on leaving our tab, and in `resetPicker()`) sets them back to `true` unless a Kick tab is lit by then, which means Kick moved the highlight itself. The reasoning is from the code and standard React behaviour, tested against fake buttons (`test/picker-tab.test.js`); it has not been watched on live Kick.

`pickerRefreshContent()` hides the tooltip when its anchor is inside the content it is about to replace (2.21.5), as `settingsPanelRender()` does for the panel: a removed button fires no `mouseleave`.

Adding a sixth tab overflows Kick's strip: it is sized to fit its own tabs exactly, and its scroller (`overflow-x: auto`, the `relative w-full max-w-full overflow-y-auto pr-3` box) then paints a horizontal scrollbar under the icons. The `div:has(> #kte-picker-tab)` rules tighten the row's gap to 6px and let the tabs shrink to a 32px floor to claw that width back. Keep the floor above the 28px icon, and don't be tempted to hide the scrollbar instead — the tab would just sit off-screen. The tabs' size lives in `flex-basis` (44px, 40px from 1024px up — Kick's `size-11 lg:size-10`) with `width: auto`, not in their width: that keeps their max-content contribution at the 32px floor, so the row's `min-width: max-content` only grows it once every tab is at the floor.

The grey track under the tabs is Kick's own `div.absolute h-0.5` (`left-0 right-3 bottom-1.5`), a sibling of the row inside that scroller. Being absolute, it spans the scroller's *visible* width, not its content, so once the strip scrolls it stops short of the last tab — ours (checked November 2026). With our tab present that div is hidden and the row draws the track itself as a `::after` in Kick's `--color-surface-fg-decorative`; the tab underlines are `z-index: 1` flex items and paint over it. Kick's December 2026 design hides that div (`next:hidden`) and puts a border under the strip instead, so there the `::after` is off, or it shows as a second line (checked 2026-12-21).

The tab button sizes its own icon (`[&_svg]:size-7 [&_svg]:lg:size-6`) and rounds it (`[&_svg]:rounded-full`), so don't copy width/height attributes onto the icon and don't give it a backplate: an SVG root clips to its border radius, so the corners would be shaved. `pickerBuildTabIcon()` therefore draws `icon.svg`'s winking face without its dark plate, filled like Kick's tab icons: since 2.21.10 `icon.svg` draws the face as a line on a 108 grid, and the tab keeps the filled face on a 64 grid, every point `icon.svg`'s scaled by 22/26 about the centre — edit the two (and `panelMarkIcon()`) together. Its viewBox (`5.5 5.5 53 53`) crops to just outside the face, which spans 10-54, leaving the circle at ~83% of the icon box; widen the crop to shrink the face, tighten it to grow it. Kick's emote icons are images with their own transparent margin, which is why a face drawn edge to edge looks oversized next to them.

The chip row is `position: sticky`, so it would sit on top of the grid once scrolled. `pickerAttachSettingsAutoHide()` observes a 1px `.kte-settings-sentinel` at the very top of `#kte-picker-content` and toggles `data-kte-hidden` on the row. A sentinel rather than a scroll listener because the scroller is not always the same element — the tab scrolls itself when its content overflows, and Kick's panel scrolls it otherwise; an `IntersectionObserver` against the viewport accounts for either one's clipping for free. Detach it in `pickerMarkContentStale()` alongside the image loader.

## External APIs

Current provider endpoints:

- Kick: `/api/v2/channels/<slug>` → `user_id` and `user.username`. Fetched **same-origin with the page's `fetch`**, the way Kick's frontend does, so it is not a GM request and needs no `@connect` entry.
- The three hosts below are the whole `@connect` list. Emote images (`cdn.betterttv.net`, `cdn.7tv.app`, `cdn.frankerfacez.com`) are `<img src>` loads gated by `safeUrl()` / `ALLOWED_CDN_HOSTS`, never GM requests, so they were dropped from `@connect` in 2.21.5: every `fetchJSON` call site takes `BTTV_API`, `SEVENTV_API` or `FFZ_API`, and `fetchJSON` is the only caller of the GM request function.
- BetterTTV: `https://api.betterttv.net/3` (`/cached/emotes/global`, `/cached/users/twitch/<twitch id>`)
- 7TV: `https://7tv.io/v3` (`/emote-sets/global`, `/users/kick/<kick user id>`, `/users/twitch/<twitch id>`)
- FrankerFaceZ: `https://api.frankerfacez.com/v1` (`/set/global`, `/room/id/<twitch id>`, `/room/<twitch login>`)

### Channel lookup

The URL slug is not an identity any provider accepts, so channel emotes go through one resolution step (`kickChannel` and friends, memoised per slug for 60 s in `channelLookups` so the three loaders share it):

1. **Kick** turns the slug into the Kick user ID and username. A slug is not always the username: newer accounts with an underscore get a dash in the URL (`xqc_lobotomy` lives at `/xqc-lobotomy`).
2. **7TV** is looked up by Kick user ID. Its user record lists linked accounts, which gives the streamer's **Twitch ID**.
3. Without a 7TV Twitch link, the Twitch ID comes from the **FFZ room** for the Kick username taken as a Twitch login (`room.twitch_id`).
4. **BTTV** uses that Twitch ID. **FFZ** uses the room from step 3, or `room/id/<twitch id>` when 7TV supplied it. **7TV** falls back to `users/twitch/<id>` when Kick isn't linked there.

Order and fallbacks to preserve: 7TV is Kick first, Twitch second; BTTV and FFZ are Twitch only, because neither supports Kick. BTTV's `/cached/users/kick/<id>` 404s for every ID, exactly like a made-up provider name does. Re-check that before adding a Kick attempt back. The Kick lookup is the one hard dependency of every channel loader; a 7TV outage is deliberately swallowed in `linkedTwitchId` so BTTV and FFZ degrade to the by-name lookup instead of failing too.

**A degraded lookup is a guess (2.21.5).** `linkedTwitchId` returns `{ twitchId, degraded }`: `twitchId: null` with `degraded: false` is 7TV saying there is no linked Twitch account, and with `degraded: true` it is 7TV not answering. `ffzRoom` (`{ data, degraded }`) and `channelTwitchId` (`{ twitchId, degraded }`) carry the flag on. While degraded, the Kick name taken as a Twitch login may be nobody's (the streamer's real account being the one linked on 7TV) or another person's. So:

- **degraded and no room by name** — `ffzRoom` rejects, which rejects the BTTV and FFZ loaders. They are retried, a stale cached set stays, nothing is cached.
- **degraded and a room by name** — the loaders return its emotes through `channelEntries(entries, true)` as `{ entries, degraded: true }`. `fetchAndCache` hands them back without writing `memoryCache` or `localStorage`, and `cachedLoad` drops them when a cached set exists (no `onRefresh`). An empty guessed set rejects instead: an account with no emotes proves nothing about the streamer's.
- `channelLookup` forgets a degraded result as soon as it settles (the loaders already waiting on the promise still share it), as it does a rejected one, so the next load asks 7TV again.

Before 2.21.5 both cases read as "no linked account": the first cached `[]` for 15 minutes and blanked the good set on a background refresh; the second cached a stranger's set for `CHANNEL_CACHE_TTL`. A guessed set shown on a first visit stays for that page: only a rejected loader is retried on a timer. The right one arrives with the next navigation or reload. A navigation to another channel re-runs `init()`; one to another page of the same channel keeps the emotes (2.21.6), so `cachedLoad` reports a guessed result, a guessed background refresh and a failed one through `options.onIncomplete`, and `init()` keeps those loaders, plus any the retries gave up on, for `rerunIncompleteLoaders()`, which `handleNavigation` calls (2.21.7). Each run of a loader clears its mark. Checked with stubbed fetches in `test/channel-lookup.test.js`, not during a real 7TV outage.

### Provider quirks

Worth knowing before "fixing" a loader:

- **BTTV's user endpoint takes a numeric platform ID, never a name.** `/cached/users/twitch/forsen` is a 404; `/cached/users/twitch/22484632` is forsen's 269 emotes. Until 2.11.1 the slug was sent, so BTTV channel emotes never loaded.
- **BTTV exposes no zero-width flag.** `BTTV_ZERO_WIDTH` is the same hardcoded overlay list BTTV's own clients ship. If BTTV adds seasonal overlay emotes, extend the set.
- **7TV's zero-width flag is bit `1` on the set entry** (`ActiveEmoteFlag.ZeroWidth`). `data.flags & 256` is the emote's own default, which a set can override; reading `256` off the set entry, as the global loader once did, flags nothing.
- **7TV v3 has no separate `_static` files.** Each entry in `host.files` names its frozen first frame in `static_name` (`2x.webp` → `2x_static.webp`), which is where `staticUrl` comes from.
- **FFZ animated emotes come in a second URL map.** An animated entry has `animated: { '1', '2', '4' }` (`…/emote/<id>/animated/2`, animated WebP) beside `urls`, which is then its still PNG frame — `ffzEntries` uses the first as `url` and the second as `staticUrl`. They are rare (lirik's `fallDamage` is one); most rooms have none.
- **FFZ `modifier: true` entries are not emotes.** They're effect modifiers (`ffzSpin`, `ffzRainbow`, `ffzX`, …) that FFZ clients apply as CSS to the preceding emote. Both FFZ loaders skip them; rendering them standalone produces meaningless 32px icons.
- **Global sets are small** (BTTV ~65, 7TV ~45, FFZ ~10 after modifiers are dropped). A low emote count is not by itself evidence of a broken loader — check the channel sets.
- **7TV's API returns sporadic 502s.** Expect them in testing; they are what the failure handling below is for, and why it backs off over three retries rather than trying once.
- **`GM_xmlhttpRequest` calls `onerror` with the response object, not an `Error`.** `fetchJSON` wraps it (and `onabort`) in a real `Error`, so the `failed:` log line has a reason and an aborted request can't leave a loader pending forever.
- **Greasemonkey 4 documents the request function only as `GM.xmlHttpRequest`.** `gmRequest()` (2.21.5) returns `GM_xmlhttpRequest` when it exists, else `GM.xmlHttpRequest` (same options object, called on `GM`), else `null`, and `fetchJSON` then rejects with an `Error` naming both. `fetchJSON` is its only caller. A promise returned by the manager's function gets a no-op `catch`: the callbacks already report the failure. Never run in Greasemonkey; whether its `timeout` / `ontimeout` / `onabort` behave like the other managers' is unknown.
- **Tampermonkey ignores `timeout` for an anonymous request.** `anonymous: true` (2.21.6) makes it use `fetch()`, which has no timeout of its own, so a provider that never answered left its loader, and the picker's "Loading…", pending for good. `fetchJSON` (2.21.8) keeps its own deadline, `FETCH_TIMEOUT` + 1 s so a manager that does apply `timeout` still reports it first: it aborts the request when the manager gives something with `abort()` and rejects with `timeout`, which the retry pass then handles like any other failure. Every settle clears it. Reported by a review from Tampermonkey's documentation; not reproduced in Tampermonkey.

### Failures versus empty sets

Prefer preserving the current graceful-failure behavior. Provider failures should not stop other providers from loading.

A loader may return `[]` only when the provider *answered* that the channel has no emotes there, which means a 404 (`fetchJSONOrNull` / `fetchKickJSONOrNull` turn exactly that into `null`) — and only when the account it asked about came from a full lookup, not a degraded one (see *Channel lookup*). Every other error has to propagate. A rejected loader is retried by `init()` after each of `PROVIDER_RETRY_DELAYS` (5 s, 15 s, 45 s — only the still-failing loaders each time), leaves a stale cached set in place, and caches nothing. An empty result is cached for 15 minutes and, on a background refresh, *replaces* the cached set, which is how a single timeout used to blank a channel's emotes mid-session.

## DOM And Routing Notes

Kick is a single-page app and may change class names. The fragile selectors live near the top of the userscript:

- `MSG_SELECTORS`
- `SKIP_TEXT_SELECTORS` — ancestors whose text is chrome, not message content. The username is a plain `<button>` inside the message row, so without it a chatter named after an emote gets their name replaced by an image. Keep the button rules narrow: the reply-preview button carries neither `data-prevent-expand` nor `font-bold`, which is what lets emotes still render inside reply quotes.
- `INPUT_SELECTORS`
- `NON_CHANNEL_SLUGS` — site pages that would otherwise read as a channel slug. The channel API can't decide this: short words like `home`, `login` and `clips` are real usernames there, but on kick.com the route wins. Check a candidate by fetching `https://kick.com/<path>` and reading its `<title>` (a channel reads `<Name> Stream - Watch Live on Kick`). Plus the popout special case in `currentChannelSlug()`: Kick's popout chat is `/popout/<channel>/chat`, so the channel is the *second* segment there. Verified against the live page — it carries the same chat DOM as embedded chat, so the only thing that ever broke was the slug.

These can be checked against the live site without a Kick account: open a **live** channel (an offline one has no chat DOM at all), then in the console count hits per selector and walk a message row's text nodes through the same `acceptNode` logic `processMessageEl` uses. Measured this way in July 2026: only `MSG_SELECTORS[0]`/`[1]` and the last `INPUT_SELECTORS` fallback matched anything, and chat produced roughly 5 added message elements and 22 mutation batches per 20 s — the body-wide `MutationObserver` costs well under a millisecond of selector work over that window, so it is not worth scoping to the chat container.

### Chat settings menu

**December 2026 redesign (checked 2026-12-19, Chrome, signed in).** The menu lost its id and its list. It is now a `[role="dialog"]` inside `#chatroom-footer`, labelled by an `h2` (*Chat settings*, with a generated id), whose list is a `div.flex.flex-col` inside a `div.overflow-y-auto`, holding `<button data-slot="button" data-variant="transparent">` rows: a leading `svg[data-ds-icon]` (`PersonOutline`, `Settings`, `Mods`, `ChatOutlineStrikeout`, `External`), the label in `span.truncate`, an empty `span.size-3.rounded-full` unread dot on *Identity*, and a trailing `ChevronRight` on rows with a sub-page (*Pop-out chat* has none). `chatSettingsPanel()` takes the first of `CHAT_SETTINGS_PANEL_SELECTORS` that holds a chevron row, so the old markup below still works. The clone stays a plain `<button>` (no role, tabindex or keydown handler), its first icon becomes the tile, its chevron and empty marks are removed, and the *Family rows* selectors name no tag (`:is(#chat-settings-panel, [role="dialog"]) [data-kick-family-row]`, `border-box`). Not yet checked: the narrow-screen drawer in the new markup.

Before the redesign, the gear beside **Chat** opened `#chat-settings-panel`, and only for signed-in viewers — logged out, it opens a sign-in dialog, so inspecting it needs a Kick account in the browser. Two layouts carry the same id and the same `ul > li` rows (checked November 2026):

- **Desktop:** an inline popover inside `#chatroom-footer`. Closing it collapses it to height 0 and leaves it mounted, with our row still in it.
- **Narrow screens:** a vaul bottom drawer (`data-vaul-drawer`, Radix dialog). It is modal, so `<body>` gets `pointer-events: none` until it has finished closing — why `.kte-panel-backdrop` sets `pointer-events: auto` itself, and why `chatSettingsRowOpen()` opens the panel a tick after closing the menu.

The top level is found by its rows' `ChevronRight` icons (`svg[data-ds-icon="ChevronRight"]`); sub-pages (*Identity*, *Chat appearance*, *Muted users*) have a `ChevronLeft` back button and no such list. Kick re-renders the list on every visit, so the chat observer calls `chatSettingsInject()` whenever nodes land in the panel. The observer only sees the menu *change*, so `init()` also calls it once right after `startChatObserver()`, for a menu that was already open when the script started (2.15.9). `chatSettingsInject()` is idempotent (it skips a list that already holds the row) and a no-op with the menu closed. Our row is a clone of a native one with its text swapped (the label from `chatSettingsRowLabel()`, 2.16.0: `CHAT_SETTINGS_ROW_LABELS[kickLang()]`, the primary subtag of `<html lang>`, which Kick sets from the viewer's language for the 28 languages it serves, else English; the span is tagged `data-kick-family-label` and `chatSettingsInject()` relabels an existing row in place when the language changes; keep the table in step with kick-chat-utils' `HISTORY_ROW_LABELS`), appended last, below *Pop out chat*. It keeps Kick's metrics and look, plus the family tile (2.15.10): `data-kick-family-row` on the `li` and the chevron replaced by a `[data-kick-family-tile]` span holding `panelMarkIcon()`. The stylesheet's *Family rows* block gives the family rows Kick's `12px` corners, the green tile and a hover/focus the row paints itself — the family's white `.05` wash — with Kick's own hover cleared on everything inside the row (2.15.12), and, since 2.21.1, Kick's `hover:` / `focus…:` / `active:` / `highlighted` classes dropped from the clone by `familyRowStripKickStates()` — Kick's `betterhover:hover:bg-[#2A2D32]!` is a `!important` inside Tailwind's cascade layer, which outranks the stylesheet's unlayered `!important`, so CSS alone can't clear it (kick-chat-utils has the same helper); kick-chat-utils ships the identical block for its **Moderation history** row, so keep the two in step. The template is always a native row, never one tagged `data-kick-family-row`. The menu is closed through its `Cross` button before the panel opens.

### Emote picker

The search box was `#search-emotes-input` until the December 2026 redesign, which left it `input[type="search"]` with a generated id; `pickerFindSearchInput()` tries both (`PICKER_SEARCH_SELECTORS`), and without it the 7TV+ tab ignored the search.

`#chat-emotes-picker-panel` only exists where you can post: logged out, the emote button opens a sign-in dialog, and on a **followers-only** chat you don't follow the button isn't rendered at all (no `Smile` icon in `#chatroom-footer`). To inspect the picker, use a signed-in browser on a channel whose chat is open to you.

When fixing Kick DOM breakage, prefer adding fallback selectors rather than replacing working selectors. After selector changes, manually test:

- Existing visible chat messages
- Newly arriving messages
- Chat input autocomplete
- Channel navigation without a full page reload

## UI Design System

The family-wide spec (palette, type, radii, shadows, components, states, motion, layers) is [DESIGN.md](../DESIGN.md), word for word the same in every kick-* repo and checked by `test/family-style.js`. Read it before adding or restyling UI. This section keeps only what is specific to this script; where the two disagree, DESIGN.md wins.

Every value is a literal in `_style.textContent`. Earlier versions of this file listed `--kte-bg`, `--kte-green` and similar as if the script defined CSS variables; it never has, so don't add them or write `var(--kte-…)`.

### Script-specific colours

| Value | Usage |
|---|---|
| `#a9adb5` / `#efeff1` | Muted and primary text inside the 7TV+ tab, matching Kick's own emote picker around it |

Provider brand colours are **deliberately not** family colours — telling sources apart at a
glance is the feature: 7TV `#4da6ff`, BTTV `#ff6b6b`, FFZ `#c084fc`, anything else `#22c55e`.

The favourite star (`#facc15`, used by `.kte-tip-star`, `.kte-ac-fav`, and the picker button's
`::after` badge) is a semantic colour in the same sense: gold is the universal "starred"
affordance, and reusing `#22c55e` would both break the one-accent-per-component rule and make
the marker read as structure rather than state. Apart from the 7TV+ tab's Kick-matching text, it is the only non-provider colour outside the
family palette — do not add more without the same kind of justification.

### Rules

- **Popups:** `#kte-tip` is DESIGN.md's tooltip (`8px`), `#kte-menu` its menu (`12px`), `#kte-ac` its autocomplete panel (`16px`). Menu items hover with the white `.05` wash, autocomplete rows with `#23272b`, and the row the keyboard is on gets a `2px` green bar on its left. `#kte-menu` has `4px` padding around `8px` items, so the corners sit concentric, and a `-2px` focus ring (the menu's `overflow: hidden` would clip one outside the row).
- **Radius exception:** the picker's emote cells mirror Kick's own grid: `12px` in its December 2026 design (`html[data-theme="next"]`), `4px` in the old one.
- **Source badges**: per-provider colors at `opacity: .85`, `font-size: 12px`, `font-weight: 600` — 7TV `#4da6ff`, BTTV `#ff6b6b`, FFZ `#c084fc`, other `#22c55e`.
- **Load more and Show less:** both are the neutral family chip. **Load more** carries a green plus disc, the only green on the pair; **Show less** (`.kte-picker-less`), beside it once a group has been expanded, has a grey minus disc matching Load more's plus disc (the disc is what sets both buttons' 32px height). The pair sits in `.kte-picker-actions` so it wraps as one under the count on a narrow picker; it trims the grid back to the children it had when the footer was built, unobserving and unloading the removed images. Each section records its count in `data-kte-shown` (keyed by `data-kte-label`), and `pickerRefreshContent()` passes those counts into the rebuild when the channel and search are unchanged, so starring an emote, a provider refresh or another tab's insert doesn't fold expanded groups back to 40.
- **Hover:** every non-destructive chip and button (`.kte-chip` in the picker and the panel, `.kte-picker-less`, `.kte-panel-recent-emote`) hovers with the family's white `.05` wash and `#fff` text. Kept apart: the selected states, the red danger hover, and `.kte-picker-btn`'s white `.1` hover, which mirrors Kick's grid. Enabled provider chips hover to their brand colour at `.18`.
- **Transitions:** popup rows and buttons fade their background over `.08s`; the picker's chips and buttons use `.15s ease`.
- **Tooltips** (`#kte-tip`): use the shared `showTooltip(el)` / `hideTooltip()` helpers. Wire via `data-kte-tip` attribute and `mouseenter`/`mouseleave` events. Do not use native `title` attributes on any script-injected element. The tooltip is `position: fixed` and tracks its anchor through the module-level `tipAnchor` plus a capture-phase `scroll` listener — `mouseenter`/`mouseleave` alone are not enough, because chat scrolls under a stationary cursor and a recycled row is removed without ever firing `mouseleave`.

### Reference implementations

- `#kte-tip` — tooltip/hint popup (its colour is the source badge); a column of `.kte-tip-preview` (64px emote image, box reserved in CSS so positioning is stable before load) above `.kte-tip-label`
- `#kte-ac` — autocomplete dropdown (raised-grey rows, a green bar on the focused one)
- `#kte-menu` — emote context menu (white-wash hover/focus, `8px` items inset `4px`)
- `#kte-panel` — settings panel, the family settings card. `settingsPanelKeydown()` closes it on Escape and, since 2.21.3, `familyTrapTab(e, card)` keeps Tab inside it (Tab wraps last → first, Shift+Tab first → last, a Tab from outside lands on the first or last control); the function is word for word the same in the four kick-* scripts with a settings card, so change them together. Every value is kick-quality-saver's `.kqs-card` / kick-fullscreen-chat's `#kfc-settings-panel`: 18px card rising in over .2s on a fading backdrop, the thin family scrollbar, a header with the 30px green icon mark (`panelMarkIcon()`, `icon.svg`'s face as a green line glyph with its path data and 6px stroke — the siblings put a flat green icon there, not a filled one), the title over the status line (`.kte-panel-sub`, kick-quality-saver's `.kqs-sub`), and the plain white close button; groups without boxes under `600 14px` sentence-case labels; segmented controls for pick-one choices and 36px chips for the rest; switch rows in a gap-less `.kte-switches` block with 7px row padding. The card and its groups lay out as grid rows, not flex columns — in Safari a flex group came out a note line short and the last button poked out through its bottom edge; keep them grid. Under `@supports selector(::-webkit-scrollbar)` the card uses `overflow-y: scroll` with `padding-right: calc(1rem - 8px)`, so the transparent track is always reserved and paid for by the padding: both insets stay 1rem and the content width doesn't depend on whether the card scrolls. Keep the `8px` in that calc in step with the scrollbar width. Its accent is the on switch; provider chips wear their brand colour as in the picker. Change it together with the siblings, not on its own.
- `.kte-picker-more` — picker action button (neutral chip with a green plus disc)
- `.kte-picker-settings` / `.kte-chip` — the picker's settings row, which auto-hides while the grid is scrolled. Its three chips share the row in equal grid columns. It has no surface of its own: it hides before the grid scrolls under it, so it needs none. It slides up as it hides; under `prefers-reduced-motion` it only fades (2.21.2). Provider chips wear their own brand colour when enabled — same justification as the source badges.

## Tests

Moved here word for word from AGENTS.md (2026-11-28).

The userscript is one IIFE that touches the DOM as it loads, so the tests don't run it. `test/harness.js` pulls individual functions (`load([...])`) or top-level `const`s (`loadConst([...])`) out of the source by name and evaluates them globally; each test stubs whatever those reference (`localStorage`, `GM_xmlhttpRequest`, `setTimeout`, `matchMedia`, sibling functions) and calls `check(label, condition)`. jsc has no `URL`, so the harness supplies a minimal one. Each test file runs in its own `jsc` process.

What is covered: emote precedence (`rebuildEmoteMap`), `fetchJSON`'s error paths and `init()`'s retry backoff, the cache budget, sweep and timestamps, `ffzEntries` against a trimmed live FFZ room (`test/fixtures/`), `emoteDisplayUrl` under reduced motion, `currentChannelSlug`, the emote menu's press guard and Esc (`emoteMenuGuard`, `emoteMenuKeydown`), the picker search debounce and result order (`pickerCompareEmotes`), the picker's restore of expanded groups across rebuilds (`pickerShownCounts` / `pickerRestoredShown`), autocomplete attach, saved settings and cross-tab sync (`settingsFromRecord`, `settingsUpdate`, `onStorageSync`), which control the settings panel refocuses after a rebuild (`panelFocusTarget`), the settings panel's group order, status line, empty state and Clear / Cancel / Esc / close flow, and `panelMarkIcon()` against `icon.svg` (`test/panel-render.test.js`, `settingsPanelRender` on a fake DOM), the settings panel's, picker's, right-click menu's and autocomplete's text in every language (`uiText`, `UI_TEXT`), and which keys autocomplete takes from Kick (`acOnKeydown`), the channel lookup with 7TV failing — what rejects, what is shown and that none of it is cached (`test/channel-lookup.test.js`, with `fetchJSON` and the Kick fetch stubbed per URL) — `fetchJSON` falling back to `GM.xmlHttpRequest`, and the 7TV+ tab's hand-back of Kick's `data-active`, the tooltip of a rebuilt picker and the picker button's label (`test/picker-tab.test.js`). DOM processing, the picker and autocomplete are not — they still need the manual steps below; `familyTrapTab`'s Tab wrapping and what it skips (`test/focus-trap.test.js`).

Renaming a function or `const` that a test loads breaks that test loudly (`no function …`), which is the point: update the test with it. When fixing a bug in pure logic, add a check that fails without the fix.

Useful local checks:

```bash
sed -n '1,80p' kick-third-party-emotes.user.js
wc -l kick-third-party-emotes.user.js INSTALL.md
```

## Implementation Map — moved from AGENTS.md

Moved here word for word from AGENTS.md (2026-11-28).

`kick-third-party-emotes.user.js`, in order. Full write-ups are under the same headings in the notes.

- Metadata and constants; `VERSION` (logged at boot, named in the duplicate warning); `UI_TEXT`; single-instance guard on `<html>` (the sandbox may not share `window`).
- Cache (`kte_v5_` prefix, swept once per load), usage tracker (`kte_v2_usage`), favourites (`kte_v2_favs`), settings (`kte_v2_settings`).
- Settings panel `#kte-panel`, opened from a row in Kick's chat settings menu (`#kte-chat-settings-row`) and the manager menu command. The picker's chip row stays providers-only.
- Cross-tab sync `onStorageSync()`.
- Provider layers `loadedProviders` / `activeLoaders`, `rebuildEmoteMap()`, `loaderRank`.
- Emote context menu `#kte-menu` (chat and picker emotes).
- Channel lookup `kickChannel` → `sevenTvKickUser` / `ffzRoom` → `channelTwitchId`, memoised in `channelLookups`.
- Provider loaders (BTTV, 7TV, FFZ) through `cachedLoad()`; message processing; autocomplete; the one body-wide chat `MutationObserver`; SPA route detection.

Central structure: `Map<code, { url, source, animated, zeroWidth, staticUrl? }>`. On a code clash, every channel set outranks every global set, then `PROVIDERS` order (7TV, BTTV, FFZ).

## Checks — run mentally before every commit

Moved here word for word from AGENTS.md (2026-11-28).

- Does any new code assign untrusted data to `innerHTML` or similar? → Fix it.
- Does any new code load an image URL without going through `safeUrl`? → Fix it.
- Does any new code add a `title` attribute to an injected element? → Replace with `data-kte-tip`.
- Does any new code fetch from a domain not in `@connect`? → Add it to the metadata and justify why.
- Does any new code introduce a new `localStorage` key? → Make sure reads are validated.
- Does any new code use string-based dynamic execution (`eval`, etc.)? → Remove it.

## Before Every Commit — moved from AGENTS.md

Moved here word for word from AGENTS.md (2026-11-28): the version table and the release steps.

Before committing any change, always:

1. **Run `test/run.sh`** (see **Commands**) — it runs the syntax check and the tests, and must end with `all tests passed`. Add or update tests for any logic you change.
2. **Leave `@version` and the `VERSION` constant (what the boot line and the duplicate warning report) alone.** They change only in the `Release x.y.z` commit, which `./bump-version.sh x.y.z` makes: it moves `[Unreleased]` under `## [x.y.z] - <date>`, sets both, runs `test/run.sh`, commits and creates the annotated tag `vx.y.z`, and pushes nothing. Pick the number by what has landed since the last release:

   | Change | Bump | Example |
   |---|---|---|
   | New user-facing feature — new provider, new UI component, new keyboard shortcut | **minor** `x.+1.0` | `2.6.x → 2.7.0` |
   | Bug fix, style tweak, refactor, internal change | **patch** `x.x.+1` | `2.6.x → 2.6.x+1` |
   | Breaking change or full rewrite | **major** `+1.0.0` | `2.x.x → 3.0.0` |

3. **Update `CHANGELOG.md`** — add an entry under `## [Unreleased]` with a short summary of what changed.
4. **Update `README.md`** if the change is user-facing: new or removed features, changed behaviour, new keyboard shortcuts, provider changes, or updated troubleshooting steps. Internal refactors and bug fixes that don't change user-facing behaviour do not require a README update.
5. **Suggest a GitHub Release** after every commit if any of the following apply — say "this looks like a good point to publish a GitHub Release":
   - A security fix was made
   - A user-facing feature was added (new provider, new UI component, new keyboard shortcut)
   - A bug affecting core functionality was fixed (emotes not loading, autocomplete broken, picker missing)

   Do NOT suggest a release for: docs-only changes, internal refactors, formatting, style tweaks the user won't notice.

   A release is what ships to users. Create it from the `vX.Y.Z` tag that `./bump-version.sh` made (pushed first), attach `kick-third-party-emotes.user.js` under exactly that name, and use notes from the `release-notes` skill. Publish it promptly after pushing a version: until then, auto-updating users stay on the previous release. Before creating the release, refresh **Latest changes** in `GREASYFORK.md` (the `release-notes` skill does this) and push it to `main`. Once the [Greasy Fork](https://greasyfork.org/scripts/578174-kick-third-party-emotes) listing's sync is set up (code from the latest-release URL above, page description from `GREASYFORK.md` on `main`, plus a GitHub webhook), publishing the release updates Greasy Fork too. Until then, upload the same version there by hand — Greasy Fork installs update only from Greasy Fork.

**Commit when a task is finished** and the checks above pass — one commit per finished task, in this repo's commit-message style. **Push only when the user asks.**

## When Kick changes

`createKickHealth(checks)` is the same in every kick-* script. It polls every 5 s (`KICK_CHECK_MS`), skips hidden tabs, and calls a part broken only after 20 s (`KICK_CHECK_GRACE_MS`) of `false` with no `true` in between; one `true`, another page or a gap over 15 s starts over. **A false alarm is worse than none**, so every check needs evidence from elsewhere on the page that the part should be there. The result lives in memory only.

- Parts: chat messages, the channel lookup, the picker tab, the chat settings row and suggestions. Drawn by `panelKickNote()` under the panel's header.
- **Channel lookup:** `KICK_CHANNEL_APIS` lists v2, then v1 (checked live 2026-12-22: v1 also has `user_id` and `user.username`). Both answering 404 while the channel's chat is on the page is a moved address, not a missing channel, so it rejects and the cached sets stay.
- **Messages:** `messageSelector()` falls back to whole rows (`setMsgRowFallback()`), skipping every button in them.
- **Picker:** `pickerPanelByParts()` finds a renamed panel around its `emote-picker-section-*` sections. It reads the whole page, so the chat observer asks through `lookForRenamedPicker()`, at most every 500 ms: on every message it was a third of the script's cost in a busy chat (2026-12-28).
- **Settings row:** a menu with no `ChevronRight` is looked up by shape, only after a click on the chat gear, 500 ms later; the verdict falls at 1500 ms. **Emote settings** in the right-click menu is the way in that needs nothing from Kick's menu.
