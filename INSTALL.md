# Kick Third-Party Emotes — Installation

Adds **BetterTTV**, **7TV**, and **FrankerFaceZ** emotes to Kick.com chat.

## Quick install

Open **[Kick Third-Party Emotes on Greasy Fork](https://greasyfork.org/scripts/578174-kick-third-party-emotes)** and use the install button if your userscript manager supports web installs.

If your manager does not catch Greasy Fork installs automatically, use the manual steps below.

## Safari (recommended)

Safari requires a userscript host app. **[Userscripts](https://apps.apple.com/app/userscripts/id1463298887)** (free, by Justin Wasack) is the recommended one.

1. Install **[Userscripts](https://apps.apple.com/app/userscripts/id1463298887)** from the Mac App Store.

2. Open Safari → **Settings** → **Extensions** → enable **Userscripts**.

3. Click the Userscripts toolbar icon and choose a folder to store your scripts  
   (e.g. `~/Documents/Userscripts`).

4. Copy `kick-third-party-emotes.user.js` into that folder — Userscripts picks it up automatically.

   Alternatively, click the Userscripts icon while on any page and use  
   **"Open Scripts Directory"** to locate the right folder.

## Other browsers (untested)

The script uses standard GM APIs (`GM_xmlhttpRequest`, or `GM.xmlHttpRequest` where a manager has only that name, plus `GM_registerMenuCommand` for an optional menu entry) and should work with any userscript manager that honours `@grant GM_xmlhttpRequest` and `@connect`. The grant is used only for the emote lists (`api.betterttv.net`, `7tv.io`, `api.frankerfacez.com`); emote images load as ordinary page images from the providers' CDNs. Without `GM_registerMenuCommand` (Greasemonkey 4, Safari's Userscripts) the settings panel opens from **Third-party emotes** in Kick's chat settings menu instead. Tested only on Safari + Userscripts; the rest are listed for reference.

**[Tampermonkey](https://www.tampermonkey.net)** (Chrome, Firefox, Edge, Safari, Opera):
1. Install the Tampermonkey extension for your browser.
2. Open the Tampermonkey dashboard → **Create a new script**.
3. Replace the default content with the contents of `kick-third-party-emotes.user.js` and save.

**[Violentmonkey](https://violentmonkey.github.io)** (Chrome, Firefox, Edge):
1. Install the Violentmonkey extension.
2. Click the Violentmonkey icon → **+** → **New script**.
3. Paste the contents of `kick-third-party-emotes.user.js` and save.

**[Greasemonkey](https://www.greasespot.net)**:
1. Install the Greasemonkey add-on from [addons.mozilla.org](https://addons.mozilla.org/firefox/addon/greasemonkey/).
2. Click the Greasemonkey icon → **New user script…**.
3. Fill in any name, click **OK**, then paste the contents of `kick-third-party-emotes.user.js` over the template and save.

Greasemonkey 4 documents the request API only under its new name, `GM.xmlHttpRequest`. Since 2.21.5 the script tries both names: the older `GM_xmlhttpRequest` first, then `GM.xmlHttpRequest`. This is still not tested in Greasemonkey. If no emotes load there (the console then shows `[KickEmotes] … failed:` lines, with `the userscript manager provides neither GM_xmlhttpRequest nor GM.xmlHttpRequest` when neither exists), use Violentmonkey or Tampermonkey in Firefox instead.

**[ScriptCat](https://scriptcat.org)** (Chrome, Firefox, Edge):
1. Install the ScriptCat extension.
2. Open the ScriptCat manager → **+** → **New script**.
3. Paste the contents of `kick-third-party-emotes.user.js` and save.

**Other managers** (e.g. AdGuard, Stay for Safari, Userscript Loader): the install flow is the same — create a new script in the manager's UI and paste the file contents. Auto-update via `@updateURL` works in any manager that honours that directive.

## How it works

| Source | Coverage |
|--------|----------|
| **BetterTTV** | ~65 global emotes + channel emotes from the streamer's Twitch account |
| **7TV** | ~45 global emotes + channel emotes (Kick account, Twitch as fallback) |
| **FrankerFaceZ** | ~10 global emotes + channel emotes from the streamer's Twitch room |

Global sets are each provider's small curated default; channel sets are where the hundreds of emotes come from. BetterTTV and FrankerFaceZ have no Kick support, so their channel emotes come from the Twitch account linked on the streamer's 7TV profile, or the Twitch channel with the same name.

- On every Kick channel page the script looks the channel up through Kick's own API, then fetches emotes from all three services.
- Chat messages are scanned as they arrive; any matching word is replaced with the emote image. When two sets use the same name, channel emotes win over global ones, and 7TV over BTTV over FFZ.
- Start typing an emote name in the chat input to get a strip of matching emotes above it — ↑/↓ (or ←/→ once one is highlighted) to move, Tab to insert, Enter to insert the highlighted one, Esc to close. Favourites rank first, then your most-used emotes.
- Hover over an emote to see a large preview with its name and source (the preview can be switched off in the settings); right-click it to favourite it, copy the name/image URL, or open its provider page.
- Favourited emotes get a ★, a **Favourites** group in the picker, and first place in autocomplete.
- Open Kick's emote picker and choose the **7TV+** tab to browse/search loaded third-party emotes; clicking one inserts its text code into chat, and right-clicking one opens the same menu as in chat. The bar on its side switches between Favourites, Recently used, the channel's emotes and the global ones, and opens the settings. The emote you point at is shown at the bottom, with a star to make it a favourite. A group shows 40 emotes to start with and offers **Load more** (and **Show less** to fold it back to 40). Search lists all matches together, names that start with your search first, and Enter adds the first one.
- With your system's **Reduce motion** setting on (macOS: System Settings → Accessibility → Display; Windows: Settings → Accessibility → Visual effects → Animation effects off), animated 7TV and FFZ emotes show a still frame in chat, autocomplete, previews and the picker, and switch live when you change it. BTTV has no still frames, so its animated emotes keep moving.
- **Third-party emotes** in Kick's chat settings menu (the gear beside **Chat**) opens the script's settings in the same place, with an arrow back; an emote's right-click menu and managers with a script menu (Tampermonkey, Violentmonkey, ScriptCat) also list them as **Emote settings** (in Kick's language). They turn 7TV, BTTV and FFZ on or off, and each one's global emotes, pick the emote size in chat, set animated emotes to *Always*, *On hover* or *Never*, show your recently used emotes with a button to clear them (once there are any), and switch suggestions and the large hover preview on or off. Changes apply immediately, including to messages already on screen, and are remembered locally.
- Navigating between channels reloads the channel-specific emote sets automatically. Kick's popout chat (`/popout/<channel>/chat`) is supported too.

## Updating

The userscript metadata includes `@updateURL` and `@downloadURL` pointing at the `kick-third-party-emotes.user.js` attached to the latest GitHub release — not at the `main` branch, so only published releases reach you. Most managers (Tampermonkey, Violentmonkey, Greasemonkey, ScriptCat, or other) honour these and auto-update when a release with a newer `@version` is published. Greasemonkey uses a longer default check interval (set in its preferences). **Safari's Userscripts extension is the exception** — it runs from a local folder and does not fetch `@updateURL`, so you must re-copy the latest `kick-third-party-emotes.user.js` into your scripts folder to update. To update manually in any manager, replace `kick-third-party-emotes.user.js` with the new version.

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| An amber **Kick changed something** warning shows in the settings | Kick changed part of its page and the script can't find what the note names. The rest keeps working. Update the script; if you're on the newest version, open an issue. |
| No emotes appear | Open your browser's DevTools → Console on kick.com and look for `[KickEmotes]` log lines — the first is `[KickEmotes] v<version> active` (in Kick's language when Kick isn't in English). If missing, check the extension is enabled for kick.com. |
| Emotes from one provider are missing | That provider may be switched off — check **Providers** in the settings. |
| Global emotes are missing | That provider's global set may be off — check **Global emotes** in the settings. |
| No autocomplete popup | It may be switched off — check **Suggest emotes while typing** in the settings. |
| No autocomplete popup after switching to another channel, until a reload | Update to **2.23.1+** — Kick keeps the channel you came from hidden in the page, and the script watched its message box. |
| Emotes appear for global but not channel | The streamer may not have BTTV/7TV/FFZ set up for their channel. BTTV and FFZ only find a channel through a Twitch account linked on the streamer's 7TV profile, or a Twitch channel with the same name. A `[KickEmotes] … failed:` line in the console means a provider was unreachable; it is retried after 5, 15 and 45 seconds, and again on the next page load. A line starting `7TV lookup failed` on a BTTV or FFZ channel set means 7TV couldn't be asked for the streamer's Twitch account and no same-named Twitch channel had emotes; it is retried the same way. |
| 7TV+ tab missing | Close and reopen Kick's native emote picker after the `[KickEmotes] Ready` log appears. |
| Console says `[KickEmotes] … is standing down` | Two copies of the script are installed — typically a manual copy next to the Greasy Fork or auto-updating one, or two managers both enabled for kick.com. The second copy stopped itself and the first is running normally; remove the duplicate. |
| Images broken after Kick update | Kick may have changed their chat DOM class names. Open an issue with the new class names found in the browser inspector. |
| The rows in the settings panel sit further from the right edge than the left | Update to **2.14.1+** — the scrollbar took its width from the right side of the content whenever the panel had to scroll. |
| The emotes in the **7TV+** tab leave an empty strip on the right | Update to **2.14.2+** — each emote had a fixed width, so whatever width a row couldn't fit another emote into was left over on the right. The columns now stretch to fill the row. |
| A provider group in the **7TV+** tab folds back to 40 emotes after starring one | Update to **2.15.1+** — starring an emote, a background refresh or an emote sent from another Kick tab rebuilt the tab from scratch. Groups now keep however many emotes you had loaded. |
| The grey line under the emote picker's tabs stops before the **7TV+** tab | Update to **2.15.3+** — Kick draws that line to the strip's visible width, so it ended early whenever the strip scrolled sideways. |
| Kick's emote picker closes when you pick an item from an emote's right-click menu | Update to **2.15.5+** — the menu sits outside the picker, and Kick closed the picker on any click outside it. |
| Pressing Enter on a highlighted suggestion sends what you typed instead of the emote | Update to **2.15.7+** — Kick's chat box saw Enter before the script did. |
| Tab or Enter on the first word of a message leaves the word as typed | Update to **2.15.7+** — Kick's chat box reverted the replacement when the word was the only text in it. |
| Pressing Esc to close an emote's right-click menu also leaves theatre mode | Update to **2.15.8+** — the key went on to Kick after closing the menu. |
