---
name: calliope-ui
description: Shared design system for Calliope's Svelte apps — a calm light canvas, dark chrome, one fixed palette in which every colour has exactly one job, legible from the back row of a classroom.
status: Phase 0 result. All decisions settled 2026-10-29; to be revised from the built state at the end of each wave.
tokens: src/lib/tokens/*.tokens.json (DTCG)
colors:
  black: '#000000'
  ink: '#1B1C1D'
  graphite: '#323334'
  mist: '#E8EDEB'
  white: '#FFFFFF'
  teal: '#42C8C8'
  teal-dark: '#1D8286'
  lime: '#98F404'
  cyan: '#34E5DB'
  blue: '#3B82F6'
  yellow: '#EEFF41'
  amber: '#F8C526'
  orange: '#FF4E00'
  magenta: '#E4007E'
  plum: '#A5289B'
  violet: '#6C5CE0'
  indigo: '#6476FD'
  green: '#3FC663'
  red: '#E53F4B'
typography:
  display:
    {
      fontFamily: Roboto Condensed,
      fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
      fontWeight: 700,
      lineHeight: 1.1
    }
  h1: { fontFamily: Roboto Condensed, fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.2 }
  h2: { fontFamily: Roboto Condensed, fontSize: '1.25rem', fontWeight: 600, lineHeight: 1.2 }
  h3: { fontFamily: Roboto Condensed, fontSize: '1.125rem', fontWeight: 600, lineHeight: 1.2 }
  subtitle:
    {
      fontFamily: Roboto,
      fontSize: '0.875rem',
      fontWeight: 500,
      lineHeight: 1.4,
      letterSpacing: '0.04em',
      textTransform: uppercase
    }
  body: { fontFamily: Roboto, fontSize: '1rem', fontWeight: 400, lineHeight: 1.4 }
  label: { fontFamily: Roboto, fontSize: '0.875rem', fontWeight: 500, lineHeight: 1.4 }
  caption: { fontFamily: Roboto, fontSize: '0.75rem', fontWeight: 500, lineHeight: 1.4 }
  action:
    {
      fontFamily: Roboto Condensed,
      fontSize: '0.875rem',
      fontWeight: 600,
      lineHeight: 1.2,
      letterSpacing: '0.04em',
      textTransform: uppercase
    }
  readout:
    {
      fontFamily: Roboto,
      fontSize: '2rem',
      fontWeight: 700,
      lineHeight: 1,
      fontVariantNumeric: tabular-nums
    }
rounded:
  sm: '4px'
  md: '6px'
  lg: '8px'
  xl: '12px'
  dialog: '20px'
  full: '9999px'
spacing:
  '1': '0.25rem'
  '2': '0.5rem'
  '3': '0.75rem'
  '4': '1rem'
  '5': '1.25rem'
  '6': '1.5rem'
  '8': '2rem'
  '10': '2.5rem'
  '12': '3rem'
  '16': '4rem'
---

# Design System: calliope-ui

## Overview

calliope-ui serves Campus (with the IoT dashboard), the device connection widget, calliope-docs,
Teachable and, once it is on Svelte 5, ml-machine. Its users are teachers running a 45-minute
lesson and pupils from about ten years up, on school laptops, Chromebooks, tablets, and a beamer
at the front of the room. Three things follow from that, and every rule below comes back to one
of them:

1. **Legible from the back row.** Text and status must survive projection and washed-out light.
   WCAG 2.1 AA (BITV 2.0) is the floor, not the goal.
2. **Colour has a job, or it is not there.** One fixed palette, no derived scales, no tints.
   Every value has exactly one role: neutral field, brand, status, or identity.
3. **Calm until something happens.** Surfaces at rest are flat and near-monochrome. Status is the
   loudest thing on a screen.

The library owns tokens, base styles and components. It never owns the interiors of embedded
editors (MakeCode, Python, Blocks are third-party iframes) and it brings no strings of its own:
apps keep their i18n.

Background and evidence: [`docs/03-design-audit.md`](docs/03-design-audit.md).

## Tokens

Source of truth is `src/lib/tokens/*.tokens.json` in DTCG format. `pnpm tokens`
(`scripts/build-tokens.js`, Style Dictionary) generates `tokens.css` (custom properties, prefix
`--cui-`), `tokens.scss` and `tokens.ts` from them. The CSS name is the token path joined with
`-`; colour roles drop their `color` group (`color.text.default` → `--cui-text-default`).

| File                                                             | Contents                                                                |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `palette.tokens.json`                                            | The 18 fixed colours. Components never reference them directly          |
| `color.light.tokens.json`, `color.dark.tokens.json`              | Semantic colour roles; both themes carry the same keys                  |
| `typography.tokens.json`                                         | Families, sizes, weights, line heights, tracking, composite text styles |
| `space.tokens.json`                                              | 4px spacing grid                                                        |
| `radius.tokens.json`, `border.tokens.json`, `shadow.tokens.json` | Shape, strokes, the two float shadows                                   |
| `motion.tokens.json`                                             | Durations and easings                                                   |
| `layout.tokens.json`                                             | z-index scale, breakpoints, control and icon sizes                      |

Tokens marked `$extensions.calliope.status: "comparison"` exist only to compare variants in Storybook (D3).

## Colours

### The palette

| Group   | Values                                                                                                                                                                                                |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Neutral | `#000000` black · `#1B1C1D` ink · `#323334` graphite · `#E8EDEB` mist · `#FFFFFF` white                                                                                                               |
| Brand   | `#42C8C8` teal · `#1D8286` teal-dark (focus, links)                                                                                                                                                   |
| Colours | `#98F404` lime · `#34E5DB` cyan · `#3B82F6` blue · `#EEFF41` yellow · `#F8C526` amber · `#FF4E00` orange · `#E4007E` magenta · `#A5289B` plum · `#6C5CE0` violet · `#6476FD` indigo · `#3FC663` green |
| Error   | `#E53F4B` red (errors only)                                                                                                                                                                           |

The palette follows `Calliope_UX_UI` with three owner decisions (2026-10-29): `#1D8286` replaces
`#25A3A7` for focus and links, MakeCode gets `#A5289B`, and the error red is the draft's
`#E53F4B`. Values found in the apps that are not on this list are mapped to the nearest role
(see audit §1).
`#FAFAFA` (Chalk) becomes `#FFFFFF`; Steel `#90A4A8` is replaced by ink with transparency (D1).

### Roles

| Role                   | Light                                       | Dark       | Use                                                              |
| ---------------------- | ------------------------------------------- | ---------- | ---------------------------------------------------------------- |
| `surface.page`         | white                                       | black      | Page background                                                  |
| `surface.default`      | white                                       | ink        | Panels, cards, inputs, header band                               |
| `surface.subtle`       | mist                                        | graphite   | Secondary areas, chips, hover fill                               |
| `surface.raised`       | white                                       | graphite   | Menus, popovers, dialogs (+ shadow)                              |
| `surface.inverse`      | ink                                         | white      | Primary action, tooltip                                          |
| `text.default`         | ink                                         | white      | Text and icons                                                   |
| `text.muted`           | ink 70 %                                    | white 70 % | Secondary text, placeholder                                      |
| `text.link`            | teal-dark                                   | teal       | Links: colour only, no underline                                 |
| `accent.line`          | teal-dark                                   | teal       | Active navigation marker, "this is yours" stripe                 |
| `accent.highlight`     | magenta                                     | magenta    | Highlight (Auszeichnung): marks a single item, e.g. "new"        |
| `text.error`           | ink                                         | white      | Error messages; the red goes to the icon disc or border          |
| `border.subtle`        | mist                                        | graphite   | Decorative dividers only                                         |
| `border.control`       | ink 60 %                                    | white 60 % | Input, checkbox, radio, switch boundary                          |
| `focus.ring`           | teal-dark                                   | teal       | Focus indicator                                                  |
| `control.on`           | ink                                         | white      | On / checked / filled: switch, checkbox, radio, slider, progress |
| `brand.default`        | teal                                        | teal       | Brand fill (dark text on it), brand text on dark                 |
| `status.success`       | green                                       | green      | Online, connected, done                                          |
| `status.warning`       | amber                                       | amber      | Warning, **paused**                                              |
| `status.error`         | red                                         | red        | Error, offline, destructive                                      |
| `status.info`          | blue                                        | blue       | Information                                                      |
| `identity.ki-training` | lime                                        | lime       | Product KI-Training                                              |
| `identity.teachable`   | yellow                                      | yellow     | Product Teachable                                                |
| `identity.iot`         | indigo                                      | indigo     | Product IoT-WiFi                                                 |
| `identity.robotik`     | orange                                      | orange     | Product Robotik                                                  |
| `identity.makecode`    | plum                                        | plum       | Editor MakeCode                                                  |
| `identity.python`      | violet                                      | violet     | Editor Python                                                    |
| `identity.blocks`      | cyan                                        | cyan       | Editor Blocks                                                    |
| `identity.markdown`    | ink                                         | graphite   | Editor Markdown                                                  |
| `data.series-1…6`      | cyan, magenta, lime, indigo, orange, yellow | same       | Chart series on dark widget cards                                |
| `data.series-neutral`  | text.muted (ink 70 %)                       | white 70 % | Chart series that is no device of its own (the board itself)     |

Every fill has a paired `.on` text token. The pairs are fixed; nothing else goes on a coloured
fill:

| Fill                            | Text on it          | WCAG 2          | APCA            |
| ------------------------------- | ------------------- | --------------- | --------------- |
| teal, lime, cyan, yellow, amber | ink `#1B1C1D`       | 8.4–15.5        | Lc 63–97        |
| green                           | **black** `#000000` | 9.5             | Lc 61           |
| blue, orange, red               | **black** `#000000` | 5.1–6.3         | Lc 37–45 ²      |
| plum, magenta, violet           | white               | 6.2 / 4.6 / 5.0 | Lc 85 / 75 / 79 |
| indigo (IoT-WiFi)               | white               | 3.8 ¹           | Lc 70           |
| ink, graphite                   | white               | 17.1 / 12.7     | Lc 106 / 102    |

Black, not ink, goes on the mid tones because ink on them falls short of 4.5:1. Violet (the Python
identity) was one of them until it was darkened from `#8073E4` to `#6C5CE0` so that white text
passes both checks (4.95:1, Lc 79): white reads better on a dark violet, and the editor's buttons
match MakeCode's white-on-plum. Green
takes black too, because ink on green reaches only Lc 59 (owner decision 2026-11-04).

¹ The one exception to 4.5:1. Black reaches 5.6:1 on indigo by the WCAG 2 formula, but reads
worse: APCA (the WCAG 3 draft method) gives white Lc 70 and black Lc 39. Owner decision
2026-11-04; the token test checks this pair against 3:1 only.

² The exceptions to Lc 60. On these mid tones white would reach Lc 64–72 but fails WCAG 2
(3.3–4.1:1), and WCAG 2 binds. Black stays; the token test checks these pairs against Lc 35.

**Two checks.** WCAG 2 (4.5:1 for text, 3:1 for large text and UI elements) is the binding check,
because BITV 2.0 and EN 301 549 refer to it. APCA (APCA-W3 0.0.98G, `apcaContrast()` in
`src/lib/tokens/contrast.ts`) is the second check: it tells light-on-dark from dark-on-light and
rates mid tones closer to what the eye sees. Every text-on-fill pair has to reach Lc 60, the APCA
level for text from 16 px bold or 24 px regular, the sizes of badges, buttons and banner titles.
Where the two disagree, WCAG 2 wins (footnote ²), unless the owner decides otherwise for a single
pair (footnote ¹). The Foundations colour page shows both values for every palette colour.

### Rules

**One job per colour.** Status colours never decorate, identity colours never signal state,
brand never fills a call to action, the highlight colour never means anything but "look here".
Lime is KI-Training, not "online"; orange is Robotik, not "paused". A paused room is
`status.warning`.

**Never colour alone.** Status always comes with a word or an icon. A dot with only a `title` is
not a status display.

**Pairs, not shades.** Contrast comes from choosing the right pair above, never from a lighter or
darker variant of a colour. There are none.

**Quiet brand.** Teal appears on well under 10 % of a screen. It marks focus and "this is yours".

**Dark areas inside the light theme.** The header band, the IoT widget cards and dark panels are
subtrees with `data-theme="dark"`; inside them every role switches to its dark value. There is no
beamer theme for now.

## Typography

Two families, both self-hosted variable fonts: **Roboto** (as Campus already ships) for text,
labels and captions, and **Roboto Condensed** (`font.family.condensed`, as in the draft) for
headings (display, h1–h3) and button labels (decided 2026-10-31). Sizes and weights are the same
as in Roboto; the condensed cut only runs narrower, so long German words fit buttons and titles.
Headings stay in sentence case (the draft's uppercase H1/H2 is not adopted), H1 stays 24 on the
scale instead of the draft's 26. One mono stack (`ui-monospace, SFMono-Regular, Menlo, Consolas,
monospace`) serves code, serial output and room codes. Apps load both fonts
(`@fontsource-variable/roboto`, `@fontsource-variable/roboto-condensed`); without the condensed
one the stack falls back to Roboto.

| Style    | Size                            | Weight | Line height | Use                                        |
| -------- | ------------------------------- | ------ | ----------- | ------------------------------------------ |
| display  | clamp(40–61px)                  | 700    | 1.1         | Entry surfaces only, once per page         |
| h1       | 24                              | 600    | 1.2         | Page title                                 |
| h2       | 20                              | 600    | 1.2         | Section, dialog title                      |
| h3       | 18                              | 600    | 1.2         | Panel and card title                       |
| subtitle | 14 uppercase, +0.04em           | 500    | 1.4         | Section label                              |
| body     | 16                              | 400    | 1.4         | Default (prose blocks: 1.5)                |
| label    | 14                              | 500    | 1.4         | Form labels, menu items, segmented control |
| caption  | 12                              | 500    | 1.4         | Badges, timestamps                         |
| action   | 12 / 14 / 16 uppercase, +0.04em | 600    | 1.2         | Button labels s / m / l                    |
| readout  | 32 tabular                      | 700    | 1           | Live machine values (IoT)                  |

Weights are 400/500/600/700 only. The scale replaces 50 distinct sizes in Campus; values within
1px snap to it.

**Back-row rule.** Nothing a teacher reads while standing is below 14px; nothing on a projected
surface (Live Wall, IoT fullscreen) is below 16px. Captions at 12px are for metadata only.

## Space, shape, elevation

- **Spacing** is a 4px grid: 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64px (`space.0-5` to
  `space.16`). Component padding defaults to 16; dialogs 24.
- **Pill means press me.** Buttons, chips and switches are pills (`radius.full`).
  **Rounded rectangle means read me:** inputs, segmented control, non-interactive tags 6px
  (`radius.md`, the draft's 5), cards and menus 8px, large panels 12px, dialogs 20px.
  Non-interactive badges are therefore `radius.md`, not pills.
- **Borders:** 1px `border.subtle` for dividers; 1px `border.control` around fields; 2px for
  checkbox, radio, outline buttons (D3) and the accent line.
- **Flat or float.** Only things that float get a shadow: `shadow.menu` (menus, popovers, toasts,
  tooltips) and `shadow.dialog`. Cards at rest have a border, never a shadow or a hover lift.
- **Stacking order:** base 0, raised 1, sticky 10, header 100, overlay 1100, dialog 1200,
  dropdown 1250 (menus, select lists and popovers open from inside dialogs, so they sit above
  them), toast 1300, tooltip 1400. Nothing above that.

## Focus and interaction

- **Focus ring:** `outline: 2px solid var(focus.ring); outline-offset: 2px` on `:focus-visible`,
  defined once in `styles.css` inside `@layer calliope.base`. Components may change the offset,
  never remove the outline. Contrast: 4.58:1 on white, 3.87:1 on mist, 10.3:1 on black,
  8.4:1 on ink.
- **Links** are coloured, not underlined: `#1D8286` on light (4.58:1 against white, 3.73:1
  against ink body text, which meets the 3:1 link rule of WCAG technique G183), `#42C8C8` on
  dark. On hover and focus they gain an underline, so a link is not told apart by colour alone
  when it is being used.
- **Hover** is a tint (`action.hover`, ink 8 % / white 12 %) or the `inverse-hover` fill.
  Hover never carries information that focus and touch do not also get.
- **Disabled** uses the native `disabled` attribute (or `aria-disabled` when the control must
  stay focusable to explain why), shown at 40 % opacity. Disabled controls are exempt from
  contrast, but a disabled primary action gets a visible reason (FieldHint or Tooltip).
- **Targets:** at least 24×24px hit area for everything (WCAG 2.5.8); icon buttons pad up to the
  control height (D6).
- **Motion:** 150 ms (hover, menus), 200 ms (state change), 300 ms (dialogs), ease. Under
  `prefers-reduced-motion: reduce` everything is instant except the spinner, which keeps turning
  slowly. JS transitions use the library's `prefersReducedMotion` helper. No `transition: all`.

## Components (Waves 1 to 3)

All components: Svelte 5 runes, snippets, callback props; no built-in text (composites take a
`labels` prop with German defaults); every state (default, hover, focus, active, disabled,
loading, error) visible in Storybook; WCAG 2.1 AA checked with addon-a11y plus keyboard and
screen reader.

Built in Waves 1 to 3 (`src/lib/components/`, each with an overview story of all states, Do/Don't and
"use instead", plus Vitest tests of roles, names, keyboard and focus). Composites with a fixed
word take it as a prop with a German default (`closeLabel="Schließen"`,
`cancelLabel="Abbrechen"`). Component CSS sits in `@layer calliope.components`; elements that
bits-ui renders are styled by `.cui-*` class from a plain CSS file next to the component.
`Rezepte/IoT-Dashboard` in Storybook assembles the IoT dashboard from Wave 1 and 2 parts as the
blueprint for its migration in Campus. `Rezepte/Verbindungs-Widget` does the same for the dialogs
and banners of mini-connection-widget (W4).

### Icon

`<Icon name="download" size="s|m|l" />` with semantic names (16 / 20 / 24px), decorative unless
it gets a `label`. The SVG bodies are baked in by `pnpm icons` (`scripts/build-icons.js`), so
apps need no icon plugin. The set is **PrimeIcons** (decided by the owner on 2026-11-03, after
the comparison with Material Symbols in Storybook, Foundations/Icons): one line weight (1.5px,
round ends), unfilled, from the design draft. PrimeIcons has no Bluetooth and no USB glyph
(`null` in the map); both are drawn in its style in the script (`DRAWN`), so the connection
widget keeps them. The same goes for `fullscreen-exit` (the corners of `fullscreen` turned inward)
and `drag` (a grip of six dots for the IoT dashboard tiles). The map still names the Material Symbols equivalent of every semantic name,
so switching back stays one constant and a rerun.

Icons beside a text label are the exception. Menu items and buttons carry their text alone;
icons belong on icon-only buttons (IconButton), status (Banner, Toast, EmptyState) and the
choices of a ChoiceList. A row of the same small glyph before every label adds noise for
pupils reading at a distance without helping them find the entry, since the word does that
already. Button `icon` / `iconEnd` and MenuItem `icon` stay for the few cases where the glyph
carries meaning the word lacks (an editor logo, the `chevron-down` of a menu trigger, an
established action such as "Raum-URL kopieren"). A destructive menu item (`tone="negative"`)
always keeps its icon (`delete`): the red sits only in the icon, because red text fails contrast,
so without it "Löschen" would look like any other entry (owner, 2026-11-03).

### Button

`variant`: primary (ink fill, white text; dark theme: white fill, ink text) ·
secondary (outline, 2px `border.strong`) · ghost (no border, hover tint) · link (`text.link`, no
underline until hover or focus) · bar (the editor bar's button, below). `tone`: neutral · positive ·
negative · identity. `size`: s / m / l = 32 / 36 / 40px high, action text 12 / 14 / 16.

- Native `type` stays HTML and defaults to `"button"`.
- Border: 2px at every size (D3). Storybook also shows the comparison variant
  `border-width.button-scaled` (1.5 / 2 / 2.5px for s / m / l, close to the label's stroke).
- Tones only fill: positive = green + ink text, negative = red + black text, identity =
  identity fill + its `.on` text. There is no coloured text on white (lime text was 1.30:1).
- `pressed` turns it into a toggle (`aria-pressed`) with a stable label; the room pause control
  becomes "Raum pausieren" pressed/unpressed plus a separate `status.warning` badge "Pausiert".
- `loading` keeps the width, shows the Spinner, sets `aria-busy`.
- Width: the label's width (`width: max-content`, capped at the row), also in flex columns and
  grids that would stretch it (cards, dialog bodies). `fullWidth` is the one way to fill the row.
- Built API: `icon` / `iconEnd` (icon names), `href` renders an `<a>`, `fullWidth`,
  `focusableWhenDisabled` (keeps a disabled button in the tab order with `aria-disabled` so a
  Tooltip can give the reason), `ref`. `tone` applies to `variant="primary"` only; with
  `tone="identity"`, `identity` picks the fill. Hover on tone fills layers the fixed
  `action.hover` tint instead of a lighter shade.
- `variant="bar"` is Campus' `.bar-button` (EditorHeader): the actions on the right of the
  MakeCode and IoT editor bars (Share, "n Erweiterungen", "Calliope mini n"). No frame,
  `radius.lg`, label type at semibold in normal case (no uppercase, no tracking), `action.bar.fg`
  label (`text.default`). Its fill is the other neutral of the surface it stands on, so it stands
  off the bar (owner, 2026-11-18):

  | Surface                           | Light         | Dark                  | Token                     |
  | --------------------------------- | ------------- | --------------------- | ------------------------- |
  | `surface.page`, `surface.default` | mist on white | graphite on black/ink | `action.bar.bg`           |
  | `surface.subtle`                  | white on mist | ink on graphite       | `action.bar.bg-on-subtle` |

  The button cannot see its background, so the container says it: `data-surface="subtle"`
  (`styles.css`, base layer) paints `surface.subtle` and switches `--cui-action-bar-bg` to the
  on-subtle fill for everything inside; `data-surface="page"` / `"default"` paint those and switch
  back for a nested area. Without the attribute a container counts as page or default. A nested
  `data-theme` subtree starts again from default. Hover layers `action.bar.hover` (the usual
  `action.hover` tint) on page and default. On subtle that tint would melt the button into the bar
  (white + ink 8 % is about mist, ink + white 12 % about graphite), so there hover draws a 2px
  `border.control` edge inside the button instead (`--cui-action-bar-hover-line`, set by
  `data-surface`). Pressed flips to the inverse fill like the other toggles. Label contrast:
  15.0:1 ink on mist, 12.7:1 white on graphite, 17.1:1 on white and ink. A second look kept beside
  the pill rule for now (owner, 2026-11-18), like SegmentedControl's pill.

### IconButton

Required `label` (becomes `aria-label` and the optional Tooltip). Icon is `aria-hidden`. Same
sizes as Button, circular, hit area never below 24px. Variants ghost (default), secondary,
primary, and bar (Button's bar look without a label, `radius.lg` instead of a circle; Share on
the MakeCode bar; follows `data-surface` the same way). `tooltip` defaults to true and shows the label; turn it off where the meaning is
obvious in context (the dialog's close button). Works as a Menu trigger with its tooltip.

### Dialog, ConfirmDialog (pilot)

bits-ui Dialog: focus moves in on open, is trapped, background is inert, focus returns to the
trigger, Escape closes from anywhere, unique `aria-labelledby`. Surface `surface.raised`,
`radius.dialog`, `shadow.dialog`, scrim `surface.scrim`. Widths 400 / 600 / 800 / 1200px and
full (the window less a margin).
ConfirmDialog replaces every `window.confirm/alert/prompt`, has a destructive tone and a verb on
the confirm button ("Löschen", not "OK").

- Dialog: `open` (bindable) or an optional `trigger` snippet, `title`, `description`,
  `size` s / m / l / xl / full, `fill`, `actions` snippet (primary action last),
  `dismissible={false}` blocks Escape
  and scrim for required choices, `showClose`, `closeLabel`. Focus goes to `initialFocus`, else
  the first form field of the body, else the first focusable element.
- `size="full"` (previews, editors, revision history) and `fill` take the whole height: header
  and actions stay put, the body fills the height between them as a flex column (the part that
  should grow gets `flex: 1`). A full body scrolls itself when its content is taller; with `fill`
  it does not, for content that scrolls its own columns (charts, comparisons).
- ConfirmDialog is a bits-ui AlertDialog (`role="alertdialog"`), 400px wide. `tone="negative"`
  makes the confirm button red with black text and starts focus on cancel. `onConfirm` may
  return a promise: the button shows the spinner and the dialog closes when it resolves (stays
  open if it rejects). `cancelLabel={null}` gives a one-button notice (`alert`); children add
  content such as a TextField (`prompt`).
- `confirmDialog(options): Promise<boolean>` is the drop-in for `window.confirm`; it needs one
  `<ConfirmDialogHost />` in the app layout and queues concurrent requests.

### Menu, ContextMenu, Tooltip

bits-ui DropdownMenu, ContextMenu and Tooltip. The trigger is the consumer's own button. Arrow keys,
Home/End, typeahead, Escape returns focus. Selection is `menuitemradio` with a check, never the
disabled style. Tooltip opens on hover and focus, is dismissible with Escape, never holds
interactive content, and never names an icon-only button on its own.

- Menu: `trigger` snippet (spread `props` onto a Button or IconButton), `side`, `align`. Children
  are `MenuItem` (`icon`, `onSelect`, `disabled`, `tone="negative"`: red icon, ink text),
  `MenuRadioGroup` (`value` bindable, visible `label`) with `MenuRadioItem`, `MenuGroup`
  (`label`) and `MenuSeparator`. Items are 36px high, `label` type, hover and keyboard highlight
  share `action.hover`. The icon column only takes space when an item of the menu has an icon or
  the menu has radio items (their check); otherwise the labels sit flush with the headings.
- ContextMenu: the same surface and the same item components, opened by right click (long press
  on touch) at the pointer. `trigger` snippet: spread `props` onto the area, usually a whole list;
  each row notes in its own `oncontextmenu` which entry was hit (it runs before the menu opens).
  `disabled` gives the browser's menu back. A right click is a shortcut only: every action in it
  is also reachable from a visible Menu (a ⋮ IconButton on the row) for keyboard, touch and
  newcomers.
- Tooltip: `text`, `trigger` snippet, `side`, `delay` (400ms hover; keyboard focus opens it at
  once). Surface `surface.inverse`, label type (14px, back-row rule), `radius.md`.

### Switch, Checkbox, Radio

Switch: `role="switch"`, 48×28 track, knob position plus fill tell on/off apart. Checkbox and
radio 24px, 2px `border.control`. Checked, on and slider fill use `control.on` (ink on
light, white on dark).
Help text is linked with `aria-describedby`, never nested inside the control.

- Switch (built): bits-ui Switch with a visible `label` and optional `hint`; `labelPosition`
  start / end. Off: 2px `border.control` outline with a 16px knob in the same colour on the left.
  On: `control.on` fill with a 20px `control.on-mark` knob on the right, so position and size
  carry the state as well as fill.
- Checkbox (built): bits-ui Checkbox with `label`, `hint`, `error`, `indeterminate` (bar mark,
  `aria-checked="mixed"`), `required`, `name`/`value`. 2px `border.control`, `radius.sm`; checked
  fills with `control.on` and draws the mark in `control.on-mark`; error turns the boundary red
  and adds the FieldHint disc. Groups use a native `fieldset` + `legend`.
- RadioGroup + Radio (built): bits-ui RadioGroup with a visible group `label` (`aria-labelledby`),
  `hint`, `error`, `orientation`. Radio: `value`, `label`, optional `hint` line, `disabled`.
  Checked = `control.on` ring and a 12px dot. `variant="swatch"` makes 32px colour discs
  (`swatch`: any CSS colour, typically `data.series-*`; `glyph` for one or two characters on the
  outlined "automatic" disc); the label names the disc for assistive tech and as its title, and
  the selection is a 2px `control.on` ring outside a 2px surface gap, so it reads on any fill.

### TextField, Label, FieldHint

Visible label required (placeholder is never the label). 40px high, `surface.default`, 1px
`border.control`, `radius.md`. Hint and error linked via `aria-describedby`; error sets
`aria-invalid` and is announced politely; error text is `text.error` (ink / white) next to a
red icon disc with a black mark.

- Built: `label` (required), `value` (bindable), `type`, `hint`, `error`, an `end` snippet for an
  adornment (show-password IconButton), `ref`; other attributes go to the `<input>`. The error
  sits in an always-present `aria-live="polite"` region and the field gets a 2px red boundary.
  `Label` and `FieldHint` (`tone="error"` draws the disc) are exported for custom controls.

### Select, Combobox

Both look like the TextField (40px, `border.control`, `radius.md`, label, hint, error) and open
the menu surface (`.cui-menu`, `.cui-menu-item`) with a check on the chosen item. Focus stays on
the field (`aria-activedescendant`), so the keyboard-highlighted option gets the focus ring while
the keyboard drives the list. The list is portalled to `<body>` and copies `data-theme` from the
field, so it stays dark inside a dark area.

- Select: bits-ui Select, `items` (`{ value, label, disabled? }`), `value` (bindable,
  undefined until chosen), `placeholder`, `hint`, `error`, `required` (`aria-required` on the
  trigger), `name` (hidden input). For about 4–15 fixed options. An item's `group` puts
  neighbouring items with the same group under one heading (`.cui-menu-heading`, like
  `<optgroup>`; the group is named by it), e.g. the IoT feed picker: "Aus dem Programm", "Schon
  empfangen".
- Combobox: bits-ui Combobox for long lists picked by typing (room-code words). The default
  filter is case-insensitive "contains" with start-of-word matches first; `filter` replaces it.
  `emptyLabel` ("Keine Treffer") shows in the list and is announced by a polite live region.
  Typing the full label and leaving the field picks that item; clearing the text clears the value.

### Slider, ProgressBar

Track 4px (slider, `border.control`) or 8px (progress, `surface.subtle`), fill `control.on`,
`radius.full`. Never a status or identity colour for the fill.

- Slider: bits-ui Slider (single), visible `label` naming the thumb (`aria-labelledby`), `min`,
  `max`, `step`, `showValue` (tabular, at the end of the label row), `formatValue` (also the
  `aria-valuetext`), `onValueCommit` for expensive effects (sending to devices), `hint`, `name`
  (hidden input). Thumb 20px `control.on` with a 2px surface ring; 24px hit area.
- ProgressBar: bits-ui Progress, `label`, `value` (`null` = indeterminate: a sliding 30 %
  segment, a static dashed full-width fill under reduced motion), `max`, `showValue`,
  `formatValue` (default `formatPercent`, "42 %"), `hint`.

### Tabs, SegmentedControl

Tabs switch panels of content; SegmentedControl picks a mode or value from two to four options
and changes the view at once.

- Tabs: compound `Tabs` (`value` bindable, required) > `TabList` (`label`) > `Tab` (`value`,
  `icon`, `disabled`) and `TabPanel`. 40px tabs, label type, inactive `text.muted`; the active tab
  carries the 2px `accent.line` marker. The list scrolls sideways when it does not fit (no
  scrollbar shown); the focus ring sits inside the tab. Arrow keys activate.
- SegmentedControl: bits-ui RadioGroup (one tab stop, arrows move and select). `label`
  (accessible name; `labelVisible` shows it), `options` (`{ value, label, icon?, disabled? }`),
  `size` s / m / l (default l, 40px), `fullWidth`. `radius.md` frame with 1px `border.control`
  and 2px inset; the chosen segment fills with `control.on` and `control.on-mark` text.
  `variant="pill"` is the second look, Campus' view switch (EditorHeader, IoT dashboard,
  MakeCode bar, Live Wall): a `radius.full` track filled with `control.on`, the chosen segment
  in `control.on-mark` with `control.on` text, semibold labels, hover `surface.inverse-hover`;
  the focus ring goes around the whole track. Both variants are kept for now (owner,
  2026-11-18); the pill is the exception to "rounded rectangle means read me".
  `variant="bar"` is a third look for comparison beside the pill (owner, 2026-11-19): the pill
  shape in the bar buttons' fill (`action.bar.bg`, switched by `data-surface` as for Button:
  white on a grey bar, mist on white, ink on graphite, graphite on black), `action.bar.fg`
  labels, the chosen segment in `control.on` with `control.on-mark` text, hover the usual tint;
  the focus ring goes around the whole track as with the pill.

### Badge, Chip, StatusDot

- Badge (built): `radius.md` (a non-interactive badge is never a pill), `tone` neutral
  (`surface.subtle`) · success · warning · error · info · highlight · identity (+ `identity`),
  each fill with its paired text. `size` s (12px caption) / m (14px label), optional `icon` and
  `swatch` (8px colour marker for a device colour).
- Chip (built): the pill that is pressed. With `selected` (bindable) it is a filter toggle
  (`aria-pressed`, selected = `control.on` fill with a check); with `onRemove` it is a value with
  a 24px remove button named "<label> entfernen" (`removeLabel`). Optional `icon`, `swatch`.
- StatusDot (built): dot plus a visible word (`label`, required). Each status has its own shape:
  success circle, warning diamond, error square, info circle, neutral ring. `hideLabel` keeps
  the word for assistive tech only (tables with a "Status" column). `size` s / m / l = 12 / 14 /
  16px text; on teacher and projected surfaces at least m / l.

### Spinner, Banner, EmptyState, Toast

Spinner: `role="status"` with a label prop, optional delay (`delay={300}`), one shared keyframe;
without a label it is decorative (inside a busy button). No track ring (it would be a new
shade).

- Banner (built): `tone` info · success · warning · error, `title`, message as children,
  `actions` snippet, `onDismiss` + `dismissLabel`, `busy`, `floating`. `role="alert"` for errors,
  `role="status"` otherwise, `live="none"` for a banner present from page load. The look of the
  connection widget's banner: a heading row with an optional status icon, the semibold title and
  the X (as tall as the 32px X); below it the message in `text.muted` with its buttons centred on
  it, wrapping below when narrow. Without a title the message (in `text.default`) takes the
  title's place. Status colour only in a 20px icon disc with the paired mark colour; info has no
  icon. No side stripe and no tinted background. `busy` puts a decorative Spinner s in the icon's
  place and sets `aria-busy`. Neutral surface with a 1px `border.subtle` frame, label size text;
  `floating` makes it `surface.raised` with `shadow.menu` and content width (max 45rem) for a
  banner over the page, positioned by the app.
- EmptyState (built): `title` (heading of `level` 2–4), `description`, `icon` on a neutral
  `surface.subtle` disc, `actions` snippet, `compact` (left-aligned, no icon) for tables and small
  panels. No status colour: an empty list is not an error.
- Toast (built): `<Toaster />` once in the layout wraps svelte-sonner unstyled; `toast()` and
  `toast.success/info/warning/error/promise` are re-exported. Looks like the floating Banner
  (`surface.raised`, `shadow.menu`, label size text, fixed toast width): a heading row with the
  20px status disc (success, warning, error only; info and neutral toasts have no icon), the
  semibold title and the X; below it the description in `text.muted` with the buttons centred on
  it. Without a description the buttons sit in the heading row. A loading toast shows a
  decorative Spinner s in the disc's place; a promise toast swaps it for the disc when it settles.
  No side stripe and no tinted background. Action and cancel look like Button s secondary /
  ghost. Errors should pass `duration: Infinity`. Props: `position` (bottom-right), `duration`
  (5s), `closeButton`, `closeLabel`, `label` (region name), `expand` (stack shown open),
  `visibleToasts` (4).

### Popover

bits-ui Popover with the consumer's own trigger (`trigger` snippet), optional `title` (also the
dialog's name), `showClose`, `side`, `align`, `size` s / m / l (16 / 20 / 24rem). Surface like the
menu (`surface.raised`, `radius.lg`, `shadow.menu`), 16px padding. May hold fields and buttons,
unlike the Tooltip; focus moves in and returns to the trigger.

### ChoiceList (W4)

`ChoiceList` (a `role="group"`, optional `label`) holds two to four `ChoiceItem` tiles. Each
tile is a button: the click is the choice, there is no confirm step. `title` names it, `detail`
(one sentence) describes it, `icon` sits on the left and a muted chevron on the right. Rounded
rectangle (`radius.lg`), hairline `border.control` (the control boundary, WCAG 1.4.11), at least
64px high; hover darkens the border to `border.strong` over `action.hover`. Neutral like every
control (D2): the ways differ by icon and words, never by colour, so the widget's old transport
colours (USB green, BLE blue) do not come back. Cancel is not a tile but a secondary Button in
the dialog footer. Built for the widget's "how should the program get there" dialogs
(ConnectionChoiceModal, Mini2FlashFallbackModal, Mini12VersionModal).

### Card (Wave 3)

Flat surface for one thing (a program, a room, a lesson): `surface.default`, 1px `border.subtle`,
`radius.lg`, no shadow and no hover lift. Optional `eyebrow` (caption, muted), `title` (heading of
`level` 2–4, h3 style), `description`, free content, `media` (full bleed on top) and an `actions`
row; `padding` m (16) / l (24). `identity` draws a 4px line in the identity fill along the top
edge; the surface itself is never tinted. With `href` the title becomes the card's only link and
its hit area stretches over the card (one tab stop, name = title); the focus ring goes around the
card, hover darkens the border to `border.strong` over `action.hover`, actions stay clickable
above the link. A card is never a button: a choice between ways is a ChoiceList.

### StartCard (after W3)

The large "start something new" card of Campus (program creation, empty IoT dashboard),
KI-Training and Teachable. Flat and square (`radius` 0, no border, no shadow) on
`surface.subtle`; `title` (h2 type, not a heading: the card is a button) and an optional
`description` on the left in `text.default`, a square field on the right (160px, override with
`--cui-start-card-field-size`) with a big plus drawn as two rounded bars. The field grows with
the text so its colour runs the full height. `color` fills the field: an identity (`*-fill` with
its `*-on` for the plus, so ink on light fills), `highlight` (`accent.highlight`) or `neutral`
(`surface.inverse`, the default); text is never coloured. `icon` replaces the plus (continue,
open file). The whole card is one button (name = title, description via
`aria-describedby`); hover tints the surface with `action.hover` and darkens the field, focus
draws `focus.ring` around the card, disabled is 40 % opacity. `StartCardGrid` (`role="group"`,
optional `label`) sets cards side by side while each keeps 20rem. It is a second style beside
ChoiceList, not a replacement: ChoiceList chooses a way inside a dialog, StartCard starts
something on a page.

### Avatar, AccountMenu (Wave 3)

Avatar: picture or up to two initials (first and last word), else the person icon. `size` s / m
/ l / xl = 24 / 32 / 40 / 64px. By default the fill is `surface.subtle` with `text.default` for
everyone, because colour carries status and identity. Where a person already has a colour (cursor
colour), `swatch` shows it as a 2px ring. Where people tell each other apart by their colour
(Campus: user list, chat, Live Wall), `fill` opts into `swatch` as the fill instead; the initials
are then black or white, whichever contrasts better (`oklch(from <swatch> clamp(0, (0.58 - l) *
1000, 1) 0 0)`, white where relative colours are missing). `fill` without `swatch` stays neutral.
AccountMenu passes `swatch` and `fill` on to its Avatar. Named after
the person (`role="img"` or the picture's alt); `decorative` when the name is written next to it.
A broken picture falls back to the initials.

AccountMenu: the account entry at the end of the header. The trigger is a 40px round button
around a 32px Avatar, named "<label>: <name>" (signed out: the person icon, named "<label>"); the
menu shows the name on top, then the app's own items (settings, a MenuRadioGroup for the
language, sign out last).

### LocaleSwitcher (Wave 3)

A Menu with a MenuRadioGroup: each language in its own name and with `lang` on its item; the
current one has the check mark and is never disabled. Trigger: Button (ghost, s by default) with
the `language` icon, the code and a chevron; its accessible name "<label>: <name>, <code>"
contains the visible code (WCAG 2.5.3). The library changes nothing itself: the app sets the
locale in `onValueChange` (Paraglide in Campus). No flags.

### Toolbar (Wave 3)

`role="toolbar"` with a required `label` and `orientation`. Roving tabindex: one tab stop, arrow
keys (left/right, or up/down when vertical) move and wrap, Home/End jump to the ends, natively
disabled controls are skipped, the last item visited stays the tab stop. Text fields keep their
arrow keys; composite widgets inside (a SegmentedControl) keep their own tab stop and arrows.
`ToolbarSeparator` is a 1px `border.subtle` rule across the bar. No surface of its own.

### AppHeader (Wave 3)

Replaces Campus' `BrandedHeader` and is the header for calliope-docs and Teachable. Always a
`data-theme="dark"` band (`surface.default`, so ink in the light theme), `size.header` (56px)
high, 32px side padding (16 below 768px). Brand on the left: the Calliope figure (or `logo`) at
24px and the app name in condensed 16/600, linking to `href` (`null`: no link). The app name is
never a heading; the page owns its h1. Snippets `start` (after the brand: room, breadcrumb),
`center` (kept centred by two equal side columns; drops to its own row when the header is
narrower than 640px) and `end` (actions, LocaleSwitcher, AccountMenu). Below 480px only the mark
stays visible, the name remains its accessible name. `sticky` pins it with `z-index.header`;
`skipLink` adds a "skip to content" link as the first tab stop, visible on focus. Menus opened
from the header render in a portal and keep the page theme.

### LineChart (Wave 3)

The history of a feed, one line per device, for the dark IoT widget cards (and later apps). Own
SVG without a chart library: owner decision 2026-11-03 after a prototype comparison with
svelteplot (about 85 kB gzip against 1.5 kB, no help with the accessible pattern, axes and grid
only stylable by overriding its classes).

- Series (D4): `series` is `{ id, name, points: { t, v }[], slot? }`. `slot` 1–6 picks
  `data.series-1…6` and a marker shape (circle, square, triangle, diamond, cross, star); without
  it series take the slots in order. Apps assign slots by serial with `assignSeriesSlots(serials,
previous)`, which keeps every known serial's slot and gives a new one the next free slot.
  Never more than six series at once; status and identity colours are never series colours. Only
  on dark areas (`data-theme="dark"`), which the six colours are chosen for.
- Neutral series: `slot: "neutral"` is for readings that belong to no device of their own (the
  board itself in the IoT dashboard). It draws in `data.series-neutral` (the muted text colour)
  with a ring marker, the one shape no slot has, and takes none of the six slots: series without
  a slot count past it. Legend, summary, announcement and table name it like any other series.
  At most one per chart, beside up to six device series.
- Drawing: 2px lines, markers on about a dozen points per line counted back from the newest (a
  lone point always has one), a gap of more than 2.5 typical intervals breaks the line. Value ticks
  on 1/2/5 steps, time ticks on round steps (minutes, quarter hours, hours) in local time. Grid
  `border.subtle`, tick text caption `text.muted` tabular. `yMin`/`yMax` fix the range; values
  outside are drawn at the edge. The legend (shape + name, label type) wraps long names.
- Axis and size: `xMode="time"` (default) places readings at their time, so gaps show;
  `xMode="index"` places the nth reading of each series at n, evenly spaced, with whole-number
  ticks (`labels.reading`), and Up/Down then keep the reading number. The readout, the summary
  ("Messung 1 bis Messung 24"), the announcement (`labels.pointByReading`: "Calliope 2, Messung 22
  von 24: 21,4 °C.") and the table (one row per reading number, header `labels.readingHeader`)
  name the reading instead of the time. `xLabel` captions the x
  axis at its right end, `yLabel` the value axis above it (caption type, semibold, `text.muted`).
  `height` is px (default 240) or `"fill"`: the chart, legend included, fills the height its
  container gives it (at least 6rem of plot), so a taller dashboard tile is a taller chart.
- Accessible pattern: the plot is one tab stop, `role="application"` with
  `aria-roledescription="Diagramm"`, named by `label` and described by a text summary (time span;
  per series lowest, highest and last value; `summary` replaces it, `showSummary` shows it) plus
  the key hint. Left/Right move along a series, Up/Down change series at the nearest moment,
  Home/End and PageUp/PageDown jump, Escape removes the cursor. Each point is announced through a
  polite LiveRegion ("Calliope 2, 15:45: 21,4 °C. Punkt 22 von 24.") and shown in a readout
  (`surface.raised`, `shadow.menu`) at the top of the plot. The pointer shows the nearest point
  the same way without announcing it. A visually hidden table holds every value (one row per
  time, one column per series). Empty is a `role="img"` "<label>: Noch keine Werte"; loading
  shows the Spinner with "<label>: Werte werden geladen" and sets `aria-busy`.
- Motion: the cursor glides with `duration.fast`; under reduced motion it jumps.
- Texts come from `labels` (German defaults in `lineChartLabels`, including the summary and
  announcement templates); `unit`, `locale`, `formatValue` and `formatTime` shape the values.

### VisuallyHidden, LiveRegion

VisuallyHidden keeps text in the accessibility tree only (clip-path, not `display: none`).
LiveRegion is present from the first render and puts its `message` in one frame later, so every
change is announced; `politeness` polite (`role="status"`) or assertive (`role="alert"`),
`visible` shows the text too.

## Do and don't

**Do**

- Reference semantic tokens (`--cui-text-default`), never palette tokens or hex.
- Put the paired `.on` colour on every fill.
- Give every status a word or icon; give every icon-only button a label.
- Snap sizes to the type scale and spacing to the 4px grid.
- Design the frame and stop at the iframe boundary.

**Don't**

- Use tints, shades, `color-mix()` or opacity to make new colours. The only exception are the
  fixed alpha neutrals (`text.muted`, `border.control`, `action.hover`, `surface.scrim`).
- Use `outline: none` without an equivalent visible ring.
- Put an icon before every menu item or button label; the word stands alone. The exception is
  a destructive menu item, which keeps its red icon.
- Underline links at rest, or colour error text red.
- Use identity colours for state or status colours for identity.
- Put text below 14px on anything a teacher reads at distance.
- Add a shadow to a resting card or lift it on hover.
- Hard-code strings in a library component.

## Decisions

### Settled (owner, 2026-10-29)

| #   | Question                                     | Decision                                                                                                                                                                                                    |
| --- | -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | Mid-grey for secondary text and form borders | Ink / white with fixed alpha: 70 % text, 60 % borders, plus the hover tint and the scrim. No extra grey                                                                                                     |
| D2  | Colour of on / checked / filled controls     | Ink (light) / white (dark). Indigo stays IoT-WiFi only                                                                                                                                                      |
| D3  | Border of outline buttons                    | 2px at every size. Storybook shows a comparison with a border that grows with button size (1.5 / 2 / 2.5px)                                                                                                 |
| D4  | Data series in IoT charts                    | Six palette colours on dark widget cards (cyan, magenta, lime, indigo, orange, yellow), assigned by device serial, always with name and marker shape; status colours excluded                               |
| –   | Non-interactive badges                       | Rounded rectangles (`radius.md`); the pill means "press me"                                                                                                                                                 |
| –   | Tints                                        | None. Notices show their status colour as a stripe or icon                                                                                                                                                  |
| –   | Links                                        | Not underlined; link and focus colour `#1D8286` on light                                                                                                                                                    |
| –   | MakeCode                                     | `#A5289B`; `#E4007E` stays as the highlight colour (`accent.highlight`)                                                                                                                                     |
| –   | Error red                                    | `#E53F4B` (the draft's red). Too light for text on white (4.08:1): error text stays ink next to a red icon, the destructive button has black text (5.1:1)                                                   |
| D5  | Wave order                                   | Wave 1 = tokens, Button/IconButton, Icon, Spinner, Dialog/ConfirmDialog, Menu, Tooltip, TextField, Switch. Checkbox, Radio, Badge move to Wave 2; Combobox, LiveRegion and a chart pattern join the backlog |
| D6  | Minimum touch target                         | 24×24px everywhere (WCAG 2.5.8); pupil-facing views default to size l (40px)                                                                                                                                |
| –   | Icon set (2026-11-03)                        | PrimeIcons; Bluetooth and USB drawn in its style. Icons beside a text label are the exception: menu items and buttons carry their text alone, icons mainly on icon-only buttons                             |
