# kick-* family design

The shared design language of Jakub's Kick userscripts: **kick-chat-utils**, **kick-fullscreen-chat**, **kick-quality-saver**, **kick-third-party-emotes** and **kick-vod-resume**. The scripts are **part of Kick**: what they add sits in Kick's own places, in Kick's own shapes, and green marks what is on or ours.

**One file, five copies.** Every repo has this `DESIGN.md`, word for word. `test/family-style.js` (run by `test/run.sh`) fails when a sibling repo checked out next to this one has a different copy, when a family colour isn't listed in the palette below, when a script uses an alpha this file doesn't document for that colour, and when two scripts' copies of the shared code differ. To change the design, edit it in one repo, copy it to the other four, and change every script that has the component:

```bash
for r in kick-chat-utils kick-fullscreen-chat kick-quality-saver kick-third-party-emotes kick-vod-resume; do cp DESIGN.md "../$r/DESIGN.md"; done
```

Each repo's `AGENTS.md` (*UI Design System*) keeps only what is specific to that script. Where the two disagree, this file wins and the `AGENTS.md` section is stale.

## Principles

1. **Use Kick's places.** A control for the player goes in the player's control bar. A setting goes in a menu. Something that happened in chat is a line in chat. A mark on a VOD goes on its card. Nothing of ours floats over the video in a box, except a menu the viewer opened.
2. **Use Kick's shapes.** Size, corners, greys and hover follow Kick's December 2026 design. Where Kick has the element already (a menu row, a picker tab, a bar button), clone it or wear its classes, so it follows Kick's restyles.
3. **Green is ours, and means on.** `#22c55e` marks what is switched on, chosen, focused or a script's own: see *Green*. Never a large green surface, a green border around a box over the video, or a green shadow. Kick's own neon `#53fc18` is never used.
4. **Say it in words.** Notices are plain text with at most one underlined action. No icons to decode, no cards to close.
5. **Family colours only.** Every colour comes from the palette below, at an alpha this file documents for it. A script that needs another lists it in its `test/family-style.js` `EXCEPTIONS` with the reason.
6. **Literal values, copied code.** No CSS custom properties for colours and no shared runtime. The code every script needs (the bar, the notice, the menu) is pasted into each one between `── Family: …` and `── End of family`, and has to stay identical: change it in every script at once.
7. **Paint as little as possible.** Each script lists its self-painted UI in its `AGENTS.md`. New UI is a design decision: add it to that list and follow this file.
8. **Never touch Kick's nodes.** Only add ours, and mark Kick's with an attribute. Moving, wrapping or removing a node React owns can crash the page.
9. **One icon grid.** Every script icon (`icon.svg`) is `108×108`: a `#101013` square with `24px` corners and a line glyph in `#22c55e`, `6px` stroke, round caps and joins.

## Green

`#22c55e`, solid, never as a tint. It is the family's one accent.

| Where | What is green |
|---|---|
| Control bar | The icon of a button that is on, or whose menu is open |
| Menu | The switch track when on, the check on the chosen row, a pin, a slider and its live value |
| Notice | The underlined action |
| Kick's chat settings | The icon of a row a script added, and the count on it |
| VOD card | The progress line, and the word *Watched* |
| Moderation history | The filter in use |
| Chat | The check on the line about an unban |
| Emotes | The ring around the highlighted suggestion, the favourite star, the picker tab's face |
| Side chat | The divider while it is pointed at or dragged; the chevron of the open **Show more** |
| Everywhere | The focus ring |

Text stays white or quiet grey except where the table names it. The stream info over the video has no green.

## Palette

| Colour | Use |
|---|---|
| `#181b1f` | Surface: menus, the emote preview, the suggestion strip, the Mark watched button |
| `#23272b` | Raised: the chosen row in a menu, the notice about your own ban, a highlighted suggestion |
| `#fff` | Primary text, icons at rest, switch thumbs |
| `#a9adb5` | Quiet text: values, notes, empty states, times, a bar button that is off (7.7:1 on `#181b1f`) |
| `#22c55e` | The accent (7.6:1 on `#181b1f`): see *Green* |
| `#fca5a5` | Red text: a destructive action, a ban |
| `#fb923c` | Amber: a timeout, the "!" of the Kick-changed warning |
| `#101013` | Only the square of `icon.svg` and the cut-outs in its filled mark |

White alphas (`rgba(255,255,255,…)`):

| Alpha | Use |
|---|---|
| `.05` | The hover wash in menus and chat; the line between groups of rows |
| `.1` | The hover in Kick's control bar and emote grid, which mirrors Kick's own |
| `.14` | Scrollbar thumb; the side chat's divider at rest |
| `.28` | A switch track when off; the rest of a progress line; disabled text |
| `.4` | The thin dividers in kick-fullscreen-chat's overlay chat |

Surface-dark alphas (`rgba(9,11,15,…)`):

| Alpha | Use |
|---|---|
| `.3` | The shadow |
| `.6` | The dimming of a watched VOD's picture |
| `.65` | A chip on a VOD card, Kick's own tint |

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
| `.5` | The soft halo in a text shadow |
| `.85` | Text shadow |

## Typography

Always the family stack: `Inter, "Inter Fallback", system-ui, -apple-system, "Segoe UI", sans-serif`. Kick loads Inter itself, so it costs no request. Nothing is smaller than `12px`, Kick's smallest text style, except the favourite star in the emote grid.

| Style | Use |
|---|---|
| `600 16px/1.3` | A menu page's title |
| `400 14px/1.4` | Menu rows, the notice about your own ban, empty states |
| `600 14px/1.4` | A notice over the video |
| `600 14px/1.2` | Words in the control bar, small text buttons, the Mark watched button |
| `600 14px/20px` | Chips on a VOD card |
| `600 14px/1.3` | An emote's name |
| `400 13px/1.4` | A moderation line in chat (Kick's own chat size) |
| `12px` | Notes under rows; the tag after a removed message, in `600` |

Numbers that line up or tick (times, counts) use `font-variant-numeric: tabular-nums`.

**Words stay whole.** Kick's panels set `word-break: break-all`, and UI mounted inside them inherits it, so a label short of room splits mid-word. Every script resets it on everything it paints: `:where(root, root *) { word-break: normal; overflow-wrap: break-word; }`. `:where()` keeps the reset at zero specificity.

## Shape and depth

**Radii.** `8px` for buttons and icon buttons; `12px` for menu rows, the suggestion strip, the emote preview and the own-ban notice; `18px` for menus; `999px` and `50%` for switches and dots. The one reason to depart is an element inside Kick's own component: the emote picker's cells in Kick's old design and the chips on a VOD card are `4px`.

**Shadow.** One, Kick's own dialog shadow, on menus and the emote preview: `0 -1px 8px rgba(9,11,15,.3), 0 4px 32px rgba(9,11,15,.3)`. Nothing in the control bar, in chat or on a card has one.

**Text over the video** has no box, so it has a shadow: `text-shadow: 0 1px 3px rgba(0,0,0,.85), 0 0 6px rgba(0,0,0,.5)`.

**No blur** behind anything, and nothing dims the page. The stream stays sharp behind a menu, so a change can be seen as it is made.

## Components

### Bar button

Everything a script offers for the player: quality (kick-quality-saver); stream info, layout, chat and settings (kick-fullscreen-chat); 30 seconds back and forward (kick-vod-resume). Shared code: *the player's control bar*.

- It sits in Kick's control bar, in a slot of ours: `right`, before Kick's gear, or `left`, after Kick's play button. All scripts share one slot per side, sorted by `order`: quality, stream info, layout, chat, settings on the right; back, forward on the left.
- It wears the class names of Kick's gear, plus its measured size: `48px` square, `8px` corners, a `20px` line icon with a `2px` stroke. The skip buttons' icon is `28px`, since it has a number in it.
- Hover, focus and open: white `.1`. On, or menu open: green icon. Off: grey icon. Disabled: `opacity: .3`.
- Kick takes the bar out of the page when it fades and builds a new one when it returns, so the buttons are put back each time. Without a bar to be found, they float in the player's top right corner while the pointer is over it.
- `aria-label` and `title` say what a press does; `aria-pressed` for a toggle, `aria-expanded` for a button with a menu.
- Only a real press counts (`isTrusted`), and none within 350 ms of the window coming back to the front.
- A press that is held (450 ms) or a right click may open more of the same: kick-vod-resume's other steps. The tooltip says so.

### Menu

Every setting and list: like Kick's own settings menu, one column of rows, with pages. Shared code: *menu*.

- `320px` wide, `18px` corners, `#181b1f`, the shadow, `8px` padding, at most `76vh` or `560px` tall. It opens above its button, clear of the seek bar, and fades in over `.12s`. With no button to open from, it is centred.
- **Header:** `44px`. A back arrow on inner pages, the title, a ✕.
- **Rows:** `44px`, `12px` corners, `12px` side padding, white label on the left, grey value on the right. Hover and focus: white `.05`.
  - *Page:* the current value and a `›`. One page per setting with choices, so the first page fits without scrolling.
  - *Choice:* the chosen one is lifted to `#23272b` with a green check, `aria-pressed="true"`.
  - *Switch:* `36×20px`; green track when on, white `.28` when off, a white `14px` thumb. The whole row flips it.
  - *Slider:* full width under its label, green, with its value in green.
  - *Action:* its words. A destructive one is `#fca5a5`; the first press arms it and the row splits into the confirm words on red `.18` and **Cancel**. Esc, Cancel or leaving the page disarms it. It isn't shown when there is nothing to clear.
  - *Value only:* no hover, since it isn't a control.
  - *Note:* `12px` grey, under the row it explains.
- A `1px` line separates groups. No section titles: a group that needs one is a page.
- **Order:** what applies right now · the choices · saved data with its destructive action · options, debug last.
- **Empty state:** centred grey text in place of the list.
- **Closing:** ✕, Esc, a click outside, leaving the page, entering or leaving fullscreen. Focus stays inside while open, arrow keys move between rows, and it returns to the button.
- **Kick-changed warning** (the self-check's result): first on the first page, only while a part has stopped working. Amber `.12`, a `1px` amber `.35` border, `12px` corners, an amber "!".
- A list with filters (Moderation history) has them as plain words in a row under the header; the one in use is green.

### Notice

One line of text above the seek bar, at the left: "Resumed at 1:24:05 **Start over**". Shared code: *notice*.

- `600 14px/1.4` white with the text shadow, `24px` from the side, `88px` from the bottom. No box and no icon. At most one action, green and underlined.
- `role="status"`. It goes after 8 seconds, waits while it is pointed at, and fades in over `.2s`.
- On a page without a player it is in the page's bottom corner.

### Lines and marks in chat

kick-chat-utils, without adding a node to a chat row: attributes and CSS only.

- **A ban, timeout or unban** is a line under the message it followed: a `16px` line icon (red, amber, green), the name in white `600`, the rest in grey.
- **A removed message** stays, its words in grey, with a small tag after it: "(deleted)" grey, "(banned · mod)" red, "(timeout 10m · mod)" amber. No fill and no border.
- **Your own ban or timeout** is a `#23272b` row directly above the message box, with a ✕, until it is closed or lifted.

### Rows in Kick's chat settings

A clone of Kick's own row, chevron included, with our icon in green. An optional count sits where Kick puts a value, in green. It opens our menu where Kick's was, and the back arrow returns to Kick's.

### Emotes

- **Suggestions:** one strip of emotes above the message box, `#181b1f`, `12px` corners. Under it the highlighted emote's name, its provider and the key that inserts it. The highlighted one is on `#23272b` with a `2px` green ring inside its edge.
- **Preview and menu:** the emote large, its name in white, its provider in grey. A right click adds the actions under it, as menu rows.
- **In Kick's picker:** sections with Kick's plain headings, Kick's cell size and hover. Providers are words, never brand colours.

### VOD cards

- **Chip:** exactly Kick's: `20px` tall, `4px` corners, `rgba(9,11,15,.65)`, `600 14px`, `6px` in from the corner Kick leaves free. It says where you stopped, or *Watched* in green.
- **Progress:** a `4px` line along the picture's bottom edge, green on white `.28`.
- **Watched:** the picture is dimmed with `rgba(9,11,15,.6)`, until it is pointed at.
- **Mark watched / unwatched** takes the chip's place while the card is pointed at: `#181b1f`, `8px` corners.

### Over the stream

kick-fullscreen-chat's stream info and overlay chat lie on moving video. The viewer sets how dark they are.

- **Stream info:** two lines of text, the title and then name · category · viewers, on a gradient that fades from the edge of the video. The other backdrops (solid, glass, none) are options. No border and no green.
- **Overlay chat:** a gradient from its edge, not a box. Kick's own cards, pop-ups and message box on it stay solid.
- **Don't cover each other.** A notice stays beside a chat docked on the left (`--kfc-video-shift`, `--kfc-control-shift`). Anything new over the video has to look for the others first.

### Show more

The one text button in Kick's chat bar that folds points, Kicks and drops (`#kfc-bar-more`, `#kcu-bar-more`; keep the two alike): `32px` tall, grey `600 14px`, a chevron that turns up and goes green when open.

## States

| State | Bar button | Menu row | Text button |
|---|---|---|---|
| Hover | white `.1` | white `.05` | white text |
| Keyboard focus | as hover, plus the ring | as hover, plus the ring | as hover, plus the ring |
| On / chosen | green icon | `#23272b`, green check | green text |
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
- Colour never carries a state alone: a check, a thumb's place, a label or a word says it too.
- Every visible word comes from the script's translation tables and follows the language Kick is shown in. The same thing has the same word in every script. Check new words in the longest languages.
- Quiet text is `#a9adb5`, never fainter.

## Known gaps

Places where a script doesn't meet this file yet. Fix them when touching that code, and remove the line here (in every copy) once fixed.

- A bar button's place depends on finding Kick's gear and play button. When Kick renames both, the buttons float in the corner instead.
