# kick-* family design

The shared design language of Jakub's Kick userscripts: **kick-chat-utils**, **kick-fullscreen-chat**, **kick-quality-saver**, **kick-third-party-emotes** and **kick-vod-resume**. What they add sits in Kick's own places and has a look of its own: dark cards with boxes inside, green icons, and a green outline on what was chosen. It is the scripts' first look, drawn again: bigger text, white titles instead of small grey capitals, softer corners, fewer lines. One thing looks exactly like Kick instead: the rows in Kick's chat settings.

**One file, five copies.** Every repo has this `DESIGN.md`, word for word. `test/family-style.js` (run by `test/run.sh`) fails when a sibling repo checked out next to this one has a different copy, when a family colour isn't listed in the palette below, when a script uses an alpha this file doesn't document for that colour, and when two scripts' copies of the shared code differ. To change the design, edit it in one repo, copy it to the other four, and change every script that has the component:

```bash
for r in kick-chat-utils kick-fullscreen-chat kick-quality-saver kick-third-party-emotes kick-vod-resume; do cp DESIGN.md "../$r/DESIGN.md"; done
```

Each repo's `AGENTS.md` (*UI Design System*) keeps only what is specific to that script. Where the two disagree, this file wins and the `AGENTS.md` section is stale.

## Principles

1. **Use Kick's places.** A control for the player goes in the player's control bar. A setting goes in a menu. Something that happened in chat is a line in chat. A mark on a VOD goes on its card. Nothing of ours floats over the video in a box, except a menu the viewer opened and a notice that goes by itself.
2. **Our own look.** Menus, notices, the group in the control bar, marks on cards and lines in chat follow this file, not Kick. A dark card holds boxes, one per subject, each under a white title. A box never holds another box.
3. **Kick's settings stay native.** A row in Kick's chat settings is a clone of Kick's own; only its icon is ours. Our tab in Kick's emote picker keeps the layout of Kick's own tabs, with our boxes in it.
4. **Green, in small amounts.** Icons, what is on, and the outline of what is chosen: see *Green*. Never a solid green button or panel, and never a glow. Kick's own neon `#53fc18` is never used.
5. **Say it in words.** A notice is a few words after an icon, with at most one button.
6. **Family colours only.** Every colour comes from the palette below, at an alpha this file documents for it. A script that needs another lists it in its `test/family-style.js` `EXCEPTIONS` with the reason.
7. **Literal values, copied code.** No CSS custom properties for colours and no shared runtime. The code every script needs (the bar, the notice, the menu) is pasted into each one between `── Family: …` and `── End of family`, and has to stay identical: change it in every script at once.
8. **Paint as little as possible.** Each script lists its self-painted UI in its `AGENTS.md`. New UI is a design decision: add it to that list and follow this file.
9. **Never touch Kick's nodes.** Only add ours, and mark Kick's with an attribute. Moving, wrapping or removing a node React owns can crash the page.
10. **One icon grid.** Every script icon (`icon.svg`) is `108×108`: a `#101013` square with `24px` corners and a line glyph in `#22c55e`, `6px` stroke, round caps and joins.

## Green

Four uses, and no others:

- **Solid `#22c55e`** for something small: an icon in a menu or beside words, a switch that is on, the filled part of a slider, a VOD's progress line.
- **The outline**, `1.5px` `#22c55e` around the tint `rgba(34,197,94,.14)`, for the one that is chosen. Its words stay white.
- **The tint alone** with `#4ade80` text or icon: a small tag beside a title, the mark in a menu's header, and (at `.18`) the bar button whose menu is open.
- **The focus ring.**

| Where | What is green |
|---|---|
| Control bar | The icon of a button that is on; the tint on the button whose menu is open |
| Menu | The mark and the first words under the title, icons in rows, the tag with the value in use, a switch that is on, a slider up to its thumb, the outline of the chosen option |
| Notice | Its icon |
| Kick's chat settings | The icon of a row a script added, and the count on it |
| VOD | The progress line, the check before *Watched*, the outline of the skip step pointed at |
| Chat | The line about an unban, and the badge of one in the history |
| Emotes | The favourite star, the icons in the right-click menu, the picker tab's face, the plus of **Load more** |
| Stream info | The icons in front of its parts |
| Side chat | The divider while it is pointed at or dragged; the chevron of the open **Show more** |

Text stays white or quiet grey except where the table names it. A bar button that is off is white, as Kick's own are.

## Palette

| Colour | Use |
|---|---|
| `#121417` | Surface: menus, the emote suggestions, preview and right-click menu, the Mark watched button |
| `#23272b` | The Mark watched button when pointed at |
| `#fff` | Primary text, icons at rest, switch thumbs |
| `#a9adb5` | Quiet text: values, notes, empty states, times (8.2:1 on `#121417`) |
| `#22c55e` | The accent: see *Green* |
| `#4ade80` | The accent as text or as an open button's icon, on its own tint or in a menu's header |
| `#fca5a5` | Red text: a destructive action, a ban |
| `#fb923c` | Amber: a timeout, the "!" of the Kick-changed warning |
| `#101013` | Only the square of `icon.svg` and the cut-outs in its filled mark |

White alphas (`rgba(255,255,255,…)`):

| Alpha | Use |
|---|---|
| `.05` | A box in a menu and in the emote picker; the hover wash of a row in it |
| `.08` | An option or button in a box, a text button, the ✕ and the back arrow. Hairlines: the edge of a menu, notice, bar group or chip. The hover in the bar group. The tag of a deleted message |
| `.14` | An option or text button when pointed at; the highlighted emote; scrollbar thumb; the side chat's divider at rest |
| `.18` | A switch track when off; a slider after its thumb |
| `.28` | The rest of a progress line |
| `.4` | The thin dividers in kick-fullscreen-chat's overlay chat |

Green (`rgba(34,197,94,…)`):

| Alpha | Use |
|---|---|
| `.14` | The tint: what is chosen, tags, a menu's mark, the line about an unban |
| `.18` | The bar button whose menu is open; the skip step pointed at |

Surface over the video (`rgba(18,20,23,…)`):

| Alpha | Use |
|---|---|
| `.94` | The group in the control bar, a notice, a chip on a VOD card, the stream info's solid backdrop |

Page-dark alphas (`rgba(9,11,15,…)`):

| Alpha | Use |
|---|---|
| `.6` | The dimming of a watched VOD's picture |

Red (`rgba(248,113,113,…)`):

| Alpha | Use |
|---|---|
| `.18` | Behind a ban (tag, line, badge, notice), and a destructive button that is armed |

Amber (`rgba(251,146,60,…)`):

| Alpha | Use |
|---|---|
| `.18` | Behind a timeout, and the Kick-changed warning |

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
| `600 17px/1.25` | A menu's title |
| `600 16px/1.3` | An emote's name in its menu |
| `600 14px/1.4` | The title of a box, a person's name in the history |
| `500 14px/1.4` | Menu rows, a notice, the notice about your own ban |
| `600 14px/1.2` | Words in the control bar, a text button, the skip steps, the Mark watched button |
| `600 13px/1.25` | An option or button in a box |
| `600 13px/26px` | Chips on a VOD card |
| `400 13px/1.4` | A moderation line in chat (Kick's own chat size) |
| `13px` | The words under a menu's title; how many emotes a section has |
| `400 14px/1.3` | The line under the emote suggestions, the emote preview (its name in `600`) |
| `600 12px/1.4` | Tags and badges; `600 12px/1.2` for the tag after a message in chat |
| `12px` | Notes |

Numbers that line up or tick (times, counts) use `font-variant-numeric: tabular-nums`.

**Words stay whole.** Kick's panels set `word-break: break-all`, and UI mounted inside them inherits it, so a label short of room splits mid-word. Every script resets it on everything it paints: `:where(root, root *) { word-break: normal; overflow-wrap: break-word; }`. `:where()` keeps the reset at zero specificity.

## Shape and depth

**Radii.** The rounder the bigger: `20px` for a card (menus, the emote suggestions and right-click menu, the overlay chat, the stream info's solid backdrop); `16px` for a notice; `14px` for a box in a card, the group in the control bar, the skip strip, the emote preview and a line in chat; `12px` for the mark, the ✕ and the back arrow in a menu's header; `11px` for a menu row, an option, a button and an emote cell; `8px` for a tag and a chip on a card; `6px` for a clickable name; `999px` and `50%` for switches and thumbs.

**Edge and shadow.** A card has a `1px` white `.08` edge, and a box has none. A menu's shadow is `0 20px 60px rgba(0,0,0,.5)`, a notice's `0 8px 28px rgba(0,0,0,.4)`. Nothing in chat or on a VOD card has a shadow.

**Text over the video without a bar behind it** (the stream info's soft, glass and clear backdrops) has a shadow: `text-shadow: 0 1px 3px rgba(0,0,0,.85), 0 0 6px rgba(0,0,0,.5)`.

**No blur** behind anything, and nothing dims the page. The stream stays sharp behind a menu, so a change can be seen as it is made.

## Components

### Bar button

Everything a script offers for the player: quality (kick-quality-saver); chat and layout (kick-fullscreen-chat); 30 seconds back and forward (kick-vod-resume). Shared code: *the player's control bar*.

- It sits in Kick's control bar, in a slot of ours: `right`, before Kick's gear, or `left`, after Kick's play button. All scripts share one slot per side, sorted by `order`: quality, chat, layout on the right; back, forward on the left.
- Neighbours in a slot form one group: `40px` tall, `14px` corners, the surface at `.94`, a hairline edge, `2px` inside. A button in it is `36px` tall and at least `40px` wide, `11px` corners, a `20px` line icon with a `2px` stroke. The skip buttons' icon is `28px`, since it has a number in it.
- Hover and focus: white `.08`. Off: white. On: green icon. Menu open: the green tint at `.18`. Disabled: `opacity: .3`.
- Kick takes the bar out of the page when it fades and builds a new one when it returns, so the buttons are put back each time. Only when the pointer has moved over the player for four seconds without a bar (an ad) do they float in its top right corner, until it leaves. A bar that has faded is never a reason to float.
- `aria-label` and `title` say what a press does; `aria-pressed` for a toggle, `aria-expanded` for a button with a menu.
- Only a real press counts (`isTrusted`), and none within 350 ms of the window coming back to the front.
- A button whose menu is a whole page of settings may have its name beside the icon (**Layout**).
- A press that is held (450 ms) or a right click may open more of the same: kick-vod-resume's skip strip. The tooltip says so.

### Menu

Every setting and list: a card of boxes. Shared code: *menu*.

- `348px` wide, `20px` corners, `#121417`, a hairline edge, the shadow, `16px` padding, at most `76vh` or `640px` tall. It opens above its button, clear of the seek bar (to the right from a button on the bar's left), and fades in over `.12s`. A menu opened from a row in Kick's chat settings (the emote settings, **Moderation history**) is a window in the middle of the stream, no taller than the stream where that leaves `360px`. With no button and no stream in view, a menu is centred on the page. It stays with its button when that moves.
- **Header:** a `40px` mark (the script's icon in green on the tint, `12px` corners), the title, and under it one line of `13px`: what is in effect in `#4ade80`, then a detail in grey ("**720p60** · pinned to emberby"). A ✕ on white `.08` on the right. On an inner page a back arrow takes the mark's place.
- **Boxes:** white `.05`, `14px` corners, `10px` apart, one per subject. The title is white `600 14px`; a small green tag across from it may repeat the value in use.
  - *Options* sit side by side, `40px` tall on white `.08`, `11px` corners, three to a line, or two by two when there are four longer ones. The chosen one has the outline, `aria-pressed="true"`. When a language's words don't fit, the shared code uses fewer columns. An option that stands apart ("Kick picks the quality") may take a whole line.
  - *Pictures:* a choice that is easier seen than read is drawn: a small line picture over its word (kick-fullscreen-chat's four layouts), green when chosen.
  - *On and off options:* the same shape, where any number may be on: what the stream info shows, the emote providers (each in its own colour).
  - *Buttons:* the same shape with no outline. A destructive one has `#fca5a5` words; the first press arms it and it splits in two: the confirm words on red `.18`, and **Cancel**. Esc, Cancel or leaving the page disarms it. It isn't shown when there is nothing to clear.
  - *Switch rows:* white words, and a `42×24px` switch: green when on, white `.18` when off, a white `18px` thumb. The whole row flips it.
  - *Slider:* its value as a green tag beside its name, a `6px` line, green up to a white `20px` thumb.
  - *Page rows:* an optional green `20px` icon, the current value in grey and a `›`.
  - *Value only:* no hover, since it isn't a control. A value that can be removed has a ✕ after it.
  - *Note:* `12px` grey, under what it explains.
- **Few pages.** What belongs together is on one page that scrolls; a page of its own is for a list, or for settings few people need.
- **Strip:** a menu that is one row of steps has no header: as wide as its steps, `14px` corners, `3px` inside, `36px` steps in `600 14px`. The step pointed at has the outline, and what it leads to stands in a small label above it. kick-vod-resume's skip strip: back on the left, forward on the right, the settings last. The press that opened it can slide to a step and let go there. Notices move up above it.
- **Order:** what applies right now · the choices · saved data with its destructive action · options. A debug log is switched on in the console, never in a menu. A setting is in one place only.
- **Empty state:** grey text in place of the list.
- **Closing:** ✕, Esc, a click outside, leaving the page, entering or leaving fullscreen. Focus stays inside while open, arrow keys move between rows, and it returns to the button.
- **Kick-changed warning** (the self-check's result): first on the first page, only while a part has stopped working. Amber `.18`, `14px` corners, an amber "!".
- **Moderation history** is `480px` tall whatever it holds. Its filters are options under the header, each with an `8px` dot in the colour of what it shows (red `#fca5a5`, amber `#fb923c`, green `#22c55e`, grey `#a9adb5`), and how many it holds; the chosen one has its outline and tint in that colour, **All** in green. Then a box per person, the latest action first: the name, then a row per action, first to last: the time in grey, the action as a badge in its colour (red, amber, green, grey), and a deleted message's words or the moderator. Nothing sits under the list.

### Notice

One line above the seek bar, at the left: "Resumed at 1:24:05 **Start over**". Shared code: *notice*.

- `500 14px/1.4` white on the surface at `.94`, `46px` tall, `16px` corners, a hairline edge and its shadow, `24px` from the side, `88px` from the bottom. An `18px` green icon may stand in front. At most one action, a `36px` button on white `.08`, `11px` corners.
- `role="status"`. It goes after 8 seconds, waits while it is pointed at, and fades in over `.2s`.
- On a page without a player it is in the page's bottom corner.

### Lines and marks in chat

kick-chat-utils, without adding a node to a chat row: attributes and CSS only.

- **A ban, timeout or unban** is a line under the message it followed, on its colour's tint (red `.18`, amber `.18`, green `.14`) with `14px` corners, `10px` in from the sides of the chat, where Kick's own cards end: a `16px` line icon in that colour, the name in white `600`, the rest in grey. A second line starts under the first.
- **A removed message** stays, its words in grey, with a small tag after it, `600 12px`, `8px` corners: "deleted" grey on white `.08`, "banned · mod" red and "timeout 10m · mod" amber, each on its own tint.
- **Your own ban or timeout** is the same shape in the same place on red or amber `.18`, directly above the message box, with a ✕, until it is closed or lifted.

### Rows in Kick's chat settings

A clone of Kick's own row, chevron included, with our icon in green. An optional count sits where Kick puts a value, in green. It opens our menu as a window in the middle of the stream, and the back arrow returns to Kick's.

### Emotes

- **Suggestions:** one strip of emotes above the message box, in a card. Under it the highlighted emote's name, its provider and the key that inserts it. The highlighted one is on white `.14`.
- **Preview and menu:** the emote large, its name in white, its provider in grey, on `#121417` with a menu's edge and shadow. A right click adds the actions under it, as rows with a `20px` green line icon.
- **In Kick's picker:** one section under another, as in Kick's own tabs. Each is a box (white `.05`, `14px` corners) with its name in white `600 14px`, how many emotes it has across from it in grey, and `38px` emote cells with `11px` corners, white `.14` when pointed at. Favourites and Recently used come first, then one for each provider, with a dot in its colour before the name.
- **Provider colours:** 7TV blue `#4da6ff`, BetterTTV red `#ff6b6b`, FFZ purple `#c084fc`. They are the dot in the picker, and the outline and tint of a provider that is on in the emote settings. Nowhere else.
- A long section ends with how many it shows, in grey `12px`, and **Load more** / **Show less** as `36px` text buttons with a `16px` disc in front: green with a plus, grey with a minus.

### VOD cards

- **Chip:** `26px` tall, `8px` corners, the surface at `.94`, `600 13px` white, `8px` in from the side and `10px` up in the corner Kick leaves free. It says how much is left (*1h 38m left*), or *Watched* with a green check. When the length isn't known it says where you stopped.
- **Progress:** a `5px` line along the picture's bottom edge, green on white `.28`.
- **Watched:** the picture is dimmed with `rgba(9,11,15,.6)`, until it is pointed at.
- **Mark watched / unwatched** takes the chip's place while the card is pointed at: `#121417`, `8px` corners.

### Over the stream

kick-fullscreen-chat's stream info and overlay chat lie on moving video. The viewer sets how dark they are.

- **Stream info:** straight on the picture, over a soft dark gradient from its edge: no box. The `52px` round picture; the title (`700 19px`, two lines at most); under it one row of `14px` with `16px` between all its parts and no dots: the name in `600`, then the followers, the category, the language and tags when they are on, the viewers, how long the stream has been live and the channel's rank, each a green `16px` icon and a word, a number or a time. An icon says what the number is, so there are no words beside it. Kick's buttons, when they are on, go in a row under it. The other backdrops (solid: the surface at `.94`, `20px` corners; glass; none) are options with the same layout.
- **Overlay chat:** a card with `20px` corners, `12px` in from the edges of the picture, as dark as the viewer sets it. Kick's own cards, pop-ups and message box on it stay solid. The divider beside it shows only when it is pointed at.
- **Don't cover each other.** A notice stays beside a chat docked on the left (`--kfc-video-shift`, `--kfc-control-shift`). Anything new over the video has to look for the others first.

### Show more

The one text button in Kick's chat bar that folds points, Kicks and drops (`#kfc-bar-more`, `#kcu-bar-more`; keep the two alike): `32px` tall, grey `600 14px`, a chevron that turns up and goes green when open.

## States

| State | Bar button | Menu row | Option or text button |
|---|---|---|---|
| Hover | white `.08` | white `.05` | white `.14` |
| Keyboard focus | as hover, plus the ring | as hover, plus the ring | as hover, plus the ring |
| On / chosen | green icon | green switch | green outline and tint |
| Menu open | green tint | — | — |
| Off | white icon | grey switch | white `.08` |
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
| `2147483646` | kick-fullscreen-chat's divider |
| `2147483645` | Kick's thread panel over the video |
| `2147483640` | The stream info |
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
