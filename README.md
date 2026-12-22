<div align="center">

<img src="icon.svg" width="108" height="108" alt="Kick Third-Party Emotes">

<h1>Kick Third-Party Emotes</h1>

<p>
  BetterTTV, 7TV, and FrankerFaceZ emotes directly in Kick.com chat.<br>
  Animated GIFs · Zero-width overlays · Autocomplete · Favourites · Native emote picker tab.
</p>

<p>
  <img alt="Userscript" src="https://img.shields.io/badge/Userscript-Any%20Manager-22c55e?style=flat-square&labelColor=101013">
  &nbsp;
  <img alt="License GPLv3" src="https://img.shields.io/badge/license-GPLv3-55d2ce?style=flat-square&labelColor=555555">
  &nbsp;
  <img alt="Tested on Safari" src="https://img.shields.io/badge/Tested%20on-Safari-22c55e?style=flat-square&logo=safari&logoColor=fff&labelColor=101013">
  &nbsp;
  <img alt="Providers" src="https://img.shields.io/badge/Providers-BTTV%20%C2%B7%207TV%20%C2%B7%20FFZ-22c55e?style=flat-square&labelColor=101013">
  &nbsp;
  <img alt="Animated emotes" src="https://img.shields.io/badge/Animated-GIF%20%2B%20Zero%E2%80%91Width-22c55e?style=flat-square&labelColor=101013">
  &nbsp;
  <img alt="Autocomplete" src="https://img.shields.io/badge/Tab-Autocomplete-22c55e?style=flat-square&labelColor=101013">
</p>

</div>

## Features

- Emotes from three providers rendered inline in chat messages
- Per-channel emote sets loaded automatically on navigation
- Animated emote support (GIF and animated WebP, including FFZ's animated emotes)
- Animated emotes can play always, only on hover, or never — and your system's **Reduce motion** setting keeps 7TV and FFZ emotes on their still frame everywhere
- Zero-width emote overlays (7TV overlay emotes and BTTV's `cvMask`, `SoSnowy`, `SantaHat` & co.)
- Hover tooltips showing a large emote preview with its name and provider (the preview can be switched off)
- Favourite emotes — star them from the right-click menu for a pinned picker section and top billing in autocomplete
- Settings, applied instantly — providers on or off from chips in the picker, plus a settings panel — opened from Kick's own chat settings menu — for global emote sets, animation, emote size, previews, autocomplete and clearing recently used emotes. Changes carry over to your other open Kick tabs
- Autocomplete popup when typing (prefix match with substring fallback, favourites then your most-used emotes first, keyboard navigation)
- Right-click context menu on chat and picker emotes — favourite it, copy the name or image URL, open the emote's 7TV/BTTV/FFZ page, or open **Emote settings**
- Third-party emote tab inside Kick's native emote picker with **Favourites** and **Recently used** sections, search, animated emotes, and per-provider **Load more** / **Show less**
- Stale-while-revalidate local cache per provider to show repeat-visit emotes immediately while refreshing in the background
- Works with Kick's SPA routing — no page reload needed when switching channels
- A clean dark glass popup style with a green accent, matching the sibling [kick-fullscreen-chat](https://github.com/jakubn11/kick-fullscreen-chat), kick-quality-saver, kick-chat-utils, and kick-vod-resume userscripts' design language

## Requirements

The script works with any userscript manager (Tampermonkey, Violentmonkey, Greasemonkey, ScriptCat or other) but is developed and tested on **Safari + Userscripts** only. Other browsers and managers may work but are untested. Greasemonkey 4 is the doubtful one: it documents the request API only as `GM.xmlHttpRequest`. Since 2.21.5 the script uses that name when `GM_xmlhttpRequest` is missing, but it remains untested in Greasemonkey, so in Firefox prefer Violentmonkey or Tampermonkey.

**Recommended setup:**
- macOS with Safari
- [Userscripts](https://apps.apple.com/app/userscripts/id1463298887) extension (free, by Justin Wasack)

## Installation

See [INSTALL.md](INSTALL.md) for step-by-step instructions.

**Quick install:** open the script on **[Greasy Fork](https://greasyfork.org/scripts/578174-kick-third-party-emotes)** and use the install button if your userscript manager supports web installs.

**Safari (recommended):**
1. Install the **[Userscripts](https://apps.apple.com/app/userscripts/id1463298887)** extension from the Mac App Store
2. Configure a scripts folder in the extension settings
3. Copy `kick-third-party-emotes.user.js` into that folder

**Other browsers (untested):**
1. Install [Tampermonkey](https://www.tampermonkey.net), [Violentmonkey](https://violentmonkey.github.io), [Greasemonkey](https://www.greasespot.net), [ScriptCat](https://scriptcat.org) or other
2. Open `kick-third-party-emotes.user.js` and paste it into a new script, or drag the file into the extension dashboard

**Updates:** The script carries `@updateURL` / `@downloadURL` pointing at this repo's latest GitHub release, so managers that support remote updates (Tampermonkey, Violentmonkey, ScriptCat, …) pick up each new release automatically — no reinstall needed. Safari's Userscripts extension runs from a local folder and does **not** auto-update; re-copy the latest `kick-third-party-emotes.user.js` to update there.

See [INSTALL.md](INSTALL.md) for full per-manager steps.

## Providers

| Provider | Global emotes | Channel emotes |
|----------|--------------|----------------|
| BetterTTV | ~65 | The streamer's Twitch account |
| 7TV | ~45 | The streamer's Kick account, Twitch as fallback |
| FrankerFaceZ | ~10 | The streamer's Twitch room |

BetterTTV and FrankerFaceZ don't support Kick, so their channel emotes come from the streamer's Twitch account: the one linked on their 7TV profile, or failing that the Twitch channel with the same name as the Kick account.

Global sets are small by design — they're each provider's curated default set. The bulk of what you see comes from the channel sets, which is where streamers put hundreds of emotes. FFZ's global "emote effects" (`ffzSpin`, `ffzRainbow`, …) are skipped: they're modifiers meant to animate the preceding emote, not emotes in their own right.

Provider failures are isolated — if one fails, the others still load.

## Usage

Open any Kick channel. Emotes load automatically and replace matching words in chat.

**Autocomplete:** start typing an emote name in the chat input to open the suggestion popup.

| Key | Action |
|-----|--------|
| ↑ / ↓ | Navigate suggestions |
| Tab | Insert the selected emote (top match if none is selected) |
| Enter | Insert the highlighted emote — sends the message as usual when nothing is highlighted |
| Esc | Close autocomplete |

**Context menu:** right-click any third-party emote — in chat or in the picker — to favourite it, copy its name or image URL, open its page on the source provider, or open **Emote settings**.

**Favourites:** starred emotes get a ★ marker wherever they appear, a **Favourites** section at the top of the picker (most recently starred first), and first place in the autocomplete ranking, ahead of your most-used emotes. Up to 100 are kept locally; starring a 101st drops the oldest.

**Settings:** the 7TV+ picker tab opens with a row of chips that turn 7TV, BTTV and FFZ on or off. Changes apply straight away — already-rendered messages update in place. The row hides itself as soon as you scroll the grid and slides back when you scroll to the top, so it never covers emotes. Hidden providers are still fetched in the background so switching one back on is instant. The tab, the settings panel, the right-click menu, autocomplete, the manager-menu entry and the console lines follow Kick's language, like the menu row (English otherwise). Everything else is in the settings panel: open **Third-party emotes** in Kick's chat settings menu (the gear beside **Chat**), or **Emote settings** in your userscript manager's menu where it has one:

- **Providers** — the same switches as the chips.
- **Emote size in chat** — Small, Medium or Large.
- **Animated emotes** — *Always*, *On hover* (7TV and FFZ emotes stay on their still frame until you point at them) or *Never*. BTTV has no still frames, so its animated emotes always move.
- **Global emotes** — each provider's global set on or off. Turn them off to keep only the streamer's own emotes.
- **Recently used** — the emotes in the picker's *Recently used* section, and **Clear recently used** to empty it and the usage ranking, after a confirm click (Cancel or Esc backs out). The button shows only when there is something to clear. Favourites stay.
- **Options** — **Suggest emotes while typing** (autocomplete on or off) and **Large preview on hover** (off leaves just the name and provider).

A line under the panel's title sums up what applies: how many providers are on and how animated emotes play.

Your choices are stored locally in `kte_v2_settings`.

**Emote picker:** open Kick's native emote picker and choose the **7TV+** tab to browse animated third-party emotes. **Favourites** and **Recently used** sections appear above the provider groups. The picker starts with 40 matches per provider for performance, then offers **Load more** per provider; once a group is expanded, **Show less** folds it back to the first 40. Search narrows across all loaded emotes, listing names that start with your search first. Clicking an emote inserts its code into the chat input. Animated 7TV and FFZ emotes show their frozen first frame in the picker and start animating when you hover them — this keeps the page responsive when browsing large emote sets. With your system's **Reduce motion** setting on, they stay on the still frame.

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| An amber **Kick changed something** warning shows in the settings | Kick changed part of its page and the script can't find what the note names. The rest keeps working. Update the script; if you're on the newest version, open an issue. |
| Emotes from one provider are missing | Check the provider chips at the top of the 7TV+ picker tab — a greyed-out chip means that provider is switched off. |
| A provider's global emotes are missing | Its global set may be off — check **Global emotes** in the settings panel. |
| No emotes appear | Open your browser's DevTools → Console and look for `[KickEmotes]` log lines. If absent, check that your userscript extension is enabled for kick.com. |
| Only global emotes load | The streamer may not have BTTV/7TV/FFZ configured for their channel. BTTV and FFZ emotes only show up if the streamer's Twitch account is linked on their 7TV profile or has the same name as their Kick account. |
| Console says `[KickEmotes] … is standing down` | Two copies of the script are installed — typically a manual copy next to the Greasy Fork or auto-updating one, or two managers both enabled for kick.com. The second copy stopped itself and the first is running normally; remove the duplicate. |
| Emotes stop working after a Kick update | Kick may have changed their chat DOM selectors. Open an issue with the relevant class names from the browser inspector. |
| Stale emotes after a script update | Clear the cache: `Object.keys(localStorage).filter(k => k.startsWith('kte_') && !['kte_v2_usage', 'kte_v2_favs', 'kte_v2_settings'].includes(k)).forEach(k => localStorage.removeItem(k))` — the `kte_v2_usage`, `kte_v2_favs` and `kte_v2_settings` keys are excluded so your favourites, recently-used emotes, autocomplete ranking, and settings survive. |

## How it works

On each channel page the script resolves the channel once through Kick's own API — its Kick user ID and username — then loads channel and global emotes from all three providers: **7TV** by the Kick user ID, **BTTV** and **FFZ** through the streamer's Twitch account (taken from 7TV's linked accounts, or FFZ's same-named room). The Kick lookup is a same-origin request to `kick.com`, the way Kick's own frontend makes it; emote lists come only from the providers' API hosts (`api.betterttv.net`, `7tv.io`, `api.frankerfacez.com`), through `GM_xmlhttpRequest` (`GM.xmlHttpRequest` where a manager has only that) and the `@connect` list in the metadata, and they carry no cookies. Emote images are ordinary page images from the providers' CDNs (`cdn.betterttv.net`, `cdn.7tv.app`, `cdn.frankerfacez.com`, and no other host), which need no such permission. Each provider's set is cached locally, so a repeat visit shows emotes straight away while a fresh copy loads. The cache is capped at about 1.5 MB, dropping the oldest cached sets first, so it never crowds out Kick's own site storage; a provider that fails keeps its last good set and never takes the other two down. When 7TV can't be asked for the streamer's Twitch account, BTTV and FFZ still show a same-named Twitch channel's emotes, but that guess is never cached. Chat messages are scanned as they arrive and matching words are replaced with the emote image, with zero-width emotes stacked on the one before them. When two sets use the same name, channel emotes win over global ones, and 7TV over BTTV over FFZ. Autocomplete, the context menu and the **7TV+** picker tab all work from the same loaded sets. Favourites, usage counts and settings live in their own `localStorage` keys, survive a cache clear, and stay in step across open Kick tabs. Moving to another page of the same channel (its videos, about page or a VOD) keeps the loaded emotes.

## License

Licensed under the GNU General Public License v3.0. See [LICENSE](LICENSE).
