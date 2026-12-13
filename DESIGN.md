# kick-* family design

The shared design language of Jakub's Kick userscripts: **kick-chat-utils**, **kick-fullscreen-chat**, **kick-quality-saver**, **kick-third-party-emotes** and **kick-vod-resume**. Every UI element a script paints itself follows this file, so the five scripts read as one product.

**One file, five copies.** Every repo has this `DESIGN.md`, word for word. `test/family-style.js` (run by `test/run.sh`) fails when a sibling repo checked out next to this one has a different copy, when a family colour isn't listed in the palette below, and when a script uses an alpha this file doesn't document for that colour. To change the design, edit it in one repo, copy it to the other four, and change every script that has the component:

```bash
for r in kick-chat-utils kick-fullscreen-chat kick-quality-saver kick-third-party-emotes kick-vod-resume; do cp DESIGN.md "../$r/DESIGN.md"; done
```

Each repo's `AGENTS.md` (*UI Design System*) keeps only what is specific to that script: its components, its reasons for any exception, and its reference implementations. Where the two disagree, this file wins and the `AGENTS.md` section is stale.

## Principles

1. **Clone Kick before painting.** Where Kick has the element already (a menu row, a picker tab, a channel card), clone Kick's node and change what must change; its sizing then follows Kick's restyles. A clone that wears the family look drops Kick's `hover:` / `focus…:` / `active:` / `highlighted` classes: Kick's `!important` utilities live in a cascade layer, which beats any unlayered `!important` a script can write, so CSS alone can't override them.
2. **One green accent per component.** `#22c55e` marks one thing — an icon, the selected state, a tile. Never a large green surface, a second green element, coloured accent borders or a green shadow.
3. **Opaque surfaces.** Floating UI sits on `#101013`. A tint is composited over that surface (`linear-gradient(tint, tint), #101013`), never painted alone, or the video shows through.
4. **Family colours only.** Every colour comes from the palette below, at an alpha this file documents for it. A script that needs another (a provider's brand colour, Kick's own neon on a cloned element) lists it in its `test/family-style.js` `EXCEPTIONS` with the reason.
5. **Literal values.** No CSS custom properties and no shared runtime: each script carries its own copy of the values, and this file is what keeps them equal.
6. **Paint as little as possible.** Each script lists its self-painted UI in its `AGENTS.md`. New UI is a design decision: add it to that list and follow this file.
7. **One icon grid.** Every script icon (`icon.svg`) is `108×108`: a `#101013` square with `24px` corners and a line glyph in `#22c55e`, `6px` stroke, round caps and joins.

## Palette

| Colour | Use |
|---|---|
| `#101013` | Surface: buttons, toasts, popups, cards, the family rows card |
| `#fff` | Primary text, titles |
| `#22c55e` | The accent: icons, header marks, tiles, the on switch, the resize divider |
| `#4ade80` | Green text on a green tint (selected chips, tags, the first value of a status line); `rgba(74,222,128,.72)` for quieter green text: a count on a selected chip, kick-quality-saver's in-effect chip |
| `#f87171` | Red: bans, the armed danger chip's border |
| `#fca5a5` | Red glyphs and text: close buttons, danger chips, the banned badge; `rgba(252,165,165,.72)` for a count on a pressed red chip |
| `#fb923c` | Amber: timeouts |
| `rgba(6,6,8,.6)` | Modal backdrop behind a centred settings card |

White alphas (`rgba(255,255,255,…)`):

| Alpha | Use |
|---|---|
| `.026` | Group fill inside a card |
| `.05` | Chip fill at rest; hairline between switch rows and between list rows |
| `.06` | Group border; the inset top highlight in shadows |
| `.09` | Chip border at rest |
| `.1` | Neutral border of every floating surface; the family rows card's hairline |
| `.14` | Switch track fill when off; scrollbar thumb; slider tracks and dividers |
| `.28` | Disabled chip text |
| `.35` | Switch track border when off (3.2:1 against a group) |
| `.45` | Section labels, notes, status lines, empty states, quiet glyphs, filter-chip counts, kick-fullscreen-chat's dimmed info icon (4.53:1 on `#101013`) |
| `.72` | Secondary text: the moderator on a kick-chat-utils card or history row, a toast's note |
| `.88` | Chip text, switch row text, Clear all text |

Green alphas (`rgba(34,197,94,…)`):

| Alpha | Use |
|---|---|
| `.07` | Selected chip's outer ring |
| `.1` | Hover tint on every non-destructive control; tile, tag and header-mark fill; the on switch's ring |
| `.12` | An unban toast card's tint |
| `.14` / `.5` | Selected chip fill / border; the unbanned badge's fill |
| `.18` / `.6` | Selected chip on hover (fill / border); a pressed button's tint |
| `.18` / `.5` | A tile on hover (fill / border) |
| `.22` | Tile, tag and header-mark border; the effective chip's border |
| `.65` | Focus ring; the on switch's border |

Red alphas (`rgba(248,113,113,…)`):

| Alpha | Use |
|---|---|
| `.07` | A pressed Bans filter chip's outer ring |
| `.08` | The armed danger chip's ring; a banned chat message's tint |
| `.12` | A banned toast card's tint |
| `.14` / `.5` | A pressed Bans filter chip (fill / border); the banned badge's fill; `.5` is also the border of the red hover |
| `.18` | The armed danger chip's fill; the family rows count bubble |
| `.18` / `.6` | A pressed Bans filter chip on hover (fill / border) |

Red hover (`rgba(239,68,68,…)`):

| Alpha | Use |
|---|---|
| `.14` | The red hover tint: close, danger chips, unpin |

Amber alphas (`rgba(251,146,60,…)`):

| Alpha | Use |
|---|---|
| `.07` | A pressed Timeouts filter chip's outer ring |
| `.08` | A timed-out chat message's tint |
| `.12` | A timeout toast card's tint |
| `.14` / `.5` | A pressed Timeouts filter chip (fill / border); the timeout badge's fill |
| `.18` / `.6` | A pressed Timeouts filter chip on hover (fill / border) |
| `.72` | The count on a pressed Timeouts filter chip |

Action colours mark moderation: red `rgb(248,113,113)` banned, amber `rgb(251,146,60)` timeout, green `rgb(34,197,94)` unban (its toast card tint is green `.12`). Shadows are always black, `rgba(0,0,0,…)`, at the alphas under *Shadows*.

## Typography

Always the family stack: `system-ui, -apple-system, "Segoe UI", sans-serif`. Never a bare `sans-serif`, which falls back to the browser default on Windows.

| Style | Use |
|---|---|
| `600 13.5px/1.2`, `letter-spacing: -.01em`, `#fff` | Card title |
| `500 13px/1.3` | Toast text |
| `500 13px/1.2` | Floating buttons |
| `600 13px/1.2` | Popup headers, autocomplete code |
| `600 13px/1` | Close glyph (✕) |
| `500 12px/1.35` | Card body, empty states |
| `600 12px/1` | Chips, switch rows |
| `600 12px/1.3` | Small text buttons (kick-chat-utils' Clear all) |
| `600 11px/1` | Badges in a list row |
| `500 11px/1.3`, `rgba(255,255,255,.45)` | Status line under a card title |
| `600 10px/1`, `letter-spacing: .09em`, uppercase, `rgba(255,255,255,.45)` | Section labels |
| `600 10px/1`, `letter-spacing: .02em` | Tags |
| `500 11px/1.45`, `rgba(255,255,255,.45)` | Notes under a group or list |

Numbers that line up (times, counts) use `font-variant-numeric: tabular-nums`.

**Words stay whole.** Kick's panels (chat settings, the emote picker, the chat) set `word-break: break-all`, and UI mounted inside them inherits it, so a label short of room splits mid-word. Every script resets it on everything it paints: `:where(root, root *) { word-break: normal; overflow-wrap: break-word; }` near the top of its stylesheet, one entry per root it mounts (inline styles get `wordBreak` / `overflowWrap`). `:where()` keeps the reset at zero specificity so a rule that wraps on purpose still wins. Button labels that must stay on one line add `white-space: nowrap` and `flex: none`, and their row wraps instead.

## Shape and depth

**Radii.** `8px` for controls, buttons, toasts and small popups; `11px` for groups; `14px` for cards and large panels; `9px` for a card's header mark; `5px` for tags and small pills; `999px` for pills, switches, slider tracks, badges and scrollbar thumbs; `50%` for dots and switch thumbs. A box inset in another keeps its corners concentric: outer radius = inner radius + inset (a `6px` inset around `8px` chips gives `14px`). The one reason to depart is mirroring Kick where the element sits inside Kick's own component (the emote picker's `4px` cells, kick-vod-resume's `4px` card badge).

**Shadows.**
- Small surfaces (buttons, toasts, tooltips, menus): `0 8px 24px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.06)`
- Cards and large panels: `0 24px 64px -16px rgba(0,0,0,.8), 0 2px 10px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.06)`
- Switch thumb: `0 1px 3px rgba(0,0,0,.5)`
- Text over video or an image (kick-fullscreen-chat's overlay chat and info overlay, kick-third-party-emotes' picker labels): `text-shadow: 0 1px 3px rgba(0,0,0,.85)`, optionally with a soft `0 0 6px rgba(0,0,0,.5)` halo
- Where a container clips the outer shadow (a scrolling stack), keep only the inset highlight rather than a shadow cut off at a hard edge.

**Blur.** `backdrop-filter: blur(10px)` (with `-webkit-`) on floating buttons, toasts and popups. Leave it off where it only adds a compositing layer over the video for no visible effect (kick-fullscreen-chat's settings panel). A modal backdrop uses `blur(3px)`.

## Components

### Floating button

Buttons over the player and on toasts: kick-fullscreen-chat's Chat and control buttons, kick-quality-saver's video button, kick-vod-resume's Start over and skip buttons.

kick-vod-resume's **Mark watched / unwatched** button on a VOD card is not one of them: it sits inside Kick's card, so it is badge-sized like the card badge beside it (`1px 6px` padding, `600 13px/1.5`, `4px` corners). Making it 34px tall would cover the thumbnail.

- `#101013`, `1px solid rgba(255,255,255,.1)`, `8px` radius, the small shadow, `blur(10px)`, `#fff` text in `500 13px/1.2`
- Padding `7px 12px` with text, `7px` icon-only; an `18px` icon in `#22c55e`. Every one is 34px tall, so they line up side by side: a text-only button sets `min-height: 34px` with `box-sizing: border-box`, since its text alone comes out at about 32px.
- One variant sits inside Kick's own chat bar rather than over the player: the **Show more** button that folds points, Kicks and drops (kick-fullscreen-chat's `#kfc-bar-more` in its side chat, kick-chat-utils' `#kcu-bar-more` in normal view). It is `32px` tall, Kick's row height beside its send button, with `0 11px 0 7px` padding and no blur, since its surface is opaque. Open, it takes the pressed tint and its chevron turns up.
- Hover and focus: `linear-gradient(rgba(34,197,94,.1), rgba(34,197,94,.1)), #101013`, faded with `transition: background .08s`
- Pressed (a toggle that is on): `linear-gradient(rgba(34,197,94,.18), rgba(34,197,94,.18)), #101013` with a `rgba(34,197,94,.5)` border. A one-shot action has no pressed state.
- Disabled: `opacity: .3; pointer-events: none`

### Toast

- `#101013`, `1px solid rgba(255,255,255,.1)`, `8px` radius, the small shadow, `blur(10px)`, `8px 12px` padding, `500 13px/1.3` text
- Fades over `.2s`. A toast that slides in fades in place under reduced motion.
- `role="status"` so screen readers announce it.
- Allowed variants: an action-coloured `3px` left border with a `.12` tint (kick-chat-utils' moderation cards); no green at all on an error toast (kick-fullscreen-chat).
- **With a button** (kick-vod-resume's Start over): `6px 6px 6px 12px` padding and `14px` corners, so the button's `8px` corners nest `6px` in (14 = 8 + 6). A plain toast keeps `8px`.

### Tag

A small green label for a value: kick-quality-saver's `.kqs-tag` and its video-button quality tag, kick-fullscreen-chat's live value beside a slider label.

- `600 10px/1`, `letter-spacing: .02em`, `#4ade80` on `rgba(34,197,94,.1)`, `1px solid rgba(34,197,94,.22)`, `3px 5px` padding, `5px` radius

### Settings card

kick-fullscreen-chat's settings panel, kick-quality-saver's settings card, kick-third-party-emotes' settings panel and kick-chat-utils' Moderation history.

- **Card:** `#101013`, `1px solid rgba(255,255,255,.1)`, `14px` radius, the card shadow, `1rem` padding, `.7rem` gap, `500 12px/1.35` text. `max-height: 76vh` and it scrolls. Prefer grid rows to a flex column: in Safari a flex group came out a line short.
- **Scrollbar:** `8px` wide, transparent track, `rgba(255,255,255,.14)` thumb inset by a `2px` transparent border with `background-clip: padding-box`, `999px` radius. Under `@supports selector(::-webkit-scrollbar)` the card uses `overflow-y: scroll` and `padding-right: calc(1rem - 8px)`, so the track is always reserved and both insets stay equal.
- **Opening:** rises in with `.2s cubic-bezier(.16,1,.3,1)`. A centred card sits on the modal backdrop, which fades in over `.16s ease-out`. A card anchored under a button fades and drops `8px` instead of scaling, so its edge doesn't slide.
- **Header:** a flex row with a `10px` gap. A `30px` mark (`9px` radius, `rgba(34,197,94,.1)` fill, `rgba(34,197,94,.22)` border, a flat `#22c55e` line icon), the title, then the close button pushed right.
- **Status line:** under the title, every card has one: `500 11px/1.3`, `rgba(255,255,255,.45)`, one line with an ellipsis. The most important value comes first in `600` `#4ade80`, the rest after ` · `. It updates as settings change. kick-quality-saver: the quality that applies now; kick-third-party-emotes: `<n> providers · <animation mode>`; kick-fullscreen-chat: `<Side by side | Overlay> · <chat width>`; kick-chat-utils: `<n> actions · this tab`.
- **Group order:** what applies right now · the main choice · secondary choices · saved data with its destructive action · Options (debug last).
- **Close button:** `28px` square, `8px` radius, chip surface (`rgba(255,255,255,.05)` fill, `.09` border), `#fca5a5` ✕ in `600 13px/1`. Hover and focus: `rgba(239,68,68,.14)` fill, `rgba(248,113,113,.5)` border.
- **Group:** `.7rem` padding, `11px` radius, `rgba(255,255,255,.026)` fill, `1px solid rgba(255,255,255,.06)`, `.6rem` gap, headed by a section label.
- **Chip:** `min-height: 32px`, `0 .4rem` padding, `8px` radius, `600 12px/1`, `rgba(255,255,255,.05)` fill, `.09` border, `.88` text.
  - Hover and focus: the green `.1` tint as fill (`rgba(34,197,94,.1)`), border unchanged, `#fff` text. Pressed: `transform: scale(.97)`.
  - Selected: `rgba(34,197,94,.14)` fill, `rgba(34,197,94,.5)` border, `#4ade80` text, `0 0 0 3px rgba(34,197,94,.07)` ring; on hover and focus `.18` / `.6`.
  - Disabled: `rgba(255,255,255,.02)` fill, `.05` border, `.28` text, `cursor: not-allowed`, no ring.
  - Danger: `#fca5a5` text, the red hover tint on hover and focus; armed, `rgba(248,113,113,.18)` fill, `#f87171` border, `rgba(248,113,113,.08)` ring.
  - Chips sit in a grid, `repeat(n, minmax(0, 1fr))` with a `6px` gap, so they share the row evenly.
  - Transition: `background .15s ease, border-color .15s ease, color .15s ease, transform .1s ease`
- **Destructive actions:** the last item in the group whose data it clears, full width (`grid-template-columns: 1fr`), shown only when there is something to clear. The first click arms it: the row becomes two columns, the armed danger chip with the confirm label and a neutral **Cancel** chip. Cancel, Esc or closing the card disarms it.
- **Switch:** `34×19px`, `999px` radius. Off: `rgba(255,255,255,.14)` fill, `.35` border. On: `#22c55e` fill, `rgba(34,197,94,.65)` border, `0 0 0 3px rgba(34,197,94,.1)` ring. A white `13px` thumb with the thumb shadow travels `15px` over `.18s cubic-bezier(.2,.8,.2,1)`. The track fades its colours over `.18s ease`.
- **Switch rows:** a gap-less column. Each row has `7px 0` padding, `600 12px/1` text in `rgba(255,255,255,.88)` and a `1px solid rgba(255,255,255,.05)` hairline above every row but the first. A block that ends its group takes `margin-bottom: -7px`, so the group's padding is equal top and bottom.
- **List rows** (kick-chat-utils' Moderation history): compact rows in the list group, grid columns `40px | minmax(0,1fr) | auto`, a `10px` column gap, `7px 0` padding and a `1px rgba(255,255,255,.05)` hairline between rows; the group's padding is pulled back `7px` top and bottom. The time in `.45` with tabular numbers; the user in `600` `#fff`, then "by <mod>" in `.72`, one line with an ellipsis; a right-aligned badge (`999px` radius, `3px 7px` padding, `600 11px/1`) tinted `.14` in the action's colour: banned `#fca5a5`, timeout `#fb923c` with its duration, unbanned `#4ade80`. No hover fill: the rows aren't controls.
- **Empty state:** in place of the list, inside its group, centred, `14px 10px` padding, `500 12px/1.35`, `rgba(255,255,255,.45)`. Loading text uses the same layout with `role="status"`.
- **Note:** the note style, under the group it explains.

### Popups, menus and tooltips

- Small popups (tooltip, context menu): `#101013`, `1px solid rgba(255,255,255,.1)`, `8px` radius, the small shadow, `blur(10px)`. Large ones (the autocomplete panel) take `14px` and the card shadow.
- Rows and menu items: `rgba(34,197,94,.1)` on hover and focus, with no border change.
- Menus work like the family rows: no padding, so full-width rows meet the menu's edges, and the end rows take the menu's corners (`7px`: `8px` less the `1px` border), so their hover and focus ring follow it; the rows between stay square. A focused item shows the focus ring at `-2px`, since the menu clips its overflow. A menu header is `600 13px/1.2`, `7px 12px` padding.
- Tooltips: a script that paints its own tooltip uses it on every control it adds, never the browser's `title` (kick-third-party-emotes: `data-kte-tip`). The others don't paint tooltips: an icon-only button there carries `aria-label` and a matching `title`.

### Family rows in Kick's chat settings menu

Rows a script adds to Kick's chat settings menu (kick-chat-utils' Moderation history, kick-third-party-emotes' Third-party emotes):

- A clone of Kick's own row, with Kick's state classes stripped (see the principles), tagged `data-kick-family-row`
- Together they sit on one `#101013` card with a `rgba(255,255,255,.1)` hairline border and `10px` outer corners, set `8px` apart from Kick's rows. The first and last rows add no padding of their own, so a hovered end row stays centred.
- Kick's chevron becomes a `26px` tile: `8px` radius, `rgba(34,197,94,.1)` fill, `rgba(34,197,94,.22)` border, a `#22c55e` icon.
- Hover and focus: the green tint over `#101013`, the tile going to `.18` fill and `.5` border.
- **Count bubble** (kick-chat-utils' count of new bans on its row): a `19px` pill on the row's corner, `999px` radius, `0 5px` padding, `rgba(248,113,113,.18)` over `#101013`, `1px solid rgba(248,113,113,.5)`, `#fca5a5` text in `600 11px` with tabular numbers.
- The CSS block between `/* Family rows in Kick's chat settings menu` and `/* End of family rows` is identical in both scripts; `test/family-style.js` compares them.

### Marks on Kick's own UI

A script that annotates Kick's elements (kick-chat-utils' message badges, kick-vod-resume's card badge and progress bar) marks them in place with its own `data-*` attributes and CSS scoped to those, rather than wrapping or rebuilding Kick's nodes. A mark inside a Kick component follows that component's metrics, as the principles allow for radii.

## States

| State | Neutral controls (chips, tiles) | Floating buttons, rows, menu items | Destructive (close, danger, unpin) |
|---|---|---|---|
| Hover | green `.1` tint, border unchanged, `#fff` text | green `.1` tint over `#101013` | red `.14` tint, `.5` red border |
| Keyboard focus | as hover, plus the focus ring | as hover, plus the focus ring | as hover, plus the focus ring |
| Pressed | `scale(.97)` | — | `scale(.97)` |
| Selected / on | green `.14` fill, `.5` border, `#4ade80` text, `.07` ring | green `.18` tint, `.5` green border | armed: red `.18`, `#f87171` border, `.08` ring |
| Disabled | dimmed, `cursor: not-allowed` | `opacity: .3`, no pointer events | dimmed |

- **One hover style.** Every non-destructive control hovers with the family green tint. The one exception mirrors Kick: kick-third-party-emotes' `.kte-picker-btn` inside Kick's emote picker takes a white `.1` hover, as Kick's own grid does.
- **Focus ring:** `outline: 2px solid rgba(34,197,94,.65)` with `outline-offset: 2px`; `-2px` on a row whose container would clip the ring.
- **Write hover and focus together** (`:hover, :focus-visible`), so the keyboard sees what the mouse sees.
- A button clicked with the pointer that would otherwise keep focus and catch the player's Space/Enter blurs itself after the click (`if (e.detail)`), so keyboard activations keep focus.
- A row that isn't a control (a pinned channel, a history entry) gets no hover fill: the family fills only what you can click.

## Motion

| Duration | Use |
|---|---|
| `.08s` | Floating buttons' background |
| `.1s` | A chip or close button's press scale |
| `.12s` | Small fades: family rows, tiles, auto-hiding rows |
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
| `2147483000`–`2147483001` | Toast stacks and the panels opened beside them |
| Chosen against Kick's live values | UI inside the player (kick-vod-resume's skip bar at `300`: above the control bar, below Kick's quality and speed menus) |

UI that must appear in fullscreen is appended to the fullscreen element, not `document.body`.

## Accessibility and text

- Icon-only buttons carry an `aria-label`; decorative icons are `aria-hidden`.
- Switches are `role="switch"` with `aria-checked`. Toggle chips expose their state with `aria-pressed`. Toasts are `role="status"`. Cards are `role="dialog"` with a name.
- Settings cards close on Esc, on a click outside and on their ✕, and keep keyboard focus inside while open: Tab from the last control wraps to the first, Shift+Tab from the first to the last, and a Tab from outside lands in the card. Every script with a card does this with the same `familyTrapTab(e, card)` function, called from the card's keydown listener; change all four copies together.
- Every visible word comes from the script's translation tables and follows the language Kick is shown in. Words that must fit a fixed width (chips, badges) are checked in the longest languages.
- Quiet text is never fainter than `rgba(255,255,255,.45)` on `#101013` (4.53:1, WCAG AA at 10–11px).

## Known gaps

Places where a script doesn't meet this file yet. Fix them when touching that code, and remove the line here (in every copy) once fixed.

None right now.
