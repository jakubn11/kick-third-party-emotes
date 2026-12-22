# kick-* family design

The shared design language of Jakub's Kick userscripts: **kick-chat-utils**, **kick-fullscreen-chat**, **kick-quality-saver**, **kick-third-party-emotes** and **kick-vod-resume**. Every UI element a script paints itself follows this file, so the five scripts read as one product.

**One file, five copies.** Every repo has this `DESIGN.md`, word for word. `test/family-style.js` (run by `test/run.sh`) fails when a sibling repo checked out next to this one has a different copy, when a family colour isn't listed in the palette below, and when a script uses an alpha this file doesn't document for that colour. To change the design, edit it in one repo, copy it to the other four, and change every script that has the component:

```bash
for r in kick-chat-utils kick-fullscreen-chat kick-quality-saver kick-third-party-emotes kick-vod-resume; do cp DESIGN.md "../$r/DESIGN.md"; done
```

Each repo's `AGENTS.md` (*UI Design System*) keeps only what is specific to that script: its components, its reasons for any exception, and its reference implementations. Where the two disagree, this file wins and the `AGENTS.md` section is stale.

## Principles

1. **Clone Kick before painting.** Where Kick has the element already (a menu row, a picker tab, a channel card), clone Kick's node and change what must change; its sizing then follows Kick's restyles. A clone that wears the family look drops Kick's `hover:` / `focus…:` / `active:` / `highlighted` classes: Kick's `!important` utilities live in a cascade layer, which beats any unlayered `!important` a script can write, so CSS alone can't override them.
2. **Kick's shapes and greys, our green.** Surfaces, corners, type and hover follow Kick's December 2026 design, so the scripts read as part of the page. `#22c55e` marks what is ours or switched on: a header mark, a tile, an on switch, an on button's icon. Kick's own neon `#53fc18` is never used for it. Never a large green surface or a green shadow.
3. **Separate by shade, not lines.** The page is `#090b0f`, a card `#181b1f`, a control on it `#23272b`. Cards, groups and chips have no border; only what floats over video or chat keeps a faint one.
4. **Opaque surfaces.** Floating UI sits on `#181b1f`. A tint is composited over that surface (`linear-gradient(tint, tint), #181b1f`), never painted alone, or the video shows through.
5. **Family colours only.** Every colour comes from the palette below, at an alpha this file documents for it. A script that needs another (a provider's brand colour, Kick's own neon on a cloned element) lists it in its `test/family-style.js` `EXCEPTIONS` with the reason.
6. **Literal values.** No CSS custom properties and no shared runtime: each script carries its own copy of the values, and this file is what keeps them equal.
7. **Paint as little as possible.** Each script lists its self-painted UI in its `AGENTS.md`. New UI is a design decision: add it to that list and follow this file.
8. **One icon grid.** Every script icon (`icon.svg`) is `108×108`: a `#101013` square with `24px` corners and a line glyph in `#22c55e`, `6px` stroke, round caps and joins.

## Palette

| Colour | Use |
|---|---|
| `#181b1f` | Surface: floating buttons, toasts, popups, cards |
| `#23272b` | Raised: chips, the lifted choice in a segmented control, an on button, buttons that sit on a card or toast |
| `#090b0f` | Sunken: a segmented control's track |
| `#fff` | Primary text, titles, labels, icons at rest |
| `#a9adb5` | Quiet text: status lines, notes, empty states, chips at rest, times (7.7:1 on `#181b1f`, 6.7:1 on `#23272b`) |
| `#22c55e` | The accent: header marks, tiles, the on switch, an on button's icon, the focus ring, slider thumbs, the resize divider |
| `#4ade80` | Green text on a green tint (selected toggle chips, tags) and kick-quality-saver's in-effect quality; `rgba(74,222,128,.72)` for a count on a selected chip |
| `#f87171` | Red: bans |
| `#fca5a5` | Red text: danger chips, the banned badge; `rgba(252,165,165,.72)` for a count on a pressed red chip |
| `#fb923c` | Amber: timeouts, the Kick-changed warning |
| `rgba(9,11,15,.6)` | Modal backdrop behind a centred settings card, outside fullscreen only |
| `#3b82f6` | Blue: a deleted message's mark in kick-chat-utils; `#60a5fa` is its text form on a blue tint, at the alphas the action colours use |
| `#101013` | Only the square of `icon.svg` and the cut-outs in its filled mark |

White alphas (`rgba(255,255,255,…)`):

| Alpha | Use |
|---|---|
| `.05` | The hover wash on every non-destructive control; the border of a floating surface; hairlines between list rows and in popups |
| `.1` | The hover in Kick's emote grid, which mirrors Kick's own |
| `.14` | Scrollbar thumb; slider tracks and dividers |
| `.28` | Disabled chip text |
| `.4` | Switch track border when off (3.8:1 against a card); the thin dividers in kick-fullscreen-chat's overlay chat |

Green alphas (`rgba(34,197,94,…)`):

| Alpha | Use |
|---|---|
| `.1` | Tile, tag and header-mark fill |
| `.12` | An unban toast card's tint |
| `.14` | Selected toggle chip; the unbanned badge |
| `.18` | Selected toggle chip on hover |
| `.22` | Tile and header-mark border |

Red alphas (`rgba(248,113,113,…)`):

| Alpha | Use |
|---|---|
| `.08` | A banned chat message's tint |
| `.12` | A banned toast card's tint |
| `.14` | A pressed Bans filter chip; the banned badge |
| `.18` | The armed danger chip; a pressed Bans filter chip on hover; the family rows count bubble |
| `.5` | The count bubble's border |

Red hover (`rgba(239,68,68,…)`):

| Alpha | Use |
|---|---|
| `.14` | The red hover tint: danger chips, unpin |

Amber alphas (`rgba(251,146,60,…)`):

| Alpha | Use |
|---|---|
| `.08` | A timed-out chat message's tint |
| `.12` | A timeout toast card's tint; the Kick-changed warning |
| `.14` | A pressed Timeouts filter chip; the timeout badge |
| `.18` | A pressed Timeouts filter chip on hover |
| `.35` | The Kick-changed warning's border |
| `.72` | The count on a pressed Timeouts filter chip |

Action colours mark moderation: red `rgb(248,113,113)` banned, amber `rgb(251,146,60)` timeout, green `rgb(34,197,94)` unban (its toast card tint is green `.12`), blue `rgb(59,130,246)` deleted. Surface shadows are `rgba(9,11,15,…)`; a switch thumb's and text's are black, `rgba(0,0,0,…)`; both at the alphas under *Shadows*.

## Typography

Always the family stack: `Inter, "Inter Fallback", system-ui, -apple-system, "Segoe UI", sans-serif`. Kick loads Inter itself, so it costs no request. Never a bare `sans-serif`, which falls back to the browser default on Windows. Nothing is smaller than `12px`, Kick's smallest text style, except the favourite star in the emote grid.

| Style | Use |
|---|---|
| `700 18px/1.3`, `letter-spacing: -.01em`, `#fff` | Card title |
| `400 14px/1.4` | Card body, empty states |
| `400 14px/1.3`, `#fff` | Switch rows, slider labels, pinned channels, menu items |
| `500 14px/1.35` | Toast text |
| `600 14px/1.2` | Floating buttons, popup headers, autocomplete code |
| `600 14px/1` | Chips |
| `600 13px/1` | Close glyph (✕) |
| `400 12px/1.35`, `#a9adb5` | Status line under a card title |
| `600 16px/1.3`, `#fff` | Section titles, in sentence case |
| `400 12px/1.4`, `#a9adb5` | Notes under a group or list |
| `600 12px/1` | Tags and badges |
| `600 12px/1.3` | Small text buttons (kick-chat-utils' Clear all) |

Numbers that line up (times, counts) use `font-variant-numeric: tabular-nums`.

**Words stay whole.** Kick's panels (chat settings, the emote picker, the chat) set `word-break: break-all`, and UI mounted inside them inherits it, so a label short of room splits mid-word. Every script resets it on everything it paints: `:where(root, root *) { word-break: normal; overflow-wrap: break-word; }` near the top of its stylesheet, one entry per root it mounts (inline styles get `wordBreak` / `overflowWrap`). `:where()` keeps the reset at zero specificity so a rule that wraps on purpose still wins. Button labels that must stay on one line add `white-space: nowrap` and `flex: none`, and their row wraps instead.

## Shape and depth

**Radii.** `6px` for tags; `8px` for controls, buttons and tooltips; `12px` for toasts, menus, menu rows, overlays and a segmented control's track; `16px` for the autocomplete panel; `18px` for cards; `9px` for a card's header mark; `999px` for pills, switches, slider tracks, badges and scrollbar thumbs; `50%` for dots and switch thumbs. A box inset in another keeps its corners concentric: outer radius = inner radius + inset (a `4px` inset around `8px` chips gives `12px`). The one reason to depart is mirroring Kick where the element sits inside Kick's own component (the emote picker's cells: `12px` in Kick's new design, `4px` in the old one; kick-vod-resume's `4px` card badge).

**Shadows.**
- Every floating surface (buttons, toasts, tooltips, menus, cards): `0 -1px 8px rgba(9,11,15,.3), 0 4px 32px rgba(9,11,15,.3)`, Kick's own dialog shadow
- Switch and slider thumbs: `0 1px 3px rgba(0,0,0,.5)`
- Text over video or an image (kick-fullscreen-chat's overlay chat and info overlay, kick-third-party-emotes' picker labels): `text-shadow: 0 1px 3px rgba(0,0,0,.85)`, optionally with a soft `0 0 6px rgba(0,0,0,.5)` halo
- Where a container clips the shadow (a scrolling stack), leave it off rather than cut it at a hard edge.

**Blur.** `backdrop-filter: blur(10px)` (with `-webkit-`) on floating buttons, toasts and popups. Leave it off where it only adds a compositing layer over the video for no visible effect (kick-fullscreen-chat's settings panel). A modal backdrop uses `blur(3px)`, and none in fullscreen: the stream stays sharp and undimmed behind settings, so a change can be seen as it is made.

## Components

### Floating button

Buttons over the player and on toasts: kick-fullscreen-chat's Chat and control buttons, kick-quality-saver's video button, kick-vod-resume's Start over, skip and settings buttons.

kick-vod-resume's **Mark watched / unwatched** button on a VOD card is not one of them: it sits inside Kick's card, so it is badge-sized like the card badge beside it (`1px 6px` padding, `600 13px/1.5`, `4px` corners). Making it 40px tall would cover the thumbnail.

- `#181b1f`, `1px solid rgba(255,255,255,.05)`, `8px` radius, the shadow, `blur(10px)`, `#fff` text in `600 14px/1.2`
- `40px` tall with `box-sizing: border-box`, `0 12px` padding with text, `40px` square when icon-only; a `20px` white icon. All are the same height, so they line up side by side.
- On a toast or in Kick's chat bar the button already sits on a surface: raised `#23272b`, no border, no shadow, no blur.
- One variant sits inside Kick's own chat bar rather than over the player: the **Show more** button that folds points, Kicks and drops (kick-fullscreen-chat's `#kfc-bar-more` in its side chat, kick-chat-utils' `#kcu-bar-more` in normal view). It is `32px` tall, Kick's row height beside its send button, with an `18px` icon and `0 11px 0 7px` padding. Open, its chevron turns up and goes green.
- Hover and focus: the white `.05` wash over its surface, faded with `transition: background .08s`
- On (a toggle that is on, a button whose panel is open): `#23272b` and a `#22c55e` icon (kick-vod-resume's `±`, which has no icon, takes green text). A one-shot action has no on state.
- Disabled: `opacity: .3; pointer-events: none`

### Toast

- `#181b1f`, `1px solid rgba(255,255,255,.05)`, `12px` radius, the shadow, `blur(10px)`, `10px 14px` padding, `500 14px/1.35` text
- Fades over `.2s`. A toast that slides in fades in place under reduced motion.
- `role="status"` so screen readers announce it.
- **Stays until closed** (kick-chat-utils' card about your own ban or timeout): no fade out, and the settings card's close button at its right end. Only for something the viewer must not miss.
- Allowed variants: an action-coloured `3px` left border with a `.12` tint (kick-chat-utils' moderation cards); no green at all on an error toast (kick-fullscreen-chat).
- **With a button** (kick-vod-resume's Start over): `6px 6px 6px 14px` padding and `14px` corners, so the button's `8px` corners nest `6px` in (14 = 8 + 6).

### Tag

A small green label for a value: kick-quality-saver's `.kqs-tag` and its video-button quality tag, kick-fullscreen-chat's live value beside a slider label.

- `600 12px/1`, `#4ade80` on `rgba(34,197,94,.1)`, no border, `4px 6px` padding, `6px` radius

### Settings card

kick-fullscreen-chat's settings panel, kick-quality-saver's settings card, kick-third-party-emotes' settings panel, kick-vod-resume's settings card and kick-chat-utils' Moderation history.

- **Card:** `#181b1f`, no border, `18px` radius, the shadow, `1rem` padding, `1.25rem` between groups (`1rem` in kick-chat-utils' history, which has one list), `400 14px/1.4` text. `max-height: 76vh` and it scrolls. Prefer grid rows to a flex column: in Safari a flex group came out a line short.
- **Scrollbar:** `8px` wide, transparent track with an `18px 0` margin when the card itself scrolls (so the thumb stops where the rounded corners begin), `rgba(255,255,255,.14)` thumb inset by a `2px` transparent border with `background-clip: padding-box`, `999px` radius. Under `@supports selector(::-webkit-scrollbar)` the card uses `overflow-y: scroll` and `padding-right: calc(1rem - 8px)`, so the track is always reserved and both insets stay equal.
- **Opening:** rises in with `.2s cubic-bezier(.16,1,.3,1)`. A centred card sits on the modal backdrop, which fades in over `.16s ease-out`; in fullscreen the backdrop is clear and only catches the click outside. A card anchored under a button fades and drops `8px` instead of scaling, so its edge doesn't slide.
- **Header:** a flex row with a `10px` gap. A `30px` mark (`9px` radius, `rgba(34,197,94,.1)` fill, `rgba(34,197,94,.22)` border, a flat `#22c55e` line icon), the title, then the close button pushed right.
- **Status line:** under the title, every card has one: `400 12px/1.35`, `#a9adb5`, one line with an ellipsis. The most important value comes first in `600`, the rest after ` · `. It updates as settings change. kick-quality-saver: the quality that applies now; kick-third-party-emotes: `<n> providers · <animation mode>`; kick-fullscreen-chat: `<Side by side | Overlay> · <chat width>`; kick-vod-resume: `Rewind <n> s · Saved VODs: <n>`; kick-chat-utils: `<n> actions · this tab`.
- **Group order:** what applies right now · the main choice · secondary choices · saved data with its destructive action · Options (debug last).
- **Close button:** `32px` square, `8px` radius, no fill, a white ✕ in `600 13px/1`; the `.05` wash on hover and focus. Closing loses nothing, so it isn't red.
- **Group:** a section title over its controls, `8px` apart, `role="group"` named like the label. A labelled setting that follows another one in the group takes `6px` more above it, so its label sits nearer its own control than the one before. No box: the title's line and the space between groups separate them. The title is bigger and bolder than the settings under it, with a `1px rgba(255,255,255,.05)` line `1rem` above it, so it is never smaller than its settings nor mistaken for one; weight alone is not enough.
- **Segmented control** (pick one, the picked chip `aria-pressed="true"`: emote size, animation mode, chat width, quality): Kick's own from its Chat appearance settings. A `#090b0f` track, `12px` radius, `4px` padding, no gap, holding `34px` chips with `0 2px` padding, no fill and `#a9adb5` text; the chosen one is `#23272b` with `#fff` text. Hover: `#fff` text. More choices than fit one row wrap into even columns on the same track. kick-quality-saver's quality that plays because of the global default is `#4ade80` text, not lifted.
- **Chip** (toggles and actions; a set of parts to show or hide, like kick-fullscreen-chat's stream info, is toggle chips two to a row): `min-height: 36px`, `0 .4rem` padding, `8px` radius, `600 14px/1`, `#23272b` fill, no border, `#a9adb5` text.
  - Hover and focus: the `.05` wash over `#23272b`, `#fff` text. Pressed: `transform: scale(.97)`.
  - Selected: `rgba(34,197,94,.14)` fill, `#4ade80` text (or the provider's or action's own colour in the same `.14`); on hover and focus `.18`.
  - Disabled: `rgba(255,255,255,.28)` text, `cursor: not-allowed`.
  - Danger: `#fca5a5` text, the red hover tint on hover and focus; armed, `rgba(248,113,113,.18)` fill.
  - Chips sit in a grid, `repeat(n, minmax(0, 1fr))` with a `6px` gap, so they share the row evenly.
  - Transition: `background .15s ease, color .15s ease, transform .1s ease`
- **Destructive actions:** the last item in the group whose data it clears, full width (`grid-template-columns: 1fr`), shown only when there is something to clear. The first click arms it: the row becomes two columns, the armed danger chip with the confirm label and a neutral **Cancel** chip. Cancel, Esc or closing the card disarms it.
- **Switch:** `40×24px`, `999px` radius. Off: no fill, `1px solid rgba(255,255,255,.4)`. On: `#22c55e` fill and border. A white `16px` thumb with the thumb shadow, `3px` in, travels `16px` over `.18s cubic-bezier(.2,.8,.2,1)`. The track fades its colours over `.18s ease`.
- **Switch rows:** a gap-less column with no hairlines. Each row has `7px 0` padding and `400 14px/1.3` text in `#fff`, under the bigger section title and its line. The whole row flips the switch, its words included. A block that ends its group takes `margin-bottom: -7px`, so the space under it matches the other groups.
- **Slider** (kick-fullscreen-chat's opacity and hide delay): a `6px` track in `rgba(255,255,255,.14)`, `999px` radius; a `16px` white thumb with a `2px solid #22c55e` border and the thumb shadow; the live value beside the label as a tag. The chat opacity slider's `14px` track previews the effect over a checkerboard instead.
- **List rows** (kick-chat-utils' Moderation history): grid columns `44px | minmax(0,1fr) | auto`, a `10px` column gap, `7px 0` padding and a `1px rgba(255,255,255,.05)` hairline between rows. The time in `#a9adb5` with tabular numbers; the user in `600` `#fff`; the moderator on a line of their own under the user, in `#a9adb5`; names wrap and are never cut, only a deleted message is one line with an ellipsis; a right-aligned badge (`999px` radius, `4px 8px` padding, `600 12px/1`) tinted `.14` in the action's colour: banned `#fca5a5`, timeout `#fb923c` with its duration, unbanned `#4ade80`, deleted `#60a5fa`. No hover fill: the rows aren't controls. A name that opens Kick's user card is underlined on hover and focus, and nothing else sets it apart. kick-quality-saver's pinned channels are shorter rows of name, quality and unpin (`4px 0` padding, no hairline, a `28px` unpin button).
- **Empty state:** in place of the list, inside its group, centred, `14px 10px` padding, `400 14px/1.4`, `#a9adb5`. Loading text uses the same layout with `role="status"`.
- **Note:** the note style, under the group it explains.
- **Kick-changed warning** (the self-check's result): first under the header, only while the self-check has found a part of the script that stopped working. Amber `.12` fill, `1px` amber `.35` border, `12px` radius, `10px 12px` padding; a `16px` `#fb923c` circle with a `#181b1f` `600 12px` "!", `8px` before the `600 14px/1.2` `#fff` title ("Kick changed something"), over `400 12px/1.4` `#a9adb5` text naming the parts, `4px` apart; `role="status"`. kick-vod-resume, whose card is rarely open, also shows the same words once per page load in the toast without a button, with the same tint, border and "!".

### Panels over the stream

kick-fullscreen-chat's stream info and its overlay chat lie on moving video, so they are the one place a surface may be see-through. The viewer sets how much.

- Text on them takes the text shadow; text on a solid card inside them doesn't.
- **Stream info:** Kick's own card, cloned, on one surface with no box inside it. `12px` radius, `.75rem 1rem` padding. Four backgrounds: soft (a black gradient, the default), solid (`#181b1f`, `18px` radius, `1rem` padding, the shadow), glass (`#090b0f` at three quarters of the chosen opacity, `blur(18px)`, a `1px` white `.14` inner edge) and none.
- **Overlay chat:** a dark fill at the chosen opacity with `blur(8px)`. Kick's own cards, pop-ups and message box on it stay solid.
- **One edge.** In fullscreen everything keeps kick-fullscreen-chat's `1.75rem` from the sides: its buttons and stream info, and kick-vod-resume's toast, skip buttons and settings card.
- **Don't cover each other.** Two scripts can want the same corner in fullscreen. The one that comes second makes room, through a CSS variable or a rect it reads: kick-chat-utils' cards start below the stream info, the stream info sits above kick-vod-resume's row (`--kvr-row-top`), and kick-vod-resume's row stays beside the overlay chat (`--kfc-control-inset`, `--kfc-control-shift`).

### Popups, menus and tooltips

- Tooltips: `#181b1f`, `1px solid rgba(255,255,255,.05)`, `8px` radius, the shadow, `blur(10px)`. Menus take `12px` and the autocomplete panel `16px`.
- Menu items: `8px` padding, `8px` radius, `400 14px/1.3`, the `.05` wash on hover and focus. The menu has `4px` padding, so its `12px` corners sit around the items' `8px`. A focused item shows the focus ring at `-2px`. A menu header is `600 14px/1.2`, `8px` padding, with a hairline under it.
- Autocomplete rows: full width, `#23272b` on hover; the row the keyboard is on also gets a `2px` `#22c55e` bar on its left, since the lift alone is too faint to find.
- Tooltips: a script that paints its own tooltip uses it on every control it adds, never the browser's `title` (kick-third-party-emotes: `data-kte-tip`). The others don't paint tooltips: an icon-only button there carries `aria-label` and a matching `title` (kick-quality-saver's video button only the label).

### Family rows in Kick's chat settings menu

Rows a script adds to Kick's chat settings menu (kick-chat-utils' Moderation history, kick-third-party-emotes' Third-party emotes):

- A clone of Kick's own row, with Kick's state classes stripped (see the principles), tagged `data-kick-family-row`
- A plain row like Kick's: `12px` corners and the `.05` wash on hover and focus. No card and no border.
- Kick's chevron becomes a `26px` tile: `8px` radius, `rgba(34,197,94,.1)` fill, `rgba(34,197,94,.22)` border, a `#22c55e` icon. The tile is what says a script added the row.
- **Count bubble** (kick-chat-utils' count of new bans on its row): a `19px` pill on the row's corner, `999px` radius, `0 5px` padding, `rgba(248,113,113,.18)` over `#181b1f`, `1px solid rgba(248,113,113,.5)`, `#fca5a5` text in `600 12px` with tabular numbers.
- The CSS block between `/* Family rows in Kick's chat settings menu` and `/* End of family rows` is identical in both scripts; `test/family-style.js` compares them.

### Marks on Kick's own UI

A script that annotates Kick's elements (kick-chat-utils' message badges, kick-vod-resume's card badge and progress bar) marks them in place with its own `data-*` attributes and CSS scoped to those, rather than wrapping or rebuilding Kick's nodes. A mark inside a Kick component follows that component's metrics, as the principles allow for radii.

## States

| State | Chips | Floating buttons, rows, menu items | Destructive (danger, unpin) |
|---|---|---|---|
| Hover | `.05` wash, `#fff` text | `.05` wash over the surface | red `.14` tint |
| Keyboard focus | as hover, plus the focus ring | as hover, plus the focus ring | as hover, plus the focus ring |
| Pressed | `scale(.97)` | — | `scale(.97)` |
| Selected / on | toggle: green `.14` fill, `#4ade80` text; pick-one: `#23272b`, `#fff` text | `#23272b`, green icon | armed: red `.18` |
| Disabled | dimmed, `cursor: not-allowed` | `opacity: .3`, no pointer events | dimmed |

- **One hover style.** Every non-destructive control hovers with Kick's light wash; green is kept for what is on. The one exception mirrors Kick: kick-third-party-emotes' `.kte-picker-btn` inside Kick's emote picker takes a white `.1` hover, as Kick's own grid does.
- **Focus ring:** `outline: 2px solid #22c55e` with `outline-offset: 2px`; `-2px` on a control whose container would clip the ring.
- **Write hover and focus together** (`:hover, :focus-visible`), so the keyboard sees what the mouse sees.
- A button clicked with the pointer that would otherwise keep focus and catch the player's Space/Enter blurs itself after the click (`if (e.detail)`), so keyboard activations keep focus.
- A row that isn't a control (a pinned channel, a history entry) gets no hover fill: the family fills only what you can click.

## Motion

| Duration | Use |
|---|---|
| `.08s` | Floating buttons' background |
| `.1s` | A chip or close button's press scale |
| `.12s` | Small fades: family rows, auto-hiding rows |
| `.15s ease` | Chip and close-button colours |
| `.16s ease-out` | Modal backdrop fade |
| `.18s` | Switches |
| `.2s` | Card rise, toast fade |

Easing: `cubic-bezier(.16,1,.3,1)` for a card rising in, `cubic-bezier(.2,.8,.2,1)` for a switch thumb, `ease` elsewhere.

**Reduced motion.** Under `@media (prefers-reduced-motion: reduce)` every keyframe animation and every transition that moves or scales something is turned off. Anything that slides fades in place instead. Short colour fades may stay. Motion run from script checks `matchMedia('(prefers-reduced-motion: reduce)')`.

## Layers

| `z-index` | Use |
|---|---|
| `2147483647` | UI that must sit above everything in fullscreen: kick-fullscreen-chat's controls and toast, kick-quality-saver's button while its card is open |
| `2147483646` | Settings card backdrops; kick-fullscreen-chat's resize divider and info overlay |
| `2147483000`–`2147483001` | Toast stacks and the panels opened beside them; kick-quality-saver's video button sits just under, at `2147482999` |
| `99999` | kick-third-party-emotes' autocomplete and emote menu |
| Chosen against Kick's live values | UI inside the player (kick-vod-resume's skip bar at `300`: above the control bar, below Kick's quality and speed menus) |

UI that must appear in fullscreen is appended to the fullscreen element, not `document.body`.

## Accessibility and text

- Icon-only buttons and sliders carry an `aria-label`; decorative icons are `aria-hidden`.
- Switches are `role="switch"` with `aria-checked`. Toggle chips expose their state with `aria-pressed`. Toasts are `role="status"`. Cards are `role="dialog"` with a name.
- Settings cards close on Esc, on a click outside and on their ✕, and keep keyboard focus inside while open: Tab from the last control wraps to the first, Shift+Tab from the first to the last, and a Tab from outside lands in the card. Every script with a card does this with the same `familyTrapTab(e, card)` function, called from the card's keydown listener; change all four copies together.
- Every visible word comes from the script's translation tables and follows the language Kick is shown in. The same thing has the same word in every script and every setting: a slider that makes something more solid is *opacity*, never the language's word for transparency. Words that must fit a fixed width (chips, badges) are checked in the longest languages.
- Quiet text is `#a9adb5`, never fainter: white at `.45` falls under WCAG AA (4.5:1) on `#181b1f`.

## Known gaps

Places where a script doesn't meet this file yet. Fix them when touching that code, and remove the line here (in every copy) once fixed.

None right now.
