# CLAUDE.md

## Project Overview

VaneUI (`@vaneui/ui`, v1.8.5) is a React component library with 40+ customizable React components (50+ named exports including sub-components). Built with TypeScript, React 19, Tailwind CSS v4, and Rollup. Uses a boolean props API (`<Button primary lg filled>`) and CSS variable-based theming via `ThemeProvider`.

## Component Inventory

| Category | Components | `data-vane-type` |
|----------|-----------|-----------------|
| **Interactive** | Button, IconButton, Badge, Chip, Code, Kbd, Mark, Icon, Spinner, Progress, Avatar (+ AvatarGroup), Skeleton | `ui` |
| **Form** | Input, Textarea, Select, Checkbox, Radio (+ RadioGroup), Switch, SegmentedControl (+ SegmentedControlItem), Label, Field | `ui` (Field is `layout`) |
| **Overlay / Floating** | Overlay, Modal (+ Header/Body/Footer), Popup, Tooltip | `layout` |
| **Menu / Nav** | Menu (+ Item/Label), NavLink, Breadcrumb (+ BreadcrumbItem), ModalCloseButton, PopupTrigger | `ui` |
| **Layout** | Card (+ Header/Body/Footer), Section, Container, Row, Col, Stack, Grid2–6, Divider, Img, Alert, Table (+ Thead/Tbody/Tfoot/Tr/Th/Td/Caption) | `layout` |
| **Typography** | Text, Title, SectionTitle, PageTitle, Link, List, ListItem, Blockquote | `ui` |

## Prop System (Boolean Flags)

Props are grouped into **mutually exclusive categories** — only one value per category is active:

| Category | Values |
|----------|--------|
| **size** | `xs`, `sm` (default for Button, IconButton, Input, Textarea, Select, Field, Label, NavLink, MenuItem, MenuLabel, Tooltip, Badge, Table, Breadcrumb, SegmentedControl), `md` (default for others), `lg`, `xl` |
| **appearance** | `primary`, `accent`, `secondary`, `tertiary`, `success`, `danger`, `warning`, `info` |
| **variant** | `filled`, `outline` (default), `ghost` |
| **shape** | `pill`, `rounded` (default), `sharp` |
| **display** | `flex`, `inlineFlex`, `block`, `inline`, `grid`, etc. |
| **flexDirection** | `row`, `column`, `rowReverse`, `columnReverse` |
| **fontWeight** | `fontThin` through `fontBlack` |
| **textAlign** | `textLeft`, `textCenter`, `textRight`, `textJustify` |

Additional toggle props: `gap`/`noGap` (`gapXs`–`gapXl` fix the step at every size), `padding`/`noPadding`, `shadow`/`noShadow` (`shadowXs`–`shadowXl` fix the size), `insetRing`/`noInsetRing`, `border`/`noBorder`, `underline`, `uppercase`, `italic`, `fontBold`, `fontSemibold`, `fontMono`, `transparent`, `responsiveSizing`, `sticky`, `flexWrap`, `itemsCenter`, `justifyBetween`, `srOnly` (typography and Label; a Label around its control hides only its text), etc.

Layout extras: `divided` (Grid2–6: 1px lines instead of the gap), `strongBorder` (border in the appearance's strong color), `pointerEvents*` and `whitespace*` on layout components. NavLink takes `indicatorStart` (rail, accent mark when active or `aria-selected`) or `indicatorBottom` (tab bar). `aspectSquare`/`aspectVideo`/`aspectAuto` on Img, Card, Row, Col and Stack.

Component extras: SegmentedControl takes `value`/`defaultValue`/`onChange`/`name`/`disabled`/`readOnly`/`required`/`invalid` like RadioGroup, and a segment's `className` and `style` go to its `<label>` while `ref` and the other attributes go to its radio. `startSection`/`endSection` on Input (Select takes `startSection`; Field passes both to the control it renders), Textarea `autosize` and `resizeY` (default)/`resizeX`/`resize`/`resizeNone`, Table `striped`/`hoverable`, Badge `dot`, Progress `indeterminate`.

Loading placeholders: `skeleton` on any component sets `data-skeleton`, `aria-busy` and `inert`; the unlayered SKELETON rules in `rules.css` then draw it and every component inside it as a placeholder (text as line-through bars, the box components as solid shapes, containers keep their surface). The pass-down is CSS only, so children carry no attribute. An empty text component draws one default bar (12ch, `--skeleton-text-width`) and an empty Button, Badge, Chip, Code, Kbd or Mark the room of a 6ch label (`--skeleton-label-width`), so no filler text is needed. `Skeleton` is the plain box for areas with no component. On `Modal` and `Popup` the attributes go to the content instead (the Modal's body, footer and title through `ModalContext`, the Popup's scroll box), the dialog only gets `aria-busy`, so it stays focusable and closable; its initial focus runs again when `skeleton` turns off.

**Breakpoints** (layout components): `mobileStack`, `tabletStack`, `desktopStack`
**Hide**: `mobileHide`, `tabletHide`, `desktopHide`; **Show** (only below the width): `mobileShow`, `tabletShow`, `desktopShow`
**Responsive width** (full width below the width): `mobileWFull`, `tabletWFull`, `desktopWFull`

## Key Defaults (Do NOT Redundantly Specify)

> **Source of truth:** each component's `src/components/ui/{component}/{component}Defaults.ts` (typography components mirror under `ui/typography/{component}/{component}Defaults.ts`). The table below is curated for the defaults that are most commonly forgotten — it drifts faster than the source. When in doubt, read the defaults file.

| Component | Defaults |
|-----------|----------|
| **Button** | sm, primary, outline, fontSemibold, rounded, padding, gap, insetRing, focusVisible, cursorPointer, transition (no `shadow`) |
| **Card** | md, primary, outline, rounded, border, padding, gap, flex, column |
| **Row** | md, row, flex, itemsCenter, gap, noPadding, noBorder, noInsetRing, outline, sharp |
| **Col** | md, column, flex, gap, noPadding, noBorder, noInsetRing, outline, sharp |
| **Stack** | md, flex, column, flexWrap, gap, padding, noBorder, noInsetRing, outline, sharp |
| **Badge** | sm, secondary (neutral default; color via success/danger/…), outline, pill, fontSemibold |
| **Chip** | md, secondary (not primary!), outline, rounded, fontSans |
| **NavLink** | sm, primary, outline, rounded, noBorder, noShadow, noInsetRing, wFull, textLeft, focusVisible |
| **Progress** | md, primary, pill, transition, overflowHidden, wFull, noMargin (`value` required unless `indeterminate`, `max` 100). Fill sub-theme `progress.fill`: filled, wFull, hFull |
| **Link** | md, underline, fontSans, cursorPointer, inheritSize, wFit, focusVisible (link color by default; no appearance or variant default) |
| **Input** | sm, primary, outline, rounded, wFull, insetRing, focusVisible |
| **Textarea** | the Input defaults plus resizeY |
| **Avatar** | md, secondary, outline, pill, border, inlineFlex, itemsCenter, justifyCenter, overflowHidden, relative, noShrink, noInsetRing, fontMedium. AvatarGroup: md, flex, row, itemsCenter |
| **Skeleton** | md, rounded, block, wFull, skeleton (aria-hidden; one line of text tall at its size) |
| **Breadcrumb** | sm, secondary, fontSans (`breadcrumb.main`; no variant: `filled`/`outline`/`ghost` are deprecated and ignored). Parts: `breadcrumb.list` (flex, flexWrap, itemsCenter, gap), `breadcrumb.item` (focusVisible, transition; a long item wraps), `breadcrumb.separator` |
| **SegmentedControl** | sm, primary, outline, rounded, inlineFlex, itemsStretch, padding, wFit (`segmentedControl.main`, a neutral track as tall as a Button; `wFull` fills the width). `segmentedControl.item`: sm, primary, outline, rounded, inlineFlex, itemsCenter, justifyCenter, relative, padding, gap, fontSans, fontMedium, cursorPointer, transition, whitespaceNowrap. The control's size, appearance, variant and shape reach the segments |
| **Icon** | md, inlineFlex, itemsCenter, justifyCenter, outline, rounded, noPadding, noBorder, noInsetRing, noShadow, noShrink, noTransition, wFit |
| **Checkbox** | md, primary, border, rounded, filled, focusVisible, cursorPointer |
| **Label** | sm, flex, column, itemsStart, gap, inheritAppearance, fontMedium (use `row` for inline controls like Checkbox) |
| **Modal** | md, wFull, flex, column, overflowAuto, relative, noPadding, gap, rounded, shadow, primary, outline |
| **Container** | md, wFull, flex, column, itemsCenter, gap, noPadding, outline, sharp |
| **Section** | md, wFull, flex, column, itemsStart, gap, padding, noBorder, noInsetRing, noShadow, outline, sharp, responsiveSizing |
| **Typography** (Text, Title, etc.) | md, inheritAppearance (not primary!), outline |
| **Layout** (Row, Col, Stack, Card, Grid*) | gap, md, outline |

## Exports

- `@vaneui/ui` — All components + ThemeProvider + useTheme + defaultTheme + types
- `@vaneui/ui/vars` — CSS variables and component rules (`vars.css`), for a Tailwind v4 build
- `@vaneui/ui/tokens` — Design tokens and the `mobile` / `tablet` / `desktop` breakpoints (`tokens.css`); import it next to `vars` in a Tailwind v4 build, or the responsive props emit no CSS
- `@vaneui/ui/css` — Pre-built component styles (`ui.css`), self-contained
- The three stylesheet entries also carry a `types` target (an empty module that `scripts/generateDualTypes.ts` writes to `dist/types/stylesheet.d.mts` and `.d.cts`), so `import '@vaneui/ui/css'` in a TypeScript file resolves. Keep their top-level `default`: Tailwind resolves `@import "@vaneui/ui/vars"` under the `style` condition alone and fails without it
- `@vaneui/ui/{component}` — Per-component entry points (`@vaneui/ui/button`, `@vaneui/ui/alert`, ...). The `exports` map in `package.json` is written by hand: a new component directory needs its entry there, and `export-surface.test.ts` fails until it has one
