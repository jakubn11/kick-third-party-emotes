# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed
- `docs/implementation-notes.md`, the long form of `AGENTS.md`, describes the current code again: what it said about parts that are gone (cards, toasts, the old settings panels and buttons) is out.
- `DESIGN.md` describes the stream info in Kick Fullscreen Chat 0.38.1: one row with the same gap between all its parts, no dots, and a green icon for each.

## [2.25.0] - 2026-12-31

### Changed
- **The settings open as a window in the middle of the stream** instead of over the chat. In fullscreen too.
- **A new look, based on the original one.** Menus are dark cards again, with a box for each subject, white titles, green icons and a green outline on what you chose.
- **The settings are one page**, with the providers as buttons in their colours. Recently used still has a page of its own.
- **Suggestions, the preview and the right-click menu** are cards in the same style, with green icons in the menu.
- **The emote picker's tab is sorted by provider again.** Under Favourites and Recently used come 7TV, BetterTTV and FFZ, each in a box with a dot in its colour, and with the channel's and the global emotes together.
- **Load more** and **Show less** are buttons with a plus and a minus again, in the style of the settings menus.
- The script's `@author` is now the GitHub username, `jakubn11`.
- The Greasy Fork page says what the emote sites can see: your IP address and which channel you have open.

### Fixed
- **Closing the settings from the keyboard** puts the focus back on the chat's gear instead of losing it.
- **Less work in a busy chat.** The script looked through the whole page for the emote picker on every new message. It now does so at most twice a second.
- **Emotes in the picker no longer stay blank.** The limit on loaded pictures was smaller than what fits on screen, and a picture it had dropped didn't come back when you scrolled to it.
- **An emote picked in the picker goes where your text cursor was.** It landed in front of what you had already typed.

## [2.24.3] - 2026-12-24

### Changed
- The menu code all five scripts share can now show pictures, bars and a strip of steps, which the other four use. Nothing looks different here.

## [2.24.2] - 2026-12-24

### Fixed
- **The settings stay where their place in the chat is** when the page moves under them. The menu code all five scripts share now follows what it opened from.

## [2.24.1] - 2026-12-23

### Fixed
- **Emote settings, the strip of suggestions and the names beside emotes** no longer break when another script or extension is on the page. Some of them replace the browser's own `append()` with one that fails on plain words, so building the menu stopped halfway. The words now go in as text nodes.

## [2.24.0] - 2026-12-23

### Changed
- **Emotes look like Kick's own.** Suggestions while typing are one strip of emotes above the message box, with the highlighted emote's name, provider and key under it. Left and Right move along it once an emote is highlighted; Up, Down, Tab, Enter and Esc work as before.
- **Settings are a menu** instead of a card, opened where Kick's chat settings were, with a way back to them and a page each for the providers, the global emotes, the size, the animation and the emotes you used recently.
- **The emote picker's tab has plain sections**: Favourites, Recently used, the channel's emotes and the global ones, each named with its providers.
- **An emote's right-click menu shows the emote**, large, with its name and provider above the actions, each with an icon.
- **The row in Kick's chat settings** looks like Kick's own, with the script's icon in green. The providers' own colours are gone.
- **One modern look for all five scripts:** flat, almost black panels with round corners, options side by side in a track, and green as the only accent. The chosen option is green on a soft green tint; switches and sliders are full green.
- **Design spec** rewritten for the new look, in all five kick-* scripts. The code they share (the bar button, the notice, the menu) is pasted into each one, and `test/family-style.js` fails when the copies differ.

### Removed
- The provider buttons at the top of the picker's tab. Providers are turned on and off in the settings.

## [2.23.3] - 2026-12-22

### Changed
- **Section titles in the settings are bigger and bold, with a line above each section.** They were smaller than the settings under them. The panel's own title grew a step with them.
- **A click on a switch's words flips it too**, not only a click on the switch itself, as in kick-fullscreen-chat.
- **Design spec** says what shipped since the new look: see-through panels over the stream, no blur behind settings in fullscreen, cards that stay until closed, clickable names and the blue of deleted messages.

### Fixed
- Screen readers hear which group a provider button belongs to; the providers and the global emotes have the same three.

## [2.23.2] - 2026-12-22

### Fixed
- **The settings no longer blur the stream in fullscreen.** The video stays sharp and undimmed behind them. In the normal page the background is still dimmed.

## [2.23.1] - 2026-12-22

### Fixed
- **Autocomplete works again after you switch channels.** Kick now keeps the channel you came from hidden in the page, and the script took its old message box for the current one, so no suggestions appeared until a reload.

### Changed
- **Design spec:** the note on the cards' Mark watched button gives the floating button's real height, 40px.
- The README lists **Emote settings** in the right-click menu.

## [2.23.0] - 2026-12-22

### Added
- **The settings say so when Kick changed something.** The script checks that it can still read chat messages, look up the channel, and place its picker tab, settings row and suggestions. If one stays broken for 20 seconds, an amber **Kick changed something** warning at the top of the settings names it. A closed picker, a quiet chat, a signed-out page or an outage doesn't trigger it. Nothing is stored or sent.
- **Emote settings in the right-click menu.** Right-click any third-party emote to open the settings, a second way in should Kick rebuild its chat settings menu again.

### Changed
- **Emotes depend less on Kick's names.** Renamed chat messages, a renamed emote picker and a chat settings menu without its arrow icons are each found a second way, and the channel is looked up through Kick's older endpoint when the newer one fails.

### Fixed
- **Your saved channel emotes survive a change to Kick's channel lookup.** If Kick moved that address, every channel would have looked like one without emotes, and the empty answer would have replaced the cached sets.

## [2.22.2] - 2026-12-22

### Fixed
- **The settings scrollbar stays out of the rounded corners.** It ran the card's full height, so its ends poked into the curve.

## [2.22.1] - 2026-12-22

### Changed
- **Section titles in the settings are easy to tell from the settings.** Both were white and the same size, told apart only by weight. The titles are now smaller and grey, in every kick-* script with a settings card.

## [2.22.0] - 2026-12-21

### Changed
- **The script follows Kick's new design.** The settings panel, the autocomplete, the emote menu, the tooltip and the 7TV+ tab's buttons take Kick's new greys, rounder corners and larger text. Emote size and animation mode are switchers, as in Kick's own chat settings, and hover is Kick's soft white instead of green. The **Third-party emotes** row in Kick's chat settings looks like Kick's rows, with a green icon tile, and the autocomplete suggestion you reach with the arrow keys has a green bar beside it.
- `DESIGN.md` describes the new look, and `test/family-style.js` now also checks corner sizes, the smallest text size, the font and the focus ring.

## [2.21.15] - 2026-12-21

### Changed
- **The 7TV+ tab lines up with Kick's redesigned emote picker.** Emotes start at the same left edge as Kick's, cells have Kick's new `12px` corners, tabs sit Kick's `4px` apart, and muted text uses Kick's new, lighter grey (`#a9adb5`; the old `#71717a` was too faint on the new panel).

### Fixed
- **Tab no longer completes an emote Kick replaces.** Typing `Cla` put 7TV's `Clap` first, so Tab inserted it and Kick's editor swapped it for Kick's own `Clap`. A name Kick's emotes use (the *→ Kick* rows) now goes after every other match (`acSearch()`, tested in `test/kick-clash.test.js`). Found in the live review on 2026-12-21.
- **The autocomplete hint no longer says Enter selects.** It read *Tab/Enter select*, but Enter completes only a row picked with the arrow keys and otherwise lets Kick send. The hint now reads *↑↓ navigate · Tab select · Esc close*, in every language.
- **No second line under the picker's tabs.** Kick's December 2026 redesign replaced the grey track under the tabs with a border, so the track the script draws for the old design showed up as an extra line. It is now drawn only in the old design.
- **Keyboard focus is visible in the 7TV+ tab.** The provider chips, emotes, **Load more** and **Show less** dropped the browser's focus outline without showing the family focus ring.
- The settings panel's recently used emotes no longer light up on hover: they aren't buttons.
- `test/fetch-retry.test.js` passes again: `init()` gained two calls in 2.21.14 that the test didn't stub.

## [2.21.14] - 2026-12-19

### Changed
- **Autocomplete opens above Kick's quick-emotes strip.** Kick's redesign added a row of quick emotes above the chat input while it has focus, and the suggestions popup covered the middle of it. It now opens above any such strip right over the input (`AC_ABOVE_INPUT_SELECTORS`, `acAnchorTop()`). Checked live on 2026-12-19.
- **Autocomplete marks emotes Kick will replace with its own.** Kick's chat editor turns a typed name of one of its own emotes (its Global and Emojis sets and the channel's set) into Kick's emote, so picking 7TV's `EZ` or `Clap` sent Kick's. Such rows are now dimmed and marked *→ Kick*. The names come from Kick's same-origin `/emotes/<slug>`, once per channel, leaving out subscriber-only emotes; if that request fails, nothing is marked (`kickEmoteNamesFrom()`, tested in `test/kick-clash.test.js`). Checked live on 2026-12-19.

### Fixed
- **The "Third-party emotes" row is back in Kick's chat settings.** Kick's December 2026 redesign rebuilt the menu: it lost its `#chat-settings-panel` id and its list rows became buttons, so the row was never added and the settings panel could only be opened from the userscript manager's menu (where it has one). The menu is now found as the dialog in the chat footer that holds Kick's chevron rows, with the old id kept as a fallback, and the row is cloned from the new buttons: the leading icon becomes the green tile, the chevron and Identity's unread dot are left off. The shared *Family rows* block now names no tag (`:is(#chat-settings-panel, [role="dialog"]) [data-kick-family-row]`, border-box) and goes to kick-chat-utils word for word. Checked live on 2026-12-19.
- **Searching in the picker filters the 7TV+ tab again.** The redesign also took the picker search box's `#search-emotes-input` id, so typing a search left every group unfiltered. It is now found by `input[type="search"]` as well (`PICKER_SEARCH_SELECTORS`). Checked live on 2026-12-19.

## [2.21.13] - 2026-12-14

### Added

- `bump-version.sh x.y.z` cuts a release: it refuses on uncommitted changes or an empty `[Unreleased]`, moves those entries under `## [x.y.z] - <date>`, sets the version in `@version` and `VERSION`, runs `test/run.sh`, and only then commits `Release x.y.z` and creates the annotated tag. It pushes nothing and puts every file back if a check fails. The version now changes only in that commit; entries collect under `[Unreleased]`

## [2.21.12] - 2026-12-13

### Removed
- **A CSS rule that never applied.** `.kte-menu-item:first-child` was meant to round the emote menu's top row, but the menu's first child is its header, so no row ever matched. Removed, with its comment corrected. Nothing looks different.

## [2.21.11] - 2026-12-13

### Fixed
- **"Emotes loading…" is read out.** The 7TV+ tab's loading message was marked for screen readers but appeared with its words already in it, and a live region that arrives filled is usually not announced. It now goes in empty and gets its words a tenth of a second later (`pickerEmptyNode()`, tested in `test/picker-empty.test.js`).

## [2.21.10] - 2026-12-13

### Changed
- **The settings panel's header says what applies.** Under the title, a status line shows how many providers are on, in green, then how animated emotes play right now ("3 providers · Always"; Never while your system's *Reduce motion* is on). It follows every change. The other kick-* cards have the same line.
- **The panel's groups are in the family order:** Providers, Emote size in chat, Animated emotes, Global emotes, Recently used, then Options. Emote size moved up from fourth to second, Global emotes down from second to fourth, and Options to the end, after Recently used.
- **Clear recently used follows the family's one rule for destructive actions.** It is shown only when there is something to clear (it used to sit there greyed out), last in its group and full width. The first click still arms it into Confirm clear beside a Cancel button; Cancel, Esc or closing the panel disarms it.
- **Nothing remembered yet** is the family empty state: centred in the Recently used group where the emotes would be, instead of a note under the label. The 7TV+ tab's empty and loading messages take the same layout in Kick's grey, and "Emotes loading…" is announced to screen readers.
- **The right-click menu works like the family rows.** Its rows run to the menu's edges, the top and bottom row take its rounded corners, and the keyboard focus shows a green ring inside the row (it showed only the hover tint).
- **One hover for every chip.** Chips, Show less and the Recently used emotes in the panel hover with the family's green tint instead of a lighter grey; an enabled 7TV, BTTV or FFZ chip hovers a touch quieter, like every selected chip. Chip colours fade over .15s, as elsewhere in the family.
- **New icon.** `icon.svg` is the winking face drawn as a green line on the family's 108px grid, and the panel's header mark and the tile on the chat settings row draw the same line.
- **Quieter details, one step each.** Section labels, notes and the autocomplete hint are a little brighter (`rgba(255,255,255,.45)`, readable at 4.5:1), the off switch has a clearer border, and a few borders and tints moved to the family's shared steps. The Third-party emotes row in Kick's chat settings menu no longer has extra space at the top and bottom of its card, so a hovered row looks centred.
- The autocomplete names and the menu header set their own line height (`600 13px/1.2`), and menu rows `line-height: 1`, instead of inheriting Kick's.
- **Small colour steps.** The tooltip's `·` separator is brighter (white `.45` instead of `.25`), the Recently used tiles' resting fill is a touch lighter (`.05` instead of `.04`, like a chip), the disc behind Show less's minus is `.72` instead of `.7`, and the shadow under picker labels is `.85` black instead of `.9`. The test now checks every alpha against DESIGN.md.

## [2.21.9] - 2026-12-13

### Fixed
- **Moving to another page of the same channel releases a closed emote picker's images.** Since 2.21.6, going from a channel to its videos or about page keeps the emotes instead of reloading them. When Kick removed the open picker with the old page, its loaded emote images stayed in memory, which a channel change has always released. They are now released in both cases. Covered by checks in `test/routing.test.js`.

## [2.21.8] - 2026-12-12

### Fixed
- **A 7TV, BTTV or FFZ request that never answers no longer leaves the picker on "Loading…".** Since 2.21.6 the emote lists are fetched without cookies, and Tampermonkey does such a request in a way that ignores its time limit. A provider that never answered then left its emotes, and the picker, waiting for good, and no retry ever started. The script now gives up on a request itself after 16 seconds and retries it as it does any other failure. Found from Tampermonkey's documentation, not seen happen; covered by checks in `test/fetch-retry.test.js`.

## [2.21.7] - 2026-12-12

### Fixed
- **Moving to another page of the same channel gives failed emote sources another go again.** Since 2.21.6 such a page keeps the loaded emotes instead of reloading everything, but that reload was also what tried again a provider the script had given up on (after three retries, for example while 7TV was down), a guessed BTTV or FFZ set, and a stale set whose refresh failed. Those stayed until you switched channel or reloaded. Now just those providers are loaded again when you move to another page of the channel; the emotes that loaded fine stay as they are. Checked with stubbed fetches in the tests, not during a real outage.

## [2.21.6] - 2026-12-12

### Changed
- **Emote lists are fetched without your cookies.** The BTTV, 7TV and FFZ APIs are public, but the userscript manager sent along any cookies you have for `7tv.io`, `betterttv.net` or `frankerfacez.com`. Requests now go out anonymously (`anonymous: true`), so nothing ties the lookups to a provider account. Managers without the option ignore it.
- **Moving between pages of the same channel keeps the emotes.** Going from a channel to its videos or about page, or to one of its VODs, tore everything down and reloaded every provider, so chat showed plain text codes for at least 300 ms and the picker was reset. A page of the same channel now keeps the loaded emotes; only the tooltip, the emote menu and the autocomplete popup close, and chat is refreshed.

### Fixed
- **Autocomplete waits for an input method to finish.** While typing Japanese, Korean or Chinese with an IME, the romaji or pinyin being composed could open the emote popup, and the popup then took the arrow keys, Enter and Tab the IME uses to pick a candidate. Nothing is suggested while composing, those keys go to the IME, and the committed text is checked once composition ends. Not yet tried with a real IME.

## [2.21.5] - 2026-12-12

### Fixed
- **A 7TV hiccup no longer costs a channel its BTTV and FFZ emotes.** BTTV and FFZ find a streamer's Twitch account through 7TV, and fall back to a Twitch channel with the same name as the Kick one. When 7TV failed to answer, the script treated that as "no linked account": for a streamer whose Kick name differs from their Twitch name it then found nothing, saved "no emotes" and dropped the set it already had for 15 minutes, or, if the name belonged to someone else on Twitch, saved that person's emotes for hours. Now, when 7TV can't be asked, a same-named channel's emotes are still shown but never saved, and never replace a saved set; finding nothing counts as a failure, which is retried after 5, 15 and 45 seconds like any other. Reproduced and checked offline with simulated provider answers, not during a real 7TV outage.
- **The tooltip no longer stays behind when the 7TV+ tab redraws.** With the pointer resting on an emote in the picker, a redraw (a provider finishing a refresh, an emote sent from another Kick tab) removed the emote and left its tooltip on screen. The settings panel already handled this. Checked in the test suite, not on live Kick.
- **Kick's emote tab gets its underline back after a visit to 7TV+.** Choosing the 7TV+ tab takes the highlight off Kick's tab; clicking that same Kick tab again showed its emotes with no tab highlighted, because Kick only redraws the highlight when its active tab changes. The script now puts back the highlight it removed, unless Kick has highlighted another tab itself. Found by reading the code and checked against a stand-in for Kick's tabs; not yet checked on live Kick.
- **An emote called `__proto__` keeps its usage count**, and one with `$&` in its name no longer garbles its picker button's screen-reader label.

### Changed
- **Three fewer hosts in the permission list.** `@connect` no longer names `cdn.betterttv.net`, `cdn.7tv.app` and `cdn.frankerfacez.com`. Emote images load as ordinary page images and never went through the userscript manager's request permission; only the three emote-list hosts do (`api.betterttv.net`, `7tv.io`, `api.frankerfacez.com`). Which images may load is unchanged.
- **Greasemonkey 4: the script now also tries `GM.xmlHttpRequest`**, the only name Greasemonkey 4 documents for the request function, when `GM_xmlhttpRequest` isn't there (`@grant GM.xmlHttpRequest` is new in the header). With neither, each provider fails with a line that says so instead of a `ReferenceError`. Still not tested in Greasemonkey.

## [2.21.4] - 2026-11-29

### Fixed
- **Words no longer split mid-word.** The emote picker tab (Load more, Show less, section headers), autocomplete, tooltip, settings panel and chat-settings row inherited Kick's `word-break: break-all` from the panels they sit in, so a label short of room broke inside a word (Czech "Načíst d / alší"). They now wrap only between words. A label that runs short of room now moves to the next row whole.

## [2.21.3] - 2026-11-28

### Fixed
- **Tab stays inside the settings panel.** Tab on its last control wraps back to the first, Shift+Tab on the first wraps to the last, and Tab from elsewhere moves into the panel, so keyboard focus no longer wanders off to the page behind the backdrop.

## [2.21.2] - 2026-11-28

### Fixed
- **The settings panel's close button uses the script's own tooltip.** It showed the browser's plain tooltip; it now shows the same dark tooltip as the script's other controls.
- **Reduced motion in the emote picker.** With *reduce motion* switched on in your system, the provider row at the top of the 7TV+ tab now fades in place as the grid scrolls instead of sliding up.

## [2.21.1] - 2026-11-28

### Fixed
- **The Third-party emotes row's hover matches the family buttons.** Kick's own grey hover still sat under the row's green tint in the chat settings menu, so on hover the row turned a lighter grey-green than the other kick-* buttons. The row now drops Kick's hover styling and shows only the family's green tint over the dark card.

## [2.21.0] - 2026-11-27

### Added
- **Ukrainian.** Kick offers Ukrainian, and until now the script showed English there; it now has its own Ukrainian text — the chat settings row, the settings panel, the 7TV+ picker tab, the right-click menu, autocomplete, the manager-menu entry and the console, so it covers all 28 of Kick's languages.

## [2.20.0] - 2026-11-27

### Added
- **The console and the manager menu speak Kick's language.** The start-up line, the warning a duplicate copy gives, and the status lines (*Loading emotes for /channel…*, *Ready – 1234 emotes*, the retry and give-up lines, *Autocomplete attached*) now follow the language Kick is shown in, for the same 28 languages as the rest of the script, and English otherwise. So does the **Emote settings** entry in your userscript manager's menu (*Nastavení emotů* in Czech), in the language Kick was in when the page loaded. A provider's *failed* line stays English, for bug reports; provider and channel names stay as they are.

## [2.19.0] - 2026-11-27

### Added
- **The right-click menu and autocomplete speak Kick's language.** The emote menu's *Add to favourites* / *Remove from favourites*, *Copy name*, *Copy image URL* and *Open on 7TV/BTTV/FFZ*, and the autocomplete's heading and key hint, now follow the language Kick is shown in, for the same 28 languages as the rest of the script, and English otherwise. The hint keeps the key names as they are on the keyboard (↑↓, Tab/Enter, Esc). With this, everything the script shows is translated; provider names and emote names stay as they are.

## [2.18.0] - 2026-11-27

### Added
- **The 7TV+ picker tab speaks Kick's language.** The Favourites and Recently used headings, **Load more** / **Show less** and the *Showing 40 of 120* count, the empty-tab messages, the provider chips' and the tab's tooltips, and the screen-reader labels now follow the language Kick is shown in, for the same 28 languages as the settings row and panel, and English otherwise. Provider names stay as they are. The tab picks up a language change the next time it's built (opening the picker, or a search). The autocomplete and the right-click menu stay in English.

## [2.17.0] - 2026-11-27

### Added
- **The emote settings panel speaks Kick's language.** Every group title, chip, switch, note and button in the settings panel now follows the language Kick is shown in, for the same 28 languages as the menu row, and English otherwise. Provider names (7TV, BTTV, FFZ) stay as they are, and the count of remembered emotes is worded so no plural forms are needed. The panel picks up a language change the next time it redraws. The emote picker, the autocomplete and the right-click menu stay in English.

### Changed
- **The panel's title and close button.** The dialog is now named like its title and the menu row (*Third-party emotes*), and the close button is labelled "Close" in Kick's language, with a tooltip.

### Fixed
- **Changelog heading.** The heading of 2.15.13 in this file had lost its version number.

## [2.16.0] - 2026-11-27

### Added
- **The menu row speaks Kick's language.** The **Third-party emotes** row in Kick's chat settings menu now uses the language Kick is shown in, for all 28 languages Kick offers (*Emoty třetích stran* in Czech, *Drittanbieter-Emotes* in German, …), and English otherwise. It follows a language change straight away. The settings panel itself is still in English.

## [2.15.13] - 2026-11-27

### Changed
- **Development checks only, no change for users.** `test/run.sh` now fails when a test file throws partway through. Before, a crash after some checks had passed still ended in *all tests passed*. It also runs `test/family-style.js`, which fails if the script uses a colour outside the kick-* palette, or if the menu row's shared styling stops matching kick-chat-utils' copy. The script only gained a marker comment that ends that shared block.

## [2.15.12] - 2026-11-27

### Changed
- **Hover on the add-on menu rows is the kick-* green, not Kick's grey.** Hovering **Third-party emotes** (or kick-chat-utils' **Moderation history**) in Kick's chat settings menu showed Kick's own grey hover with a green tint on top. The row now paints the same green-over-dark hover as the other kick-* buttons, and Kick's hover is cleared wherever Kick puts it.

## [2.15.11] - 2026-11-27

### Changed
- **The add-on rows in Kick's chat settings menu sit on their own card.** **Third-party emotes** (and kick-chat-utils' **Moderation history**, when installed) now share a dark card with a hairline border, set a little apart from Kick's rows, instead of sitting on Kick's background under a divider. That also removes the divider that bent up at its ends.

## [2.15.10] - 2026-11-27

### Changed
- **The "Third-party emotes" row in Kick's chat settings menu now looks like the script's own UI.** It stays in the same place, but instead of passing for one of Kick's rows it gets the family look: a thin divider sets it apart from Kick's rows, its icon sits in the same green tile as the settings panel's header, and hovering or tabbing to it lights it green. kick-chat-utils' **Moderation history** row gets the identical treatment, so the two read as one group of add-ons.

## [2.15.9] - 2026-11-26

### Fixed
- **The "Third-party emotes" row shows up in a chat settings menu that was already open when the script started.** The row was only added when Kick's menu changed, so a menu left open while the script loaded late went without it until you visited a sub-page or reopened it. The script now adds the row once at startup too. Checked live on Kick: with the menu opened before the script loaded, the row appears straight away, only once, and opens the settings panel as usual.

## [2.15.8] - 2026-11-26

### Fixed
- **Esc on the emote menu no longer leaves theatre mode.** Closing the right-click menu with Esc also passed the key on to Kick, which took the player out of theatre mode. The menu now keeps the key, as the settings panel already did. Checked live in theatre mode on Kick.

## [2.15.7] - 2026-11-26

### Fixed
- **Picking a suggestion with Enter no longer sends the half-typed message.** Kick's chat box handles Enter in its own listener on the box itself, which ran before the script's, so with a suggestion highlighted, Enter could send what you had typed (`kek`) instead of inserting the emote (`KEKW`). The script now takes Tab, Enter, the arrow keys and Esc before Kick sees them, but only while the suggestions are open. Enter with nothing highlighted still sends. Reproduced on a stand-in chat box whose own Enter listener sends: 2.15.5 sent `hi lu`, and this version inserts `LuL`.
- **Autocomplete works on the first word of a message.** Completing a word at the very start of the chat box (`lo` → `LOL`) left the word as typed, while still counting the emote as used. Kick's chat box reverts an edit that swaps out its whole text node, which replacing the only word did. The word's first character now stays put during the replacement and is swapped in a second step. Checked live on Kick with Tab and arrow keys: `lo`, `kek` and `KEK` at the start, and `hi lo` mid-message, all complete, and typing straight afterwards continues after the emote.

## [2.15.6] - 2026-11-26

### Fixed
- **The settings panel keeps keyboard focus.** Every change rebuilds the panel, which removed the button you had just pressed, so focus fell to the page behind it and the next Tab left the panel. The same button now takes focus back, and the panel keeps its scroll position. Once **Cancel** or a now-disabled **Clear recently used** is gone, focus moves to the Clear button or to Close. Checked with the keyboard on a test page: picking a size, flipping a switch, and arming, cancelling and confirming Clear all keep focus in the panel.
- **Other Kick tabs no longer rebuild the open settings panel for unrelated changes.** It rebuilt whenever another tab wrote anything to storage, Kick's own keys and the emote caches included, which dropped focus and could leave a Recently used emote's tooltip stuck. It now rebuilds only when settings, recently used or favourites change.

## [2.15.5] - 2026-11-10

### Fixed
- **Using the right-click menu no longer closes Kick's emote picker.** The menu sits outside the picker, and Kick closes the picker on any click outside it, so choosing **Add to favourites** (or any other item) on a picker emote shut the picker. Clicks on the menu are now kept from reaching Kick, and the chat input keeps focus. Checked against a test page with the usual kinds of close-on-outside-click listeners: without the fix the click closes it, with the fix it stays open and the item still runs.

## [2.15.4] - 2026-11-10

### Changed
- **Picker search puts the closest names first.** Within each provider, an exact match now comes first, then names that start with what you typed, then names that only contain it — the same order autocomplete uses. Searching `pog` lists `Pog` and `POGGERS` before `AYAYApog`. Without a search, groups stay alphabetical.

### Fixed
- **The 7TV+ tab's backup underline uses Kick's current green.** When the script can't copy one of Kick's tabs and builds its own, the active underline used a class Kick has since renamed (`bg-green-500` → `bg-kick-voltGreen-150`), so it could show no underline at all.

## [2.15.3] - 2026-11-10

### Fixed
- **The grey line under the emote picker's tabs reaches the 7TV+ tab.** Kick draws that line to the visible width of the tab strip, so when the strip had to scroll sideways it ended before the last tab, which is ours. The line now runs under every tab, scrolled or not, and the tabs still shrink to fit before the strip starts scrolling. Checked against a copy of Kick's tab strip at 300px with 4, 6 and 10 tabs.

## [2.15.2] - 2026-11-10

### Fixed
- **Show less is the same size as Load more.** Load more's plus disc made it 32px tall while Show less was a 28px text button; Show less now has a matching minus disc, in grey so green stays on Load more. On a narrow picker the two buttons wrap together under the "Showing … of …" line instead of Show less dropping onto a line of its own. Measured at 280, 340 and 380px footer widths: both 32px, always on one row.

## [2.15.1] - 2026-11-10

### Fixed
- **Expanded picker groups stay expanded.** Starring or unstarring an emote, a channel's emotes refreshing in the background, or inserting an emote in another Kick tab rebuilt the 7TV+ tab and folded every group back to 40, leaving the view scrolled somewhere unrelated. Each group now keeps however many emotes you had loaded. A new channel or a new search still starts every group at 40.

## [2.15.0] - 2026-11-10

### Added
- **Show less in the emote picker.** Once you've clicked **Load more** in a provider group, a **Show less** button appears beside it and folds the group back to its first 40 emotes, keeping the button in view so you aren't left scrolled into the next group. The emotes it hides are unloaded, so a long browse doesn't keep their images in memory.

## [2.14.4] - 2026-11-08

### Changed
- **The picker's provider filter blends into the picker.** Its card used the near-black background of the floating popups, which looked like a dark hole on Kick's grey emote panel. It now has the same faint raised surface and softer border as the groups in the settings panel. The card still hides as soon as the emote grid scrolls, so emotes never show through it.

## [2.14.3] - 2026-11-08

### Changed
- **The picker's provider filter fills its card.** The 7TV, BTTV and FFZ chips now split the row into three equal columns, like the chips in the settings panel, instead of sitting at the left with empty space to their right. The card's inset is the same 6px on every side, and its corners stay concentric with the chips'.

### Fixed
- **A keyboard-focused provider chip keeps its brand colour.** Tabbing onto an enabled 7TV, BTTV or FFZ chip turned it the generic green; it now gets the same brighter brand tint as on hover.

## [2.14.2] - 2026-11-08

### Fixed
- **The emote picker's rows reach the right edge.** Each emote button was a fixed 38px, so whatever width a row couldn't fit another emote into (up to a whole slot) was left as a gap on the right. The columns now stretch to share the full width, the way Kick's own emote tabs do, and as many fit as before. Measured in headless Chrome at 300, 340, 360 and 397px panel widths: 0px left over on the right at each.

## [2.14.1] - 2026-11-06

### Fixed
- **The settings panel's contents sat to the left whenever the panel had to scroll.** The panel is ~765px tall and caps at `76vh`, so it scrolls on anything shorter than about 1007px. Its 8px scrollbar then took its width from the right side of the content only, leaving 17px of inset on the left and 25px on the right. The panel now always reserves the transparent scrollbar track and takes its width back out of the right padding, so both insets are 17px and the content is 346px wide whether the panel scrolls or not. Measured in WebKit at 1440×600, 1440×900 and 1920×1400. Browsers without `::-webkit-scrollbar` (Firefox) keep the old behaviour, since their scrollbar's width isn't known.

## [2.14.0] - 2026-11-03

### Added
- **The settings panel shows your recently used emotes.** The *Recently used* section lists the same emotes as the picker's *Recently used* row (up to 16, newest first, with a ★ on favourites), so you can see what **Clear recently used** would forget. Hovering one shows its usual preview, and animated ones play as they do in chat.

## [2.13.1] - 2026-11-03

### Fixed
- **The settings panel's Clear recently used button stays inside its section in Safari.** The section could come out a line short of its text, leaving the button hanging over its bottom edge; the panel's sections now always grow to fit what they hold.

## [2.13.0] - 2026-11-03

### Added
- **A settings panel.** Open it from **Third-party emotes** in Kick's own chat settings menu (the gear beside **Chat**, shown to signed-in viewers), or from your userscript manager's menu (**Emote settings**; Safari's Userscripts extension has no menu, so use Kick's). Changes apply straight away, to messages already on screen too.
- **Global emotes on or off, per provider.** Turn off a provider's global set to keep only the streamer's own emotes, so global emotes stop turning ordinary words in chat into images.
- **Animated emotes: Always, On hover or Never.** *On hover* shows 7TV and FFZ emotes on their still frame until the pointer is on them, zero-width overlays included; *Never* keeps them still, in the hover preview and the picker too. BTTV serves no still frames, so its animated emotes move in every mode. The system's *Reduce motion* setting still wins over *Always* and *On hover*.
- **Autocomplete on or off.** With it off, Tab and Enter in the chat input go straight to Kick.
- **Emote size in chat: Small, Medium or Large** (24, 28 or 36 px; Medium is the size until now). Zero-width overlays follow, and emotes already on screen resize straight away.
- **Large preview on hover, on or off.** Off, hovering an emote shows just its name and provider.
- **Clear recently used.** Empties the picker's *Recently used* section and the usage ranking in autocomplete, after a second click to confirm. Favourites are kept.
- The script now asks for `GM_registerMenuCommand`, used only for the menu entry above.

### Changed
- `kte_v2_settings` also stores `globals`, `autocomplete`, `motion`, `size` and `preview`. A record saved by an earlier version keeps its provider choices and takes the defaults for the rest.

### Fixed
- **Open Kick tabs no longer undo each other.** Settings, favourites and recently used emotes were read once per tab and saved whole, so a change in one tab could be overwritten by the next save in another — and a cleared *Recently used* list came back as soon as another tab inserted an emote. Every change now re-reads the stored copy before saving, and a change made in one tab applies live in the others.
- **The 7TV+ tab no longer says "Emotes loading…" forever** when a channel has no emotes of its own. Once loading has finished it says the channel has none, or that global emotes are switched off in Settings.

## [2.12.4] - 2026-10-15

### Changed
- **The tooltip, context menu, autocomplete and picker settings now match the other kick-* scripts.** The green stripe on the edge of the tooltip, context menu and autocomplete is gone, since no sibling script uses one; labels are semibold rather than bold; and the blur, shadow and corner radius use the family values (8px for small popups and buttons, 14px for the autocomplete panel).
- **The picker's settings chips are the family chip:** rounded rectangles instead of pills, 12px text, and a light neutral fill with readable text when off, instead of faint grey text. When on they still turn green, or the provider's own colour for 7TV, BTTV and FFZ. The favourite star stays gold.

## [2.12.3] - 2026-10-13

### Changed
- **Updates now come from GitHub releases, not every push.** `@updateURL` / `@downloadURL` point at the `kick-third-party-emotes.user.js` attached to the latest GitHub release, so a userscript manager installs a new version only once it is published as a release. Work pushed to `main` between releases no longer reaches anyone. The metadata header also follows the family's field order (`@run-at` and `@grant` before `@connect`, the update URLs last); `@namespace` is unchanged, so existing installs are recognised as the same script.

## [2.12.2] - 2026-10-13

### Changed
- Internal: section-divider comments use the kick-* family's `// ── Name` form; AGENTS.md records the shared code style. No behaviour change.

## [2.12.1] - 2026-10-13

### Fixed
- **Kick's category and policy pages are no longer treated as channels.** `/category/<name>`, `/terms-of-service`, `/privacy-policy`, `/cookie-policy`, `/community-guidelines` and `/dmca-policy` each triggered a channel lookup, three provider requests and three cache entries for a "channel" called `category` and so on. Checked against the live site.

### Changed
- **Picker search waits for a pause in typing.** Every keystroke rebuilt the whole 7TV+ tab (every section and its first 40 buttons); it now rebuilds once, 150 ms after you stop typing.
- Autocomplete no longer runs its own page-wide `MutationObserver` while waiting for the chat input. The chat observer already watches the whole page and attaches autocomplete whenever the input is missing, so the second observer was doing the same work twice.

## [2.12.0] - 2026-10-13

### Added
- **Respects the system's Reduce motion setting.** With `prefers-reduced-motion: reduce` on, animated 7TV and FFZ emotes show their still frame in chat, autocomplete, the hover preview and the picker, and the picker stops animating on hover. Changing the setting applies live, re-rendering messages already on screen. BTTV serves no still frames, so its animated emotes keep moving. *Copy image URL* still copies the animated emote.

## [2.11.6] - 2026-10-12

### Fixed
- **Animated FFZ emotes now animate.** FFZ lists an animated emote's moving version in a separate `animated` URL map (an animated WebP), and the loader only ever read `urls` — the still PNG frame — so emotes like lirik's `fallDamage` rendered frozen in chat. They now animate in chat, autocomplete and the hover preview, and in the picker they start on their still frame and play on hover, as 7TV emotes do.

### Changed
- Emote cache prefix bumped from `kte_v4_` to `kte_v5_`, so FFZ sets cached with still frames are refetched. Favourites, usage and settings are untouched.

## [2.11.5] - 2026-10-12

### Fixed
- **The emote cache can no longer fill kick.com's storage.** Provider sets are cached in kick.com's `localStorage`, whose ~5M-character quota is shared with Kick's own data, and one big channel's sets run to ~200K (xqc's 7TV set alone: 988 emotes, ~190K). Keys were only swept after 7 days, so a week of channel surfing could fill the quota — after which the script's cache writes failed silently, and so would Kick's. The cache is now capped at 1.5M characters, dropping the oldest cached sets first; if the browser still reports the quota full, the script gives up more of its own entries before giving up the write, which frees room for Kick too.

### Changed
- The weekly cache sweep reads each entry's timestamp off the front of the stored string instead of parsing the whole emote set.

## [2.11.4] - 2026-10-12

### Fixed
- **A provider that fails to load is retried three times instead of once.** 7TV answers with sporadic 502s, and a single retry 5 s later often hit the same bad patch, leaving the channel without those emotes until you navigated away. Failed providers are now retried after 5, 15 and 45 seconds, each pass covering only the ones still failing; if all three fail, the console says `Giving up on … until the next page load`.
- **Network errors are logged with a reason.** Userscript managers report a failed request with a response object rather than an `Error`, so the console line read `[KickEmotes] 7tv_c failed: undefined`. It now reads `network error` (with the manager's detail when it gives one).
- **An aborted provider request no longer hangs.** A request that ended in an abort settled nothing, so its loader — and the retry pass waiting on all of them — stayed pending forever.

## [2.11.3] - 2026-10-12

### Fixed
- **A streamer's 7TV emote now wins over a same-named BTTV or FFZ one.** Which emote won a name clash fell out of the order the loaders were listed in: globals were first-wins (BTTV, then 7TV, then FFZ) but channel sets were last-wins, so FFZ channel beat 7TV channel beat BTTV channel. An old Twitch FFZ emote could therefore shadow the emote the streamer actually set up for Kick. Precedence is now explicit and the same in both tiers: every channel set outranks every global set, and within a tier 7TV beats BTTV beats FFZ — 7TV first because it is the only provider that knows Kick accounts.

## [2.11.2] - 2026-10-01

### Added
- The running version is logged at boot (`[KickEmotes] v2.11.2 active`), so the copy actually running can be told apart from the one the manager shows.

### Fixed
- **A second copy of the script no longer runs beside the first.** A manual install left next to the Greasy Fork or auto-updating one — or two managers both enabled — had both copies scanning chat and driving the picker and autocomplete. The second one now stands down with a console warning naming both versions, as kick-fullscreen-chat and kick-quality-saver already do.

## [2.11.1] - 2026-10-01

### Fixed
- **BetterTTV channel emotes now load.** They never had: BTTV's user endpoint takes a numeric platform ID, and the script was sending the channel slug, which 404s every time (`/cached/users/twitch/forsen` → 404, `/twitch/22484632` → 269 emotes). The 404 was cached as "this channel has no BTTV emotes", so nothing ever showed in the console. BTTV channel emotes now come from the streamer's Twitch account, found through the Twitch link on their 7TV profile, or failing that the Twitch channel with the same name.
- **7TV's zero-width emotes in the global set now overlay.** The global loader tested bit `256` of the set entry's flags, but on a set entry zero-width is bit `1` (`256` is the same flag on the emote's own record), so `RainTime`, `PETPET` and `SteerR` all rendered beside the emote they should sit on.
- **Channels whose URL isn't their username get their 7TV and FFZ emotes.** Kick turns underscores into dashes in newer accounts' URLs (`xqc_lobotomy` lives at `/xqc-lobotomy`), and both lookups matched on the URL. On that example, 7TV channel emotes go from 0 to 296. The channel is now looked up through Kick's own API first and everything keys off the real account.
- **A failed provider request no longer wipes a channel's emotes.** The channel loaders turned every error into "no emotes", so a timeout or 5xx was cached as an empty set for 15 minutes and never retried, and if it happened during a background refresh it replaced the good cached set, so the channel's emotes vanished mid-session. Only a 404 counts as empty now; anything else is retried and leaves the cached set alone.
- **Animated 7TV global emotes start frozen in the picker.** The global loader looked for a separate `_static` file, but 7TV's v3 API names the frozen frame in each file's `static_name`, so no global emote ever got one and they all animated at once.

### Changed
- 7TV channel emotes come from 7TV's lookup by Kick user ID (`/v3/users/kick/<id>`, with `/v3/users/twitch/<id>` as the fallback) instead of a GraphQL username search. It is an exact match, and returns the same shape as the global set, so both share one parser.
- BTTV is no longer asked for a Kick account first. It has no Kick provider: `/cached/users/kick/<id>` answers exactly like a made-up provider name does, with a 404 for every ID.
- Emote cache prefix bumped from `kte_v3_` to `kte_v4_`, so 7TV entries with the wrong zero-width flag and BTTV channels cached as empty are refetched. Favourites, usage and settings are untouched.
- A provider that fails to load now logs `[KickEmotes] <provider key> failed: <reason>` before the retry.

## [2.11.0] - 2026-08-23

### Changed
- **The picker's settings row is now just the three provider chips.** The 22px / 28px / 36px emote-size chips and their `Size` label are gone, along with the setting behind them — the row wrapped onto a second line at typical chat widths, and the two lines of chips took a visible bite out of the emote grid. Chat emotes render at 28px (the previous default), so nothing moves for anyone who never changed it; a stored `size` is ignored and dropped on the next settings write.
- **The settings row is a rounded card instead of a full-bleed bar.** It has its own horizontal padding and rounded corners now, and the first section header (`7TV (1015)`) no longer sits flush against its bottom edge — the row carries a 12px bottom margin and the headers a little leading of their own, so nothing gets cropped.

### Fixed
- **No scrollbar under the tab strip.** Kick's tab row is sized to fit exactly the tabs it ships with (five of them came to 236px in a 248px box), so our sixth tipped its scroller into horizontal scrolling and it painted a 4px scrollbar right under the icons — easy to read as a line beneath the native tabs that stops short of ours. The row now uses a 6px gap and lets its tabs shrink a few pixels, down to a 32px floor that still holds their 28px icon, which buys back more than the width our tab costs. With enough native tabs it scrolls anyway, exactly as Kick's own does.
- **The 7TV+ tab button now matches Kick's own tabs.** Its markup was hand-written against Kick's Tailwind classes, and those have since moved on — the underline's active hook is now `group-data-[active=true]:bg-green-500!`, not the `!bg-green-500` the script was writing — so the tab rendered without the green active bar and didn't sit like its neighbours. It is now cloned from a native tab with the icon swapped in, so it inherits whatever padding, hover and underline Kick currently gives them (ids and `data-testid`s are stripped from the copy so it can't answer for the tab it came from).
- **The tab icon is now the project icon.** It was a four-dot tile that matched nothing; the tab now shows the same winking face as `icon.svg` and the README, minus its dark rounded plate — every icon in that row is round (the buttons apply `[&_svg]:rounded-full` / `[&_img]:rounded-full`) and an SVG root clips to its own border radius, so a plate would have had its corners shaved. Sized to about 83% of the icon box so it doesn't loom over Kick's emote icons, which are images carrying their own transparent margin.
- **The settings row no longer sits on top of the emotes when you scroll.** It is `position: sticky`, so it stayed pinned over the top row of the grid for the whole scroll. It now hides as soon as the grid scrolls away from the top and slides back when you return there. A 1px sentinel plus an `IntersectionObserver` drives it, which covers both scrollers — the tab's own overflow and Kick's panel — without a scroll listener.

## [2.10.0] - 2026-08-23

### Added
- **Settings, as a row of chips at the top of the 7TV+ picker tab.** Toggle each provider (7TV / BTTV / FFZ) on or off, and pick the chat emote size — 22px, 28px (the default) or 36px. Both apply immediately: no reload, no channel change. An enabled provider chip wears its own brand colour, matching the source badges. Stored locally in a `kte_v2_settings` record alongside usage and favourites, and exempt from the cache sweep. Providers are still fetched while hidden — the requests are cache-backed and cheap, and keeping the layers loaded is what makes switching one back on instant.
- **Enter inserts the highlighted autocomplete suggestion.** After navigating the popup with ↑/↓, Enter now completes the focused emote instead of sending the half-typed message. With nothing explicitly focused, Enter still sends as before — Tab remains the "just take the top match" key. The popup's hint line now reads `Tab/Enter select` to match.

### Fixed
- **Popout chat gets channel emotes.** Kick's popout chat lives at `/popout/<channel>/chat`, and the slug was read from the first path segment — so it resolved to `popout`, every channel loader queried a channel by that name and missed, and only global emotes rendered. It also left a `*_c_popout` cache key per provider behind for a week. Verified against the live page: it carries the same chat DOM as the embedded chat (`MSG_SELECTORS[0]`/`[1]` and `[data-testid="chat-input"]` all match), so everything else already worked there.
- **A zero-width emote no longer leaves a stray space after the emote it overlays.** The whitespace token before an overlay stayed in the output even though the overlay is absolutely positioned on the previous emote, so `POGGERS cvMask Sadge` rendered with a double gap before `Sadge`. Visible because chat uses `pre-wrap`.
- **The hover tooltip now follows the emote it belongs to.** `#kte-tip` is positioned `fixed` and was placed once on `mouseenter`, so live chat scrolling past a hovered emote — or scrolling the picker grid under a stationary cursor — left the tooltip floating where the emote used to be. It now re-anchors on scroll and resize, and hides once its emote leaves the viewport.
- **A tooltip is no longer stranded when its emote disappears.** Removing an element out from under the cursor fires no `mouseleave`, so a chat row recycled by Kick's virtual list left its tooltip on screen until the next hover. The tooltip now hides when its anchor disconnects.
- **The autocomplete popup no longer lingers after a message is sent.** Kick clears the Lexical editor programmatically, which fires no `input` event, so the suggestion list stayed open over an empty input. Enter now closes it.
- **The emote picker no longer stays stale when a provider resolves during the post-navigation defer window.** Refreshes that arrive while the 7TV+ tab is open and busy are deliberately deferred, but only another provider resolving would retry them — if the deferred one was the last, the picker kept showing the pre-refresh set until the user switched tabs. Deferred refreshes are now re-checked every 2 s until they can run.
- A zero-width emote whose image URL `safeUrl()` rejects now falls back to its code as text, matching what `makeEmoteWrap` does for regular emotes, instead of dropping the token out of the message entirely.
- The autocomplete match list is filtered before it is stored, so it can no longer drift out of step with the rendered rows and commit the wrong emote on ↑/↓ + Tab.

### Changed
- Removed the picker's dead height-lock helpers (`pickerUnlockElementHeight` / `pickerUnlockSize`). Nothing had set `_kteHeightLock` since the sizing approach changed, so both were no-ops called on every tab switch and reset.

## [2.9.1] - 2026-07-31

### Fixed
- **A chatter whose username matches an emote code no longer has their name replaced by an emote image.** Kick renders the username as a plain `<button>` inside the message row, and the text-node filter only skipped `<a>` ancestors, so the name was fair game for replacement — swapping it for a picture and taking Kick's click-to-mention control with it. Text inside the username button is now skipped via a `SKIP_TEXT_SELECTORS` list, with a class fallback alongside the attribute selector. Verified against Kick's live DOM: reply previews ("Replying to X: …") carry neither marker, so emotes still render inside reply quotes.

### Changed
- Added `[data-testid="chat-input"]` and `.editor-input[contenteditable]` as the leading chat-input selectors. Verified against Kick's live DOM, where all four previous selectors miss and only the generic `div[contenteditable="true"]` fallback matched — which would attach autocomplete to whatever contenteditable happened to come first in the document.
- The in-memory provider cache is now capped at 24 entries, LRU. Every visited channel added three entries holding that provider's full emote array and nothing ever removed them, so a long channel-surfing session held on to every emote set it had seen.

## [2.9.0] - 2026-07-31

### Added
- **Favourite emotes.** Right-click any third-party emote — in chat or in the 7TV+ picker — and choose "Add to favourites". Favourites get their own section at the top of the picker (newest star first), rank above usage in autocomplete, and are marked with a ★ in the picker, the autocomplete rows, and the hover tooltip. Stored locally in a `kte_v2_favs` record, capped at 100 emotes (oldest star dropped), never leaves the machine, and is exempt from the cache sweep.
- **Large emote preview in the hover tooltip.** Hovering an emote in chat or the picker now shows the emote at 64px above the name/provider line. The image is already decoded from the message or the picker grid, so it costs nothing beyond layout; a dead URL collapses the preview instead of leaving an empty frame.
- **Right-click menu in the emote picker.** Picker emotes now open the same context menu as chat emotes (favourite, copy name, copy image URL, open provider page).

### Fixed
- **BetterTTV zero-width emotes now overlay the preceding emote instead of sitting beside it.** BTTV's API exposes no overlay flag, so both BTTV loaders hardcoded `zeroWidth: false` — including for `cvMask` and `cvHazmat`, which are in BTTV's global set today. The known BTTV overlay list (`SoSnowy`, `IceCold`, `SantaHat`, `TopHat`, `ReinDeer`, `CandyCane`, `cvMask`, `cvHazmat`) is now applied, matching what BTTV's own clients do.
- **FrankerFaceZ effect modifiers are no longer loaded as emotes.** `ffzHyper`, `ffzSpin`, `ffzRainbow`, `ffzX` and friends are `modifier: true` entries — CSS effects meant to be applied to the preceding emote, not standalone emotes. They were over half of FFZ's global set and rendered as meaningless 32px icons. Entries flagged as modifiers are now skipped in both FFZ loaders.

### Changed
- Emote cache prefix bumped from `kte_v2_` to `kte_v3_` so cached BTTV entries — all of which claim `zeroWidth: false` — are refetched rather than served for up to 12 hours. The sweep drops the orphaned `kte_v2_` cache keys on the next page load.
- The usage record (`kte_v2_usage`) and the new favourites record (`kte_v2_favs`) are now keyed independently of the cache prefix: they hold user state with no tie to the emote schema, so a future cache-prefix bump won't wipe them.

## [2.8.7] - 2026-07-19

### Changed
- Internal: console logging now goes through a `log()` helper with a literal `[KickEmotes]` prefix instead of interpolating a `TAG` constant into each template string, matching the other kick-* scripts. No change to what is logged or when.

## [2.8.6] - 2026-07-19

### Fixed
- **A zero-width emote following an emote with a rejected image URL no longer blanks the whole message.** When `safeUrl()` refuses an emote's URL — the CDN allowlist doing its job, e.g. after a provider moves to a new host — that emote falls back to plain text. The fallback text node was still being used as the anchor a following zero-width emote overlays onto, which threw and aborted rendering before the message was swapped in, so *none* of the message's emotes appeared. Only elements anchor zero-width overlays now.
- Text inside chat links is left alone even when the link wraps it in a nested element. The skip check only looked at a text node's immediate parent, so `<a><span>…</span></a>` would have had emote replacement run inside the link.

## [2.8.5] - 2026-07-19

### Changed
- **The picker's "Load more" button now uses the kick-\* family accent values.** It was the one control in the family painting its own greens — a `.55` border over a `.12` fill with `#dcfce7` text, brightening to `.85`/`.2`/`#f0fdf4` on hover. It now matches the selected-chip treatment used by kick-fullscreen-chat and kick-quality-saver: `rgba(34,197,94,.14)` fill, `rgba(34,197,94,.5)` border and `#4ade80` text, hovering to `.18`/`.6`. Slightly softer, and consistent with every other accented control in the family.
- **Popups now use the full family font stack** (`system-ui, -apple-system, "Segoe UI", sans-serif`) instead of a bare `sans-serif`. On Windows this picks Segoe UI like the sibling scripts, rather than falling through to the browser's generic sans-serif.

## [2.8.4] - 2026-07-11

### Changed
- Redesigned the project `icon.svg` from the four-dot rounded grid to a winking emote face, keeping the same `#22c55e` green on the `#101013` rounded-square background. The `@icon` URL is unchanged. No functional changes.

## [2.8.3] - 2026-07-11

### Changed
- Renamed the userscript file to `kick-third-party-emotes.user.js` and the GitHub repository to `kick-third-party-emotes`, matching the script's `@name` and the rest of the `kick-*` family. Updated the `@icon`, `@updateURL`, and `@downloadURL` metadata (and the doc references) to the new repo path. No functional changes.

## [2.8.2] - 2026-07-07

### Changed
- Final wording pass on the `@description` metadata: dropped the "Userscript that" lead-in and the Safari compatibility sentence (still documented in README/INSTALL). Matches the GitHub repo description exactly.

## [2.8.1] - 2026-07-07

### Changed
- Rewrote the `@description` metadata to cover the 2.8.0 feature set (usage-ranked autocomplete, right-click emote menu, picker recents) and to match the GitHub repo description word-for-word. No code changes.

## [2.8.0] - 2026-07-07

### Added
- **Usage-aware autocomplete ranking.** The script now counts every emote you insert (autocomplete or picker) in a local `kte_v2_usage` record and ranks autocomplete suggestions most-used-first within the prefix and substring groups; shortest-name order remains the tiebreak. Usage data never leaves the machine, is capped at 200 emotes (least-recently-used evicted), and is exempt from the cache sweep.
- **"Recently used" picker section.** The 7TV+ picker tab now opens with a section of your most recently inserted emotes (up to 16) above the provider groups, filtered by the picker search like everything else.
- **Right-click context menu on chat emotes.** Right-clicking a third-party emote in chat opens a small menu to copy the emote name, copy the image URL, or open the emote's page on its provider (7TV/BTTV/FFZ, derived from the allowlisted CDN URL).

## [2.7.4] - 2026-07-07

### Fixed
- The autocomplete popup now follows the chat input when the chat pane or window is resized while it's open. It was positioned once on open and stayed at stale fixed coordinates; a `ResizeObserver` on the input plus a window `resize` listener now re-anchor it (including the width/height clamps) whenever the layout moves.

## [2.7.3] - 2026-07-07

### Added
- Autocomplete falls back to substring matching: when fewer than 8 emote names start with the typed text, the remaining slots are filled with names that contain it anywhere (prefix matches still rank first).

### Changed
- Autocomplete rows give the emote image a fixed 40px slot (`object-fit: contain`), so the emote names align in a clean column instead of starting at a different x-position per row.
- Tab in the autocomplete now completes the top match even when several matches are listed and none is arrow-key focused, matching Twitch/7TV behaviour (and what the popup footer already claimed). Previously Tab did nothing in that state and just moved browser focus, closing the popup.
- Old cache entries are now swept from localStorage once per page load: pre-v2 `kte_` keys and any `kte_v2_` record older than 7 days are removed. Previously every visited channel left its cache keys behind forever, which would eventually exhaust the storage quota and silently disable caching.

### Fixed
- The autocomplete popup no longer overflows the right edge of the viewport when the chat pane is narrow. Its width is now capped to the viewport, it shifts left when the input's left edge would push it off-screen, and long emote names truncate with an ellipsis as intended instead of being clipped by the screen edge.
- The autocomplete popup also caps its height to the space above the input and scrolls its rows instead of clipping past the top of a short window. Interacting with the popup (e.g. dragging its scrollbar) no longer blurs the chat input, which would have closed the popup mid-scroll.
- Provider API requests now time out after 15 s. A hung request previously never settled, which permanently blocked the "retry failed providers in 5 s" pass for that page load.
- A provider refresh that only changes an emote's static-frame URL (`staticUrl`) is no longer misdetected as "no change" and dropped.

## [2.7.2] - 2026-07-01

### Security
- The channel slug taken from the page URL is now percent-encoded before being interpolated into the BTTV and FFZ API request paths. Previously a crafted kick.com URL could steer the request to a different path on those API hosts; hardening only, no behaviour change for real channel names. (7TV was already safe — the slug goes through `JSON.stringify` into its GraphQL query.)

## [2.7.1] - 2026-05-16

### Changed
- Add the Greasy Fork install link to the README and installation guide.

## [2.7.0] - 2026-05-15

### Changed
- Animate picker emotes only while hovered. Picker thumbnails now show the frozen first frame by default and start animating when the cursor is over them, then freeze again on mouseout. Drops the background-animation cost from "every loaded animated emote, forever" to "at most one at a time", which keeps Safari's image-decode cache from growing without bound during heavy picker browsing.
- Add optional `staticUrl` field to the emote cache schema. Populated automatically for animated 7TV emotes (using 7TV's `_static` variant URLs); BTTV animated emotes still animate by default because BTTV doesn't serve a static frame URL. Chat emote rendering is unchanged.
- Bump cache key prefix to `kte_v2_` so the schema change takes effect immediately on next page load instead of waiting up to 12h for the existing cache to expire. Old `kte_` entries become unused.

## [2.6.54] - 2026-05-15

### Changed
- Replace the picker's per-scroll DOM-scan visibility check with an `IntersectionObserver`. With "Load all" expanded to thousands of buttons, the previous code re-walked the entire unloaded set on every scroll frame (`querySelectorAll` + `getBoundingClientRect` per element); the new code is O(visibility-changes) instead of O(total-buttons), so scrolling stays smooth no matter how many emotes are loaded. Animated emotes continue to render normally.

## [2.6.53] - 2026-05-15

### Fixed
- Add `content-visibility: auto` + `contain: layout style paint` to every picker emote button. With "Load all" expanded into thousands of buttons, the browser was paying layout/paint cost for every one on each scroll frame; the containment hints let it skip work for off-screen buttons entirely, so scrolling the fully-expanded picker no longer lags the rest of the page.

## [2.6.52] - 2026-05-15

### Fixed
- Tighten picker image budget for fullscreen use: hard cap 100 → 40, unload buffer 300 → 200, unload delay 400 → 250. Scrolling up and down through a fully-expanded picker while the fullscreen video player was running could pile up enough animated emotes to push Safari's GPU over the edge; the previous cap left too little headroom alongside the fullscreen video texture.

## [2.6.51] - 2026-05-15

### Fixed
- Shrink the picker image "stay loaded" zone (`PICKER_IMAGE_UNLOAD_BUFFER` 700 → 300) and run the unload pass more often (`PICKER_IMAGE_UNLOAD_DELAY` 700 → 400) so far fewer animated GIFs sit in GPU memory at once.
- Hard cap simultaneously loaded picker images at 100. Heavy scroll-and-"Load more" sessions could otherwise pile up hundreds of decoded GIFs, costing Safari's video player its WebGL context after a stream switch and leaving the whole page laggy until reload.

## [2.6.50] - 2026-05-15

### Fixed
- Throttle (not debounce) the picker's far-image unload pass so heavy continuous scrolling can't keep deferring it. Previously a long uninterrupted scroll — especially after "Load more" — kept every visited emote image loaded simultaneously, leaving a large pile of decoded animated GIFs behind that made the whole Kick page laggy after a stream switch.
- On stream switch, fully stale-mark the active picker content (clearing image `src`) instead of only detaching its scroll listeners, so decoded image data is released even when Kick has already removed the picker panel.

## [2.6.49] - 2026-05-15

### Fixed
- Restore the 500ms pathname polling that detects SPA stream switches. The pushState/replaceState wrappers added in 2.6.45 missed navigations when Kick's router called a captured reference to the original method, so `emoteMap` never cleared and new channels kept showing the previous channel's emotes. The wrappers stay in place as a fast path; polling is now the safety net.

## [2.6.48] - 2026-05-15

### Fixed
- Restore page responsiveness on stream switches by removing the always-on body MutationObserver added in 2.6.47 (it duplicated the chat observer's body-wide scope). Autocomplete re-attachment now piggybacks on the existing chat observer, so Kick swapping the chat input element on stream switch is still handled without a second observer.

## [2.6.47] - 2026-05-15

### Fixed
- Re-attach autocomplete listeners when Kick replaces the chat input element during initial routing or stream switches. The input observer now stays alive for the whole session and re-attaches as soon as a new input appears, instead of disconnecting after the first match.

## [2.6.46] - 2026-05-15

### Fixed
- Force-detach the picker's viewport scroll and window resize listeners on stream switch even when Kick has already removed the picker panel, so the page no longer stays laggy after browsing the picker and then navigating away.
- Track the `pickerPumpImageQueue` setTimeout so detaching the picker image loader cancels the chain synchronously instead of letting it spin down on its own.

## [2.6.45] - 2026-05-15

### Changed
- Trigger SPA route handling from `history.pushState`/`replaceState` hooks instead of a 500ms polling interval, so channel switches are detected immediately and the script stays idle in between.
- Cache a pre-sorted lowercase autocomplete index per emote version, avoiding a full `emoteMap` scan and per-keystroke `toLowerCase` calls.

### Removed
- Drop unused `visibleRefreshQueued` and `pickerInjectQueued` state flags.

## [2.6.44] - 2026-05-15

### Fixed
- Render autocomplete dropdown and emote tooltip inside the fullscreen element when Kick's chat is in fullscreen, so they're no longer hidden by the browser's top layer.

## [2.6.43] - 2026-05-10

### Fixed
- Defer provider-triggered picker rebuilds while the third-party picker is active after switching streams, preventing retry/background refreshes from interrupting picker scrolling.

## [2.6.42] - 2026-05-10

### Fixed
- Reduce page lag after clicking **Load more** in large 7TV picker sections by appending new emote buttons in small idle chunks.
- Pace picker thumbnail URL assignment so animated emote decoding is spread out instead of bursting all at once.
- Coalesce picker rebuilds for a short window after stream switches and defer stale refreshes while **Load more** is still appending.
- Preserve third-party picker scroll position when provider updates refresh the same channel's picker content.
- Replace global chat processed-mark clearing with versioned message processing to reduce DOM work after stream switches.
- Stop stale picker thumbnails immediately when picker content is removed during stream navigation.

## [2.6.41] - 2026-05-10

### Fixed
- Load BTTV and FFZ picker thumbnails while scrolling inside the third-party picker content, without needing to click **Load more** first.

## [2.6.40] - 2026-05-10

### Fixed
- Reduce Kick page lag while scrolling the third-party emote picker by throttling picker image scans.
- Delay off-screen picker thumbnail unloading until scrolling settles, avoiding repeated layout work during active scroll.
- Contain scroll behavior on Kick's detected native picker viewport while the third-party tab is active.
- Avoid re-checking the picker on unrelated chat DOM mutations while the picker is open.

## [2.6.39] - 2026-05-10

### Changed
- Load cached emote lists immediately with stale-while-revalidate refreshes in the background.
- Cache global, channel, and empty provider results with separate TTLs so repeat visits avoid more API requests while empty channels update sooner.
- Deduplicate in-flight provider requests and refresh visible chat as each provider finishes loading.

### Security
- Harden cached emote validation so cached URLs must pass the trusted CDN allowlist before reuse.
- Reject malformed cached emote codes and provider labels with whitespace, control characters, or excessive length.

## [2.6.38] - 2026-05-10

### Fixed
- Channel emotes no longer get clobbered when a global provider's response resolves after a channel response with a colliding name — channel entries now take precedence over globals.
- Tooltip on a stacked zero-width emote now shows the zero-width name (e.g. `POGGERS + cvHazmat`) instead of just the base emote name.

## [2.6.37] - 2026-05-05

### Fixed
- Prevent picker lag after loading hundreds of emotes by only keeping thumbnail image URLs assigned near the visible picker viewport.
- Delegate picker thumbnail hover handlers at the grid level instead of adding listeners to every emote button.

## [2.6.36] - 2026-05-05

### Fixed
- Reduce Kick page lag by avoiding repeated full picker-panel subtree searches in the global DOM observer and scanning new nodes with one combined chat-message selector.
- Lower the initial third-party picker batch size and slow thumbnail loading chunks so opening the picker does not overwhelm the page.

## [2.6.35] - 2026-05-05

### Fixed
- Coalesce picker refreshes after stream navigation and avoid building/loading the third-party picker content while its tab is inactive.
- Reserve hidden thumbnail slots before picker images load, preventing unloaded image fallback boxes and layout churn.

## [2.6.34] - 2026-05-05

### Fixed
- Make picker thumbnails fill promptly again while still pacing image URL assignment to avoid large decode spikes.

## [2.6.33] - 2026-05-05

### Fixed
- Lazy-load picker thumbnails with a manual scroll check so off-screen emote images do not all decode at once after switching streams.

## [2.6.32] - 2026-05-05

### Fixed
- Reduce page lag when loading more picker emotes after switching streams by appending extra picker batches in small idle chunks and cancelling stale batches after picker rebuilds.

## [2.6.31] - 2026-05-05

### Reverted
- Remove IntersectionObserver-based lazy loading from the picker — the custom root approach failed to fire, leaving all images blank. Back to direct `img.src` assignment.

## [2.6.30] - 2026-05-05

### Changed
- Picker now populates incrementally as each provider finishes loading instead of waiting for all six to complete.

## [2.6.29] - 2026-05-05

### Fixed
- Replace eager picker image loading (caused page lag) with IntersectionObserver-based lazy loading rooted to the picker's own scroll container — images load as the user scrolls, not all at once.

## [2.6.28] - 2026-05-05

### Fixed
- Remove `loading="lazy"` from picker emote images — fixed-position overlays are outside the viewport intersection zone so lazy images never loaded.
- Fetch BTTV channel emotes for Kick and Twitch platforms in parallel instead of sequentially.

## [2.6.27] - 2026-05-05

### Fixed
- Load global and channel emotes in parallel instead of sequentially, cutting initial load time.
- Auto-retry emote images that fail to load (once after 2 seconds).
- Skip broken emotes when `safeUrl` rejects a URL instead of showing broken image placeholders.
- Remove `loading="lazy"` from chat emote images — they're small, in-viewport, and should load immediately.

## [2.6.26] - 2026-05-05

### Changed
- Match chat emote tooltip provider colors to the autocomplete popup: 7TV in blue, BTTV in red, FFZ in purple.

## [2.6.25] - 2026-05-03

### Fixed
- Fix emotes not rendering in recycled virtual-list chat messages (reprocess after `data-index` change).
- Start chat observer before emote loading completes so messages arriving during init aren't missed.
- Retry failed provider API calls after 5 seconds instead of silently dropping them.

## [2.6.24] - 2026-05-02

### Changed
- Color-code provider badges in the autocomplete popup: 7TV in blue, BTTV in red, FFZ in purple.

## [2.6.23] - 2026-05-02

### Security
- Tighten `safeUrl`: validate emote image URLs against an allowlist of known CDN hostnames (`cdn.betterttv.net`, `cdn.7tv.app`, `cdn.frankerfacez.com`) in addition to requiring `https:` — prevents a compromised provider API from loading arbitrary URLs.
- Validate the shape of each entry read back from the `localStorage` cache; discard and evict the cache key if any entry fails validation.

## [2.6.22] - 2026-05-02

### Fixed
- Replace stale `#101512` (greenish-black) with the correct `#101013` background in the picker tab icon dots and Load More button cross — consistent with all other UI components.

## [2.6.21] - 2026-05-02

### Changed
- Replace native `title` tooltips on emote picker buttons with the shared custom `#kte-tip` popup, matching the style used in chat.

## [2.6.20] - 2026-05-02

### Changed
- Redesign autocomplete popup and emote tooltip: bold white-on-dark glass style with `#22c55e` as a single structural accent per component (green left stripe on tooltip, green top border and header on autocomplete, green source badges and hover highlight).

## [2.6.18] - 2026-05-01

### Fixed
- Match the third-party emote picker tab to Kick's native content height and padding, removing the dynamic max-height fitting that could resize the picker area.

## [2.6.17] - 2026-05-01

### Changed
- Restyle the chat emote tooltip with the same dark/green visual language as the picker controls.

## [2.6.16] - 2026-05-01

### Fixed
- Show chat emote hover text through a single top-level tooltip, preventing overlapping duplicate tooltips around emotes and zero-width overlays.

## [2.6.15] - 2026-05-01

### Changed
- Replace the third-party emote picker tab smiley with a green rounded-grid icon using the same button color palette.

## [2.6.14] - 2026-05-01

### Changed
- Restyle the third-party emote picker tab icon as a green circular emote face, matching the visual language of the **Load more** button.

## [2.6.13] - 2026-05-01

### Changed
- Place each emote picker **Load more** button inline next to its `Showing X of Y` progress text.

## [2.6.12] - 2026-05-01

### Fixed
- Center the **Load more** plus icon by drawing it with CSS instead of relying on the font `+` glyph.

## [2.6.11] - 2026-05-01

### Fixed
- Polish the emote picker **Load more** button styling so it reads as a compact action instead of a large plain rectangle.
- Fit the third-party picker content to the visible native picker viewport and add more bottom padding, preventing the last row of emotes from being clipped.

## [2.6.10] - 2026-05-01

### Changed
- Keep the emote picker **Load more** button label static and update the `Showing X of Y` progress text after each batch loads.

## [2.6.9] - 2026-05-01

### Added
- Add a **Load more** button to each emote picker provider section. The picker still starts with 80 emotes per provider for performance, then appends the next batch on demand.

## [2.6.8] - 2026-05-01

### Fixed
- Reverted the virtualized picker layer and static thumbnail preview path because it could interfere with Kick chat scrolling/input on some picker DOM layouts.
- Stop locking or scrolling Kick's native picker/container elements from the third-party picker. The custom tab now uses its own bounded scroll area instead of modifying parent scroll state.
- Keep animated emotes animated in the picker again.
- Cap picker rendering to 80 matches per provider, with search filtering across the full loaded emote set, to avoid recreating the full page-wide lag.

## [2.6.7] - 2026-05-01

### Fixed
- Replace the emote picker's full-DOM rendering with a virtualized row renderer. The picker now keeps only the visible rows plus a small buffer in the DOM, preventing hundreds of live emote buttons/images from slowing the whole Kick page.
- Keep provider cache entries in memory after the first load during a page session, avoiding repeated synchronous `localStorage` JSON parsing on every SPA channel switch.
- Defer provider cache writes to idle time so fresh API responses do not synchronously serialize large emote arrays during channel initialization.
- Process already-visible chat messages in small idle chunks after emotes load, reducing page stalls when a channel finishes initializing.
- Replace the body-wide SPA route `MutationObserver` with a lightweight path poll plus `popstate`, so Kick's own DOM churn no longer wakes the route detector on every page mutation.
- Use static low-priority thumbnails in the picker for animated BTTV/7TV emotes where available, reducing GIF decode pressure while browsing.

## [2.6.6] - 2026-05-01

### Fixed
- Refresh the third-party picker when emote data finishes loading, even if the picker was already injected for the current channel. This prevents the picker from getting stuck in its loading/empty state after SPA channel switches.
- Load picker images only when their buttons enter the picker viewport. This avoids starting hundreds of CDN image/GIF requests at once when opening the picker after changing channels, reducing Safari page-wide lag and failed image loads.
- Restore reserved height for pending provider sections so off-screen providers remain truly lazy instead of intersecting immediately at zero height.
- Reset picker scroll position only when replacing picker content instead of on every active-state pass.

## [2.6.5] - 2026-05-01

### Fixed
- Prevent stale provider loads from previous channels from writing into the active emote map after SPA navigation. This keeps channel-specific emotes from getting mixed or stuck after switching channels.
- Reduce emote picker lag by ignoring DOM mutations created inside Kick's native picker and the injected third-party picker, instead of scanning every emote button as if it might be a chat message.
- Disconnect stale autocomplete observers and picker lazy-load observers during navigation/reset so repeated channel switches do not leave extra observers behind.

## [2.6.4] - 2026-05-01

### Performance
- Replace `localeCompare` with direct string comparison in the emote picker sort and autocomplete sort — eliminates locale-sensitive collation overhead on every channel switch and every autocomplete keystroke.

## [2.6.3] - 2026-05-01

### Fixed
- Autocomplete now updates when deleting letters. Lexical intercepts `beforeinput` for deletions so the `input` event doesn't always fire; added a `keyup` fallback for Backspace and Delete.

## [2.6.2] - 2026-05-01

### Fixed
- Reverted history.pushState/replaceState patching — Kick's Next.js framework calls replaceState during hydration which triggered handleNavigation(), resetting waitForDOMThenInit mid-poll and breaking first-load. Restored the MutationObserver approach which is immune to this.

## [2.6.1] - 2026-05-01

### Security
- Validate all API-supplied emote URLs against `https://` before assigning to `img.src`, guarding against a compromised provider CDN returning `javascript:` or `data:` URIs.
- Validate localStorage cache entries are arrays before iterating; corrupted or tampered cache entries are now evicted rather than trusted.

### Performance
- Replace the always-on `document.body` MutationObserver used for SPA navigation detection with `history.pushState` / `history.replaceState` patches and a `popstate` listener — eliminates a callback that previously fired on every DOM mutation across the page.
- Merge 7 separate `document.querySelectorAll` calls in `processAllVisible` into a single call with a joined selector.

## [2.6.0] - 2026-05-01

### Changed
- `acHide` now clears `acInput` to avoid holding a stale element reference after the autocomplete closes.
- Simplified `processTextNode` early-return — `node.textContent` is always a string so the redundant `!text` check is removed.
- Removed redundant JSDoc `@type` annotation and duplicate comment on `emoteMap`; collapsed into a single inline comment.
- Updated README for clarity and accuracy.

## [2.5.2] - 2026-05-01

### Removed
- Live emote preview bar — inline replacement is not feasible in Kick's Lexical editor without API access, and the strip approach was not the right UX. Autocomplete remains the primary emote input method.

## [2.5.1] - 2026-05-01

### Fixed
- Preview bar now hides after sending a message (Enter clears the Lexical editor programmatically with no input event).
- Preview bar now hides when the chat input loses focus.
- Preview bar now updates correctly as you type each character of an emote name (deferred textContent read to after Lexical's DOM reconciliation).

## [2.5.0] - 2026-05-01

### Added
- Live emote preview bar above the chat input: as you type, any recognised emote codes are rendered as images in a preview strip above the input. The preview hides automatically when there are no emotes in the message or when the input is cleared. The actual message text is unchanged so messages send correctly for all viewers.

## [2.4.14] - 2026-05-01

### Fixed
- Emote images in the picker now load reliably — removed `loading="lazy"` from picker buttons since the browser's native lazy loading uses viewport proximity, not the picker's custom scroll container.

## [2.4.13] - 2026-05-01

### Fixed
- Script now reliably loads on first page visit by waiting for Kick's chat DOM instead of a fixed 800ms timeout.
- SPA navigation observer watches `document.body` subtree instead of shallow `document.documentElement`, fixing missed route changes.

## [2.4.12] - 2026-04-30

### Changed
- Merged `fetchJSON` and `fetchGQL` into a single HTTP helper (reduces duplication).
- Removed trivial `watchPicker` and `pickerProviderName` wrapper functions; inlined at call sites.
- Extracted duplicate SPA navigation reset logic into `handleNavigation()`.

## [2.4.11] - 2026-04-30

### Changed
- Autocomplete popup now accepts selection with **Tab only** (Enter no longer selects).
- When only one match is shown, pressing Tab immediately commits it without needing to select it first.

## [2.4.10] - 2026-04-28

### Fixed
- The **7TV+** picker tab now keeps scrolling contained to the emote list without changing the picker height. The injected picker content locks to the existing native picker viewport and uses that internal scroller for lazy-loading provider sections.

## [2.4.9] - 2026-04-28

### Fixed
- Provider section headers in the emote picker now have the same spacing above them as native Kick picker sections. Each section uses `grid gap-2` (matching Kick's `div.grid.gap-2` structure), and all sections are wrapped in a `grid gap-2` container for consistent inter-section gaps. Removed the manual `margin: 10px 0 5px` from `.kte-picker-provider`.

## [2.4.0] - 2026-04-28

### Added
- Project icon (`icon.svg`): green emote face on dark rounded background, using Kick's green (#22c55e).
- `@icon` metadata in the userscript — Tampermonkey/Userscripts now shows the icon next to the script name.
- Emote picker tab now shows the icon (inline SVG face) instead of the "7TV+" text badge.

### Fixed
- Green underline on the picker tab was unreliable — it depended on Tailwind's `group-data-[active]` variant which requires an ancestor with the `group` class. Replaced with a direct CSS selector (`#kte-picker-tab[data-active="true"] .kte-picker-underline`) that works unconditionally, matching the full-width style of native tabs.

## [2.3.4] - 2026-04-28

### Fixed
- Page freeze when scrolling the emote picker up and down repeatedly. `content-visibility: auto` was deferring layout for off-screen sections and then forcing a full layout burst for all child buttons the moment a section scrolled back into view. Since IntersectionObserver lazy loading already ensures off-screen sections contain no buttons, `content-visibility: auto` was redundant and only caused scroll jank. Removed.

## [2.3.3] - 2026-04-28

### Fixed
- Progressive lag when the emote picker stays open. Each time Kick re-rendered the picker panel, `pickerRefreshContent` replaced the content but the `requestIdleCallback` chain from the previous render kept firing indefinitely (the grid was detached but `isConnected` was never checked). Over time multiple orphaned chains accumulated. Fixed by bailing out of each chunk step when `grid.isConnected` is false.

## [2.3.2] - 2026-04-28

### Changed
- Emote picker provider sections beyond the first are now lazily rendered using `IntersectionObserver`. DOM nodes for off-screen providers are only created when the user scrolls them into view (with an 80px pre-load margin). Each pending section reserves `160px` of height so the scrollbar stays accurate. IO is disconnected and recreated whenever the picker content is replaced (e.g. on search).

## [2.3.1] - 2026-04-28

### Fixed
- Page lag after opening the emote picker. Root causes: (1) each emote button had its own `click` and `mousedown` closure — with 500+ emotes across three providers this created thousands of GC-tracked listener objects. Replaced with event delegation (two listeners per provider grid). (2) All buttons were created synchronously on the main thread. Now uses `requestIdleCallback` to build buttons in chunks of 60 across idle frames, keeping the page responsive.

## [2.3.0] - 2026-04-28

### Changed
- Native emote picker now shows all emotes for every provider instead of capping at 240 per provider.
- Each provider section wrapped in a `content-visibility: auto` container so the browser skips layout and paint for off-screen sections, keeping scrolling fast even with large emote sets.
- Grid buttons built with `DocumentFragment` and inserted in one DOM operation per provider to reduce reflow overhead.

## [2.1.3] - 2026-04-28

### Fixed
- 7TV **global** animated emotes also rendered as static — `load7TVGlobal` was picking `2x.webp` (animated WebP) which Safari does not play back. Updated to prefer `2x.gif` for animated emotes, same as the v4 channel loader.

## [2.1.2] - 2026-04-28

### Fixed
- Animated emotes rendered as frozen first frame. Root cause: 7TV v4 uses a `_static` suffix on non-animating variants (e.g. `2x_static.webp`) while the animated files have no suffix (`2x.webp`, `2x.gif`). `pick7TVImage` was not aware of this distinction and could pick the static variant for animated emotes.
- `pick7TVImage` now accepts an `animated` flag and prefers `2x.gif` for animated emotes (universally supported), falling back to non-`_static` WebP.
- BTTV animated emotes now use an explicit `.gif` CDN URL suffix instead of relying on content-negotiation, which could serve a static format.

## [2.1.1] - 2026-04-28

### Fixed
- Emotes not rendering in chat — Kick's current DOM uses `div[style*="--chatroom-font-size"]` as the message container and `span.leading-[1.55].font-normal` for message text; neither matched any existing `MSG_SELECTORS` entry. Both selectors added as highest-priority fallbacks.

## [2.1.0] - 2026-04-28

### Fixed
- 7TV channel emotes broken — migrated from deprecated v3 REST endpoints (`/v3/users/kick/{slug}`) to the v4 GraphQL API (`/v4/gql`). The old endpoints returned 404 for all channels.

### Changed
- `load7TVChannel` now queries the 7TV GQL `users.search` endpoint, locates the user by matching their KICK (or TWITCH as fallback) `platformUsername` against the channel slug, then fetches the active emote set. The numeric Kick user ID is no longer needed.
- Image selection for 7TV emotes updated to match the v4 `Image` schema (`url`, `mime`, `scale` fields instead of the old `host.files[].name` pattern).
- Added `fetchGQL` (POST helper) and `pick7TVImage` (2x webp preference) helpers.

## [2.0.0] - 2026-04-28

### Added
- Autocomplete popup (`#kte-ac`) with prefix-matching, up to 8 results, source badge, and keyboard navigation (↑↓ / Tab / Enter / Esc).
- Zero-width 7TV emote support — overlays stack centred on the base emote via `.kte-zw`.
- Hover tooltip on every emote showing code and provider source.
- `localStorage` cache with a 1-hour TTL (`kte_` prefix) for all provider responses.
- Kick-first, Twitch-fallback lookup for both BTTV and 7TV channel emotes.
- SPA route detection via `MutationObserver` + `popstate` — channel emotes reload on navigation without a full page refresh.
- Multiple fallback selectors for chat messages (`MSG_SELECTORS`) and chat input (`INPUT_SELECTORS`) to survive Kick DOM changes.
- `data-kte-done="1"` guard on processed message elements to prevent duplicate rendering.
- `NON_CHANNEL_SLUGS` set to skip non-channel pages (home, browse, settings, etc.).

### Providers
- BetterTTV: global and per-channel emotes.
- 7TV: global emote set and per-channel emote sets (webp/avif preferred).
- FrankerFaceZ: global sets and per-channel room emotes.

## [1.0.0] - 2026-04-28

### Added
- Initial release.
