# kick-* family design

The shared design language of Jakub's Kick userscripts: **kick-chat-utils**, **kick-fullscreen-chat**, **kick-quality-saver**, **kick-third-party-emotes** and **kick-vod-resume**. What they add sits in Kick's own places and has a look of its own: flat, almost black panels with round corners, a lot of space, and one accent, green, for what is on or chosen. Two things look exactly like Kick instead: everything about emotes, and the rows in Kick's chat settings.

**One file, five copies.** Every repo has this `DESIGN.md`, word for word. `test/family-style.js` (run by `test/run.sh`) fails when a sibling repo checked out next to this one has a different copy, when a family colour isn't listed in the palette below, when a script uses an alpha this file doesn't document for that colour, and when two scripts' copies of the shared code differ. To change the design, edit it in one repo, copy it to the other four, and change every script that has the component:

```bash
for r in kick-chat-utils kick-fullscreen-chat kick-quality-saver kick-third-party-emotes kick-vod-resume; do cp DESIGN.md "../$r/DESIGN.md"; done
```

Each repo's `AGENTS.md` (*UI Design System*) keeps only what is specific to that script. Where the two disagree, this file wins and the `AGENTS.md` section is stale.

## Principles

1. **Use Kick's places.** A control for the player goes in the player's control bar. A setting goes in a menu. Something that happened in chat is a line in chat. A mark on a VOD goes on its card. Nothing of ours floats over the video in a box, except a menu the viewer opened and a notice that goes by itself.
2. **Our own look.** Menus, notices, the group in the control bar, marks on cards and lines in chat follow this file, not Kick. Flat surfaces, hairlines instead of boxes, icons without a tile behind them.
3. **Emotes in chat and Kick's settings are native.** The suggestions, the preview and the right-click menu use Kick's greys, corners and hover. Our tab in Kick's emote picker keeps the layout of Kick's own tabs, in the style of our menus. A row in Kick's chat settings is a clone of Kick's own; only its icon is ours. Someone who doesn't know the script should not see where Kick ends.
4. **Green, in small amounts.** `#22c55e` marks what is on; a soft tint of it, with `#4ade80` text, marks what is chosen: see *Green*. Never a solid green button, panel, border or shadow. Kick's own neon `#53fc18` is never used.
5. **Say it in words.** Notices are plain text with at most one button. No icons to decode, no cards to close.
6. **Family colours only.** Every colour comes from the palette below, at an alpha this file documents for it. A script that needs another lists it in its `test/family-style.js` `EXCEPTIONS` with the reason.
7. **Literal values, copied code.** No CSS custom properties for colours and no shared runtime. The code every script needs (the bar, the notice, the menu) is pasted into each one between `── Family: …` and `── End of family`, and has to stay identical: change it in every script at once.
8. **Paint as little as possible.** Each script lists its self-painted UI in its `AGENTS.md`. New UI is a design decision: add it to that list and follow this file.
9. **Never touch Kick's nodes.** Only add ours, and mark Kick's with an attribute. Moving, wrapping or removing a node React owns can crash the page.
10. **One icon grid.** Every script icon (`icon.svg`) is `108×108`: a `#101013` square with `24px` corners and a line glyph in `#22c55e`, `6px` stroke, round caps and joins.

## Green

Three uses, and no others:

- **Solid `#22c55e`** for something small that is on: a switch track, the filled part of a slider, a VOD's progress line, an icon.
- **The tint** `rgba(34,197,94,.15)` with `#4ade80` text for the one that is chosen, or open.
- **The focus ring.**

| Where | What is green |
|---|---|
| Control bar | Solid: the icon of a button that is on. Tint: the button whose menu is open |
| Menu | Solid: a switch that is on, a slider up to its thumb. the bar of the chosen quality. Tint: the chosen option or picture in a track, the skip step pointed at |
| Kick's chat settings | The icon of a row a script added, and the count on it |
| VOD card | The progress line, and the check before *Watched* |
| Chat | The check on the line about an unban, and on an unban in the history |
| Emotes | The favourite star, the picker tab's face, the plus of **Load more** |
| Side chat | The divider while it is pointed at or dragged; the chevron of the open **Show more** |

Text stays white or quiet grey except where the table names it. Notices over the video have no green; the stream info has it only on its viewers icon.

## Palette

| Colour | Use |
|---|---|
| `#121417` | Surface: menus, notices, the Mark watched button |
| `#181b1f` | Kick's surface: the emote preview, menu and suggestions |
| `#23272b` | Kick's raised grey: a highlighted suggestion, the notice about your own ban, the Mark watched button when pointed at |
| `#fff` | Primary text, icons at rest, switch thumbs |
| `#a9adb5` | Quiet text: values, notes, empty states, times, a bar button that is off (8.2:1 on `#121417`) |
| `#22c55e` | The accent: see *Green* |
| `#4ade80` | The accent as text, only on its own tint |
| `#fca5a5` | Red text: a destructive action, a ban |
| `#fb923c` | Amber: a timeout, the "!" of the Kick-changed warning |
| `#101013` | Only the square of `icon.svg` and the cut-outs in its filled mark |

White alphas (`rgba(255,255,255,…)`):

| Alpha | Use |
|---|---|
| `.05` | The hover wash in menus; the track behind options and pictures; the box of a line in chat |
| `.08` | Hairlines: the edge of a menu, notice or bar group, the line between rows. The fill of a text button, of a tag in chat, and of a quality bar above the chosen one |
| `.1` | The hover in Kick's control bar and emote grid, which mirrors Kick's own |
| `.14` | A text button when pointed at; scrollbar thumb; the side chat's divider at rest; the short lines in the skip strip |
| `.18` | A switch track when off; a slider after its thumb |
| `.28` | The rest of a progress line; disabled text; a quality bar below the chosen one |
| `.4` | The thin dividers in kick-fullscreen-chat's overlay chat; a quality bar pointed at |

Green (`rgba(34,197,94,…)`):

| Alpha | Use |
|---|---|
| `.15` | The tint behind what is chosen or open |

Surface over the video (`rgba(18,20,23,…)`):

| Alpha | Use |
|---|---|
| `.88` | The group in the control bar; a chip on a VOD card |

Surface-dark alphas (`rgba(9,11,15,…)`):

| Alpha | Use |
|---|---|
| `.3` | Kick's dialog shadow |
| `.6` | The dimming of a watched VOD's picture |

Red (`rgba(248,113,113,…)`):

| Alpha | Use |
|---|---|
| `.18` | A destructive row that is armed |

Amber (`rgba(251,146,60,…)`):

| Alpha | Use |
|---|---|
| `.12` | The Kick-changed warning's fill |
| `.35` | Its border |

Black (`rgba(0,0,0,…)`):

| Alpha | Use |
|---|---|
| `rgba(0,0,0,0)` | The clear end of a gradient over the video |
| `.4` | The shadow of a notice |
| `.5` | The shadow of a menu and of a slider's thumb; the soft halo in a text shadow |
| `.85` | Text shadow |

## Typography

Always the family stack: `Inter, "Inter Fallback", system-ui, -apple-system, "Segoe UI", sans-serif`. Kick loads Inter itself, so it costs no request. Nothing is smaller than `12px`, Kick's smallest text style, except the favourite star in the emote grid.

| Style | Use |
|---|---|
| `600 17px/1.3` | A menu page's title, `-.2px` letter spacing |
| `600 16px/1.3` | An emote's name in its menu |
| `400 14px/1.4` | Menu rows, the notice about your own ban, empty states |
| `600 14px/1.4` | A notice over the video |
| `600 14px/1.2` | Words in the control bar, the Mark watched button |
| `600 13px/1.4` | The name over a track of options |
| `600 14px/24px` | Chips on a VOD card |
| `600 14px/1.3` | An emote's name |
| `400 13px/1.4` | A moderation line in chat (Kick's own chat size) |
| `13px` | The word under a picture; a deleted message in the history |
| `12px` | Notes under rows; the word under a quality bar; the count on a filter; times and moderators in the history; the tag after a removed message, in `600` |

Numbers that line up or tick (times, counts) use `font-variant-numeric: tabular-nums`.

**Words stay whole.** Kick's panels set `word-break: break-all`, and UI mounted inside them inherits it, so a label short of room splits mid-word. Every script resets it on everything it paints: `:where(root, root *) { word-break: normal; overflow-wrap: break-word; }`. `:where()` keeps the reset at zero specificity.

## Shape and depth

**Radii.** The rounder the bigger: `20px` for menus; `14px` for a track, a notice and the group in the control bar; `12px` for rows; `10px` for what sits inside a track, a notice or the bar, and for a line in chat; `8px` for a chip; `6px` for a tag; `999px` and `50%` for switches and thumbs. Emote UI has Kick's: `18px` panels, `12px` cells and rows.

**Edge and shadow.** A surface of ours has a `1px` white `.08` edge. A menu's shadow is `0 20px 60px rgba(0,0,0,.5)`, a notice's `0 8px 28px rgba(0,0,0,.4)`. Emote panels have no edge and Kick's dialog shadow: `0 -1px 8px rgba(9,11,15,.3), 0 4px 32px rgba(9,11,15,.3)`. Nothing in chat or on a card has a shadow.

**Text over the video without a bar behind it** (the stream info's soft, glass and clear backdrops) has a shadow: `text-shadow: 0 1px 3px rgba(0,0,0,.85), 0 0 6px rgba(0,0,0,.5)`.

**No blur** behind anything, and nothing dims the page. The stream stays sharp behind a menu, so a change can be seen as it is made.

## Components

### Bar button

Everything a script offers for the player: quality (kick-quality-saver); chat and layout (kick-fullscreen-chat); 30 seconds back and forward (kick-vod-resume). Shared code: *the player's control bar*.

- It sits in Kick's control bar, in a slot of ours: `right`, before Kick's gear, or `left`, after Kick's play button. All scripts share one slot per side, sorted by `order`: quality, chat, layout on the right; back, forward on the left.
- Neighbours in a slot form one group: `40px` tall, `14px` corners, the surface at `.88`, a hairline edge, `3px` inside. A button in it is `34px` tall and at least `40px` wide, `10px` corners, a `20px` line icon with a `2px` stroke. The skip buttons' icon is `28px`, since it has a number in it.
- Hover and focus: white `.08`. On: green icon. Menu open: the green tint. Off: grey icon. Disabled: `opacity: .3`.
- Kick takes the bar out of the page when it fades and builds a new one when it returns, so the buttons are put back each time. Only when the pointer has moved over the player for four seconds without a bar (an ad) do they float in its top right corner, until it leaves. A bar that has faded is never a reason to float.
- `aria-label` and `title` say what a press does; `aria-pressed` for a toggle, `aria-expanded` for a button with a menu.
- Only a real press counts (`isTrusted`), and none within 350 ms of the window coming back to the front.
- A button whose menu is a whole page of settings may have its name beside the icon (**Layout**).
- A press that is held (450 ms) or a right click may open more of the same: kick-vod-resume's skip strip. The tooltip says so.

### Menu

Every setting and list: one column of rows, with pages. Shared code: *menu*.

- `340px` wide, `20px` corners, `#121417`, a hairline edge, the shadow, `12px` padding, at most `76vh` or `640px` tall. It opens above its button, clear of the seek bar (to the right from a button on the bar's left), and fades in over `.12s`. With no button to open from, it is centred. It stays with its button when that moves.
- **Header:** `56px`. The title on the left, a ✕ on the right; a back arrow before the title on inner pages.
- **Rows:** `44px`, `12px` corners, white label on the left, grey value on the right. Hover and focus: white `.05`.
  - *Page:* a `20px` grey line icon, the current value and a `›`.
  - *Choice:* the options sit side by side in a track (white `.05`, `14px` corners, `4px` inside), three to a line, or two by two when there are four. The chosen one has the green tint, `aria-pressed="true"`. A page with more than one track names each above it, `600 13px` grey.
  - *Pictures:* a choice that is easier seen than read is drawn: a small line picture over a `13px` word, in one track (kick-fullscreen-chat's four layouts). Grey, `#4ade80` on the tint when chosen.
  - *Scale:* a choice with an order is a row of bars in one track, lowest first, each higher than the last (`24px` to `92px`, `8px` corners) with a `12px` word under it: kick-quality-saver's qualities. The chosen bar is solid green, those below it white `.28`, those above it `.08`; with none chosen all are `.08`. What isn't on the scale (Auto, Off) is a track under it.
  - *Buttons:* things to do rather than choose use the same grid without the track, each on white `.08`.
  - *Switch:* `42×24px`; green track when on, white `.18` when off, a white `18px` thumb. The whole row flips it. It may have a `20px` grey line icon, as a page row does.
  - *Slider:* full width under its label, a `4px` line, green up to a white `18px` thumb, its value in white `600`.
  - *Action:* its words. A destructive one is `#fca5a5`; the first press arms it and the row splits into two buttons: the confirm words on red `.18`, and **Cancel**. Esc, Cancel or leaving the page disarms it. It isn't shown when there is nothing to clear.
  - *Value only:* no hover, since it isn't a control.
  - *Note:* `12px` grey, under the row it explains.
- A `1px` line separates groups. A longer list of switches is a page.
- **Strip:** a menu that is one row of steps has no header: as wide as its steps, `14px` corners, `3px` inside, `40px` steps in `600 14px`. The step pointed at has the green tint, and what it leads to stands in a small label above it. kick-vod-resume's skip strip: back on the left, forward on the right, the settings last. The press that opened it can slide to a step and let go there.
- **Order:** what applies right now · the choices · saved data with its destructive action · options, debug last.
- **Empty state:** centred grey text in place of the list.
- **Closing:** ✕, Esc, a click outside, leaving the page, entering or leaving fullscreen. Focus stays inside while open, arrow keys move between rows, and it returns to the button.
- **Kick-changed warning** (the self-check's result): first on the first page, only while a part has stopped working. Amber `.12`, a `1px` amber `.35` border, `12px` corners, an amber "!".
- A list with filters (Moderation history) has them as a track under the header, each with how many it holds.
- **Moderation history** is grouped by person, the latest action first: the name in white `600`, then a row per action with a `24px` round icon on white `.05`, the action in its colour, the moderator and time in grey on the right, and a deleted message's words under it.

### Notice

One line of text above the seek bar, at the left: "Resumed at 1:24:05 **Start over**". Shared code: *notice*.

- `600 14px/1.4` white on `#121417`, `14px` corners, a hairline edge and its shadow, `24px` from the side, `88px` from the bottom. No icon. At most one action, a `34px` button on white `.08`.
- `role="status"`. It goes after 8 seconds, waits while it is pointed at, and fades in over `.2s`.
- On a page without a player it is in the page's bottom corner.

### Lines and marks in chat

kick-chat-utils, without adding a node to a chat row: attributes and CSS only.

- **A ban, timeout or unban** is a line under the message it followed, on white `.05` with `10px` corners: a `16px` line icon (red, amber, green), the name in white `600`, the rest in grey.
- **A removed message** stays, its words in grey, with a small tag after it, `600 12px` on white `.08`, `6px` corners: "deleted" grey, "banned · mod" red, "timeout 10m · mod" amber.
- **Your own ban or timeout** is a `#23272b` row directly above the message box, with a ✕, until it is closed or lifted.

### Rows in Kick's chat settings

A clone of Kick's own row, chevron included, with our icon in green. An optional count sits where Kick puts a value, in green. It opens our menu where Kick's was, and the back arrow returns to Kick's.

### Emotes

- **Suggestions:** one strip of emotes above the message box, `#181b1f`, `12px` corners. Under it the highlighted emote's name, its provider and the key that inserts it. The highlighted one is on `#23272b`, as in Kick's own grid.
- **Preview and menu:** the emote large, its name in white, its provider in grey. A right click adds the actions under it, as rows with a `20px` grey line icon, like Kick's own menus.
- **In Kick's picker:** one section under another, as in Kick's own tabs. Each is a track (white `.05`, `14px` corners, `4px` inside) of `38px` emote cells with `10px` corners, white `.1` when pointed at. Its name stands above it in grey `600 13px`, as over any track, with how many emotes it has across from it in `12px`. Favourites and Recently used come first, then a category for each provider: 7TV in blue `#4da6ff`, BetterTTV in red `#ff6b6b`, FFZ in purple `#c084fc`. The colour is the name's and, at `.1`, the track's, and is used nowhere else. A long section ends with how many it shows, in grey `12px`, and **Load more** / **Show less** as text buttons with a `16px` disc in front: green with a plus, grey with a minus.

### VOD cards

- **Chip:** `24px` tall, `8px` corners, the surface at `.88`, `600 14px` white, `6px` in from the corner Kick leaves free. It says how much is left (*1h 38m left*), or *Watched* with a green check. When the length isn't known it says where you stopped.
- **Progress:** a `4px` line along the picture's bottom edge, green on white `.28`.
- **Watched:** the picture is dimmed with `rgba(9,11,15,.6)`, until it is pointed at.
- **Mark watched / unwatched** takes the chip's place while the card is pointed at: `#121417`, `8px` corners.

### Over the stream

kick-fullscreen-chat's stream info and overlay chat lie on moving video. The viewer sets how dark they are.

- **Stream info:** one bar with round ends, `56px` tall, the surface at `.88` with the usual edge and a notice's shadow. From the start: the `44px` round picture, `6px` in; the title (`700 15px`, two lines at most) over the name (`13px`, quiet text); a `1px` × `28px` white `.14` line; the channel's rank, the viewers and how long the stream has been live, each a `16px` icon and a number or a time (`600 14px`). The rank's icon is Kick's cyan, `#6ee7f9`, the viewers' is `#4ade80`, the clock's is the quiet grey `#a9adb5`. An icon says what the number is, so there are no words beside it. Kick's buttons, when they are on, go in a row outside the bar. The other backdrops (soft gradient, glass, none) are options with the same layout.
- **Overlay chat:** a gradient from its edge, not a box. Kick's own cards, pop-ups and message box on it stay solid.
- **Don't cover each other.** A notice stays beside a chat docked on the left (`--kfc-video-shift`, `--kfc-control-shift`). Anything new over the video has to look for the others first.

### Show more

The one text button in Kick's chat bar that folds points, Kicks and drops (`#kfc-bar-more`, `#kcu-bar-more`; keep the two alike): `32px` tall, grey `600 14px`, a chevron that turns up and goes green when open.

## States

| State | Bar button | Menu row | Text button |
|---|---|---|---|
| Hover | white `.08` | white `.05` | white `.14` |
| Keyboard focus | as hover, plus the ring | as hover, plus the ring | as hover, plus the ring |
| On / chosen | green icon | green tint, `#4ade80` text | — |
| Menu open | green tint | — | — |
| Off | grey icon | grey switch | — |
| Disabled | `opacity: .3`, no pointer events | not shown | — |

- **Focus ring:** `outline: 2px solid #22c55e`, `outline-offset: -2px`.
- **Write hover and focus together** (`:hover, :focus-visible`), so the keyboard sees what the mouse sees.
- A button clicked with the pointer blurs itself (`if (e.detail)`), or it would catch the player's Space and Enter. Keyboard presses keep focus.
- What isn't a control gets no hover.

## Motion

| Duration | Use |
|---|---|
| `.12s` | A menu or preview appearing; the divider's colour |
| `.15s` | The **Show more** chevron |
| `.18s` | Switches, with `cubic-bezier(.2,.8,.2,1)` for the thumb |
| `.2s` | A notice appearing |

Things fade, they don't fly. Under `@media (prefers-reduced-motion: reduce)` every keyframe animation and every transition that moves something is off; short colour fades may stay.

## Layers

| `z-index` | Use |
|---|---|
| `2147483647` | Menus and the emote preview |
| `2147483646` | kick-fullscreen-chat's divider and stream info |
| `99999` | The suggestion strip |
| `300` | Notices: above Kick's control bar (202), below Kick's menus (701) |
| `202`–`203` | Chips on a VOD card, level with Kick's |

UI that must appear in fullscreen is appended to the fullscreen element, not `document.body`.

## Accessibility and text

- Icon-only buttons and sliders carry an `aria-label` and a matching `title`; decorative icons are `aria-hidden`.
- Switches are `role="switch"` with `aria-checked`. Choices and toggles use `aria-pressed`. Notices are `role="status"`. Menus are `role="dialog"` with a name.
- Colour never carries a state alone: a thumb's place, a fill, a weight, a label or a word says it too.
- Every visible word comes from the script's translation tables and follows the language Kick is shown in. The same thing has the same word in every script. Check new words in the longest languages.
- Quiet text is `#a9adb5`, never fainter.

## Known gaps

Places where a script doesn't meet this file yet. Fix them when touching that code, and remove the line here (in every copy) once fixed.

- A bar button's place depends on finding Kick's gear and play button. When Kick renames both, the buttons float in the corner instead.
