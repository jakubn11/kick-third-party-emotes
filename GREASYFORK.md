# Kick Third-Party Emotes

Brings **BetterTTV**, **7TV** and **FrankerFaceZ** emotes to **Kick.com chat** — animated and zero-width emotes, autocomplete, favourites and a third-party tab in Kick's own emote picker.

## Latest changes

**2.25.0** — A new look

- **Changed:** the picker's tab is sorted by provider again: Favourites, Recently used, then 7TV, BetterTTV and FFZ, each in a box with a dot in its colour.
- **Changed:** the settings are one page, in a window in the middle of the stream, with the providers as buttons in their colours.
- **Changed:** suggestions, the preview and the right-click menu are cards in the same style.
- **Fixed:** emotes in the picker no longer stay blank, and an emote picked there goes where your text cursor was.
- **Fixed:** less work in a busy chat.

**2.24.3** — Shared menu code

- **Changed:** the menu code shared with the sibling scripts is up to date. Nothing looks different here.

**2.24.2** — The settings stay in place

- **Fixed:** the settings stay where they opened in the chat when the page moves under them.

**2.24.1** — The settings open next to other scripts

- **Fixed:** with some other scripts or extensions on the page, the settings opened as an empty line.

**2.24.0** — The new look

- **Changed:** suggestions while typing are one strip of emotes above the message box, with the highlighted emote's name and provider under it. Left and Right move along it once an emote is highlighted.
- **Changed:** the picker's tab has plain sections: Favourites, Recently used, the channel's emotes and the global ones.
- **Changed:** an emote's right-click menu shows the emote, large, above the actions.
- **Changed:** settings are a menu that opens where Kick's chat settings were, with a way back to them.
- **Removed:** the provider buttons at the top of the picker's tab. Turn providers on and off in the settings.

Full history: [CHANGELOG.md](https://github.com/jakubn11/kick-third-party-emotes/blob/main/CHANGELOG.md)

## Features

- **Emotes from 7TV, BTTV and FFZ** rendered inline in chat, with each channel's own sets loaded automatically as you switch channels
- **Animated emotes** (GIF and animated WebP) — play always, only on hover, or never; with your system's *Reduce motion* setting on, 7TV and FFZ animated emotes show a still frame
- **Zero-width emotes** layered over the previous emote (7TV overlays and BTTV's `cvMask`, `SoSnowy`, `SantaHat` and similar)
- **Hover previews** — a large preview with the emote's name and provider (can be switched off)
- **Suggestions** while typing — one strip of emotes above the message box, favourites first, then your most-used emotes, with keyboard navigation
- **Favourites** — star emotes from the right-click menu; up to 100 are kept
- **Right-click menu** — the emote large, with favourite, copy name or image URL, its 7TV/BTTV/FFZ page, and the emote settings
- **7TV+ picker tab** inside Kick's emote picker: Favourites, Recently used, then 7TV, BetterTTV and FFZ, each in its colour, with search (closest names first) and **Load more** / **Show less** (40 at a time)
- **Settings** — a menu opened from Kick's chat settings: turn 7TV, BTTV or FFZ off, or only their global emotes, set how animated emotes play, resize emotes in chat (24, 28 or 36 px), turn suggestions or the large preview off, and clear your recently used emotes. Changes apply instantly and carry over to your other open Kick tabs. Everything the script shows follows the language Kick is shown in (28 languages, English otherwise)
- **Fast repeat visits** — emote sets are cached locally and refreshed in the background
- Emotes in chat look like Kick's own; suggestions, menus, the picker's tab and the settings match the other kick-* userscripts

## How to use

Open any Kick channel. Emotes load automatically and replace matching words in chat. Start typing an emote name to see suggestions:

| Key | Action |
|--------|--------|
| ↑ / ↓ | Move through suggestions (← / → too, once one is highlighted) |
| Tab | Insert the selected emote (the top match if none is selected) |
| Enter | Insert the highlighted emote, or send the message if nothing is highlighted |
| Esc | Close autocomplete |

Open Kick's emote picker and choose the **7TV+** tab to browse and search; the settings are under **Third-party emotes** in Kick's chat settings menu (the gear beside **Chat**) and **Emote settings** (in Kick's language) in your userscript manager's menu. Right-click any third-party emote for the context menu.

## Privacy & permissions

- `@grant GM_xmlhttpRequest` and `@grant GM.xmlHttpRequest` (the same function under Greasemonkey 4's name), used only to fetch emote lists from `api.betterttv.net`, `7tv.io` and `api.frankerfacez.com`, the three hosts in `@connect`. Those requests are sent without cookies.
- Emote images are ordinary page images, loaded only from `cdn.betterttv.net`, `cdn.7tv.app` and `cdn.frankerfacez.com`. They don't go through the grant.
- What the emote sites can see: like any site your browser loads something from, they get your IP address, and from the emote set asked for they can tell which channel you have open. Your chat messages and your Kick login are never sent to them.
- `@grant GM_registerMenuCommand`, used only to add **Emote settings** to your userscript manager's menu.
- Settings (`kte_v2_settings`), favourites (`kte_v2_favs`), emote usage counts (`kte_v2_usage`) and the emote-set cache (`kte_v5_*` keys) are kept in `localStorage` and never leave your machine. No analytics, no tracking.

## Compatibility

Developed and tested on **Safari** with the [Userscripts](https://apps.apple.com/app/userscripts/id1463298887) extension. Tampermonkey, Violentmonkey, ScriptCat and other managers should work too.

## Links

- Source code, changelog and issues: [github.com/jakubn11/kick-third-party-emotes](https://github.com/jakubn11/kick-third-party-emotes)
- What's new: [CHANGELOG.md](https://github.com/jakubn11/kick-third-party-emotes/blob/main/CHANGELOG.md)

Licensed under GPL-3.0.
