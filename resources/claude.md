# CLAUDE.md

## Project Overview

VaneUI (`@vaneui/ui`, v1.15.0) is a React component library with 40+ customizable React components (50+ named exports including sub-components). Built with TypeScript, React 19, Tailwind CSS v4, and Rollup. Uses a boolean props API (`<Button primary lg filled>`) and CSS variable-based theming via `ThemeProvider`.

## Component Inventory

| Category | Components | `data-vane-type` |
|----------|-----------|-----------------|
| **Interactive** | Button, IconButton, Badge, Chip, Code, Kbd, Mark, Icon, Spinner, Progress, Avatar (+ AvatarGroup), Skeleton | `ui` |
| **Form** | Input, Textarea, Select, Checkbox, Radio (+ RadioGroup), Switch, SegmentedControl (+ SegmentedControlItem), Label, Field | `ui` (Field is `layout`) |
| **Overlay / Floating** | Overlay, Modal (+ Header/Body/Footer), Popup, Tooltip | `layout` |
| **Menu / Nav** | Menu (+ Item/Label), NavLink, Breadcrumb (+ BreadcrumbItem), ModalCloseButton, PopupTrigger | `ui` |
| **Layout** | Card (+ Header/Body/Footer), Section, Container, Row, Col, Stack, Grid2–6, Divider, Img, Alert, Accordion (+ AccordionItem), Table (+ Thead/Tbody/Tfoot/Tr/Th/Td/Caption) | `layout` |
| **Typography** | Text, Title, SectionTitle, PageTitle, Link, List, ListItem, Blockquote | `ui` |

## Prop System (Boolean Flags)

Props are grouped into **mutually exclusive categories** — only one value per category is active:

| Category | Values |
|----------|--------|
| **size** | `xs`, `sm` (default for Button, IconButton, Input, Textarea, Select, Field, Label, NavLink, MenuItem, MenuLabel, Tooltip, Badge, Table, Breadcrumb, SegmentedControl), `md` (default for others), `lg`, `xl` |
| **appearance** | `primary`, `accent`, `secondary`, `tertiary`, `success`, `danger`, `warning`, `info` |
| **variant** | `filled`, `outline` (default), `ghost` |
| **shape** | `pill`, `rounded`, `sharp`, `squircle` (the default of every component that is not a pill or sharp; `corner-shape: squircle` at `--squircle-scale` (2.4, `tokens.css`) times the rounded radius where supported, else exactly `rounded`; `vane-squircle rounded-(--br-squircle)`, SQUIRCLE in `rules.css`) |
| **display** | `flex`, `inlineFlex`, `block`, `inline`, `grid`, etc. |
| **flexDirection** | `row`, `column`, `rowReverse`, `columnReverse` |
| **fontWeight** | `fontThin` through `fontBlack` |
| **textAlign** | `textLeft`, `textCenter`, `textRight`, `textJustify` |

Additional toggle props: `gap`/`noGap` (`gapXs`–`gapXl` fix the step at every size), `padding`/`noPadding`, `shadow`/`noShadow` (`shadowXs`–`shadowXl` fix the size), `insetRing`/`noInsetRing`, `border`/`noBorder`, `underline`, `uppercase`, `italic`, `fontBold`, `fontSemibold`, `fontMono`, `transparent`, `responsiveSizing`, `sticky`, `flexWrap`, `itemsCenter`, `justifyBetween`, `srOnly` (typography and Label; a Label around its control hides only its text; on Checkbox, Radio and Switch it hides the whole control and the input stays in the tab order), `textBalance`/`textPretty` (text-wrap, on the typography), `flex1`/`flexAuto`/`flexNone`/`noShrink` on the typography and Divider, `truncate` and `minW0` on Code, `alignSelf*` on Input, Select and Textarea (the wrapper of a sectioned Input and of a Select), etc.

Layout extras: Grid2–6 drop to fewer columns below 1024px and 768px (Grid2 2→1, Grid3 3→2→1, Grid4 4→2, Grid5 5→3→2, Grid6 6→4→2, the `max-tablet:`/`max-mobile:` classes in each theme); `noCollapse` keeps the count at every width and `autoFit` fits columns at least `--grid-min` (12rem) wide into the grid's own width, at most N (`GridColumnsClassMapper`, the track lists `--vane-grid-all`/`--vane-grid-fit` on `.vane-grid` in `rules.css`). `divided` (Grid2–6: 1px lines around and between the cells instead of the gap, as outlines; Row, Col and Stack: a 1px line between the children instead of the gap, the start border of every child after the first, `FlexDividedClassMapper`, direction- and `*Stack`-aware), `minW0` (`min-w-0`) and `minHDvh` (`min-h-dvh`) on Row, Col, Stack, Card, Grid, Section and Container, `hDvh` (`h-dvh`, next to `hScreen`) wherever the height props are, `cursor*` on Row, Col, Stack and Card, `tabularNums`/`proportionalNums` (font-variant-numeric, inherited) on the typography, Badge, Table, Th, Td and those layout boxes, `strongBorder` (border in the appearance's strong color), `pointerEvents*` and `whitespace*` on layout components. NavLink takes `indicatorStart` or `indicatorBottom` (accent mark when active or `aria-selected`; on a `filled` item, whose fill is under the mark, the item's own text color; on a fill an outline or ghost item's mark is the fill's text color and its rail the fill's divider line, `--vane-fill-divider`): on a `sharp` item edge shadows (a start rail with a 2px mark, or a bottom bar); on any other shape a straight bar inside the item, drawn as a background image by the marker classes `vane-indicator-start-bar` / `vane-indicator-bottom-bar` (NAVLINK INDICATOR BARS in `rules.css`), because an edge shadow bends with the corner. `glide` on Row and Col draws one pill for the NavLinks that are its direct children: it slides to the link under the pointer or keyboard focus and rests on the current one (`aria-current="page"` or `aria-selected`), in each link's own tint; the links' own tints turn transparent and their rails, bars and focus rings stay. Two anchor layers in `rules.css` (`.vane-glide`), inside `@supports (anchor-name: --a)`; a popup on a link keeps the pill's anchor through `--vane-anchor-name` (`utils/anchorName.ts`). `aspectSquare`/`aspectVideo`/`aspectAuto` on Img, Card, Row, Col and Stack.

Component extras: Accordion/AccordionItem on native `<details>`: items share a generated `name` (so one stays open) unless `multiple`; `title`, `defaultOpen`, controlled `open` + `onOpenChange(open)`, `disabled`; the height animates through `::details-content` where `interpolate-size` is supported too (Chrome 131; Safari and Firefox open at once). SegmentedControl takes `value`/`defaultValue`/`onChange`/`name`/`disabled`/`readOnly`/`required`/`invalid` like RadioGroup, and a segment's `className` and `style` go to its `<label>` while `ref` and the other attributes go to its radio. With anchor positioning the control draws the selected surface as its sliding `::before` (anchor `--vane-segment`, scoped to the control) and the selected segment turns transparent; a segment with its own appearance, size, variant or shape, or a disabled one, paints itself (rules in `@supports (anchor-name: --a)` in `rules.css`). `prefix`/`suffix` on Input (Select takes `prefix`; Field passes both to the control it renders), `autosize` on Textarea (height), Input and Select (width: content width up to the container, the wrapper fits the field; `AutosizeWidthClassMapper` drops the base width class), Textarea `resizeY` (default)/`resizeX`/`resize`/`resizeNone`, Table `striped`/`hoverable` (a filled Table's `Caption`, outside the table's box, takes the text color of the element that holds the Table, `--vane-caption-ink`, as a Text there would; an outline or ghost one the Table's), table cell alignment `alignTop` (default)/`alignMiddle`/`alignBottom`/`alignBaseline` on Table, Thead, Tbody, Tfoot, Tr, Th and Td (each sets `--vane-cell-align`, which `.vane-table-cell` reads in `rules.css`, so the nearest one wins; `.vane-table` resets it to top for a nested table), Badge `dot` (with no text the Badge is the dot, and its inset ring is the dot's 1px edge, so the dot reaches 3:1: the fill's text color on every fill in every appearance, the warning edge around a filled warning dot elsewhere, transparent otherwise; BADGE DOT EDGE in `rules.css`), Progress `indeterminate`. Text roles (`textRole` category, on `Text` only, `TEXT_CATEGORIES`): `lead` (lg secondary), `label` (sm fontMedium), `caption` (xs secondary), `metric` (xl fontSemibold tabularNums). `ComponentTheme.resolveExtractedKeys` expands the role into the keys of their categories (`TEXT_ROLES` in `props/textRoles.ts`, `ROLE_CATEGORIES` in `ComponentTheme.tsx`), after the props and defaults are resolved: a prop of the same category on the element wins without a warning, and two roles warn like two keys of any category.

Scroll effects (CSS scroll-driven animations behind `@supports`, no script; the SCROLL EFFECTS section of `rules.css`, registered properties prefixed `--vane-`): Mark `scrollHighlight` sweeps its highlight in on a `view()` timeline (full highlight without support or with reduced motion). Progress `scrollProgress` fills with the page scroll (`scroll(root block)`), needs no `value`, renders `aria-hidden` with no role or value, and is hidden without support. `scrollShadow` on Section, Container, Row, Col, Stack and Card (not Grid) fades `--scroll-shadow` (the md layout shadow) in over the first 32px of page scroll, keeping the component's own box-shadow; none without support. `scrollFade` on Col, Stack, Row, Card, ModalBody and Popup (Menu dropdowns by default, `menuPopupDefaults`) masks the scroll box's edges on a `scroll(self)` timeline (inline axis on a row, the Popup's inner `.vane-popup-scroll`), `--scroll-fade-size` long (1.5rem); the box needs a height and overflow; no fade without support.

Loading placeholders: `skeleton` on any component sets `data-skeleton`, `aria-busy` and `inert`; the unlayered SKELETON rules in `rules.css` then draw it and every component inside it as a placeholder (text as line-through bars, the box components as solid shapes, containers keep their surface). The pass-down is CSS only, so children carry no attribute. An empty text component draws one default bar (`random(8ch, 16ch)` per element, 12ch without `random()`; `--skeleton-text-width` sets one length) and an empty Button, Badge, Chip, Code, Kbd or Mark the room of a 6ch label (`--skeleton-label-width`), so no filler text is needed. `Skeleton` is the plain box for areas with no component. On `Modal` and `Popup` the attributes go to the content instead (the Modal's body, footer and title through `ModalContext`, the Popup's scroll box), the dialog only gets `aria-busy`, so it stays focusable and closable; its initial focus runs again when `skeleton` turns off.

**Breakpoints** (layout components): `mobileStack`, `tabletStack`, `laptopStack`
**Hide**: `mobileHide`, `tabletHide`, `laptopHide`; **Show** (only below the width): `mobileShow`, `tabletShow`, `laptopShow`
**Responsive width** (full width below the width): `mobileWFull`, `tabletWFull`, `laptopWFull`

**Old names**: `tag` (now `as`), `startSection`/`endSection` (`prefix`/`suffix`), PopupTrigger `popup` (`content`), `desktopHide`/`desktopShow`/`desktopStack`/`desktopWFull` (`laptop*`; they act below 1280px, where a desktop does not), `flexNoWrap` (`flexNowrap`) and Field `radiogroup` (`radioGroup`) keep working and are `@deprecated`. Write the new ones. `ComponentKeys` holds both names of an on/off prop, the new one right before the old one, and `DeprecatedKeys` (`props/deprecatedKeys.ts`, exported) maps the old to the new. The engine resolves a key to its new name: `readKey` reads a value under either name (the new one wins when it is not `undefined`), and a class mapper's old field is an accessor of the new one. A theme's `defaults` and `extraClasses` hold a renamed key under both names with one value, so app code in a `themeOverride` or after `useTheme()` reads, changes or removes either: `withBothNames` settles the two whenever values go into a theme (merged by a provider, given to `withDefaults`, left behind by an override), by the name that no longer holds the value stored there before (a symbol key on the values, which a spread copy keeps). A component that reads its element itself calls `givenTag(props)` (`utils/givenTag.ts`: `as`, else `tag`). See "Renaming a prop" in `.claude/rules/naming-law.md`.

## Key Defaults (Do NOT Redundantly Specify)

> **Source of truth:** each component's `src/components/ui/{component}/{component}Defaults.ts` (typography components mirror under `ui/typography/{component}/{component}Defaults.ts`). The table below is curated for the defaults that are most commonly forgotten — it drifts faster than the source. When in doubt, read the defaults file.

| Component | Defaults |
|-----------|----------|
| **Button** | sm, primary, outline, fontMedium, squircle, padding, gap, insetRing, focusVisible, cursorPointer, transition (no `shadow`) |
| **Card** | md, primary, outline, squircle, border, padding, gap, flex, column |
| **Row** | md, row, flex, itemsCenter, gap, noPadding, noBorder, noInsetRing, outline, sharp |
| **Col** | md, column, flex, gap, noPadding, noBorder, noInsetRing, outline, sharp |
| **Stack** | md, flex, column, flexWrap, gap, padding, noBorder, noInsetRing, outline, sharp |
| **Badge** | sm, secondary (neutral default; color via success/danger/…), outline, pill, fontMedium |
| **Chip** | md, secondary (not primary!), outline, squircle, fontSans, fontMedium |
| **NavLink** | sm, primary, outline, squircle, noBorder, noShadow, noInsetRing, wFull, textStart, focusVisible |
| **Progress** | md, primary, pill, transition, overflowHidden, wFull, noMargin (`value` required unless `indeterminate` or `scrollProgress`, `max` 100). Fill sub-theme `progress.fill`: accent, filled, wFull, hFull (the fill takes the track's appearance only when one is set; in the dark scheme it paints the appearance's text color, and on a filled surface the value takes the fill's text color on a tint of it, `--vane-fill-ink` in `rules.css`, which also gives the edges of toggles on a fill) |
| **Link** | md, underline, fontSans, cursorPointer, inheritSize, wFit, focusVisible (link color by default; no appearance or variant default) |
| **Input** | sm, primary, outline, squircle, wFull, insetRing, focusVisible |
| **Textarea** | the Input defaults plus resizeY |
| **Avatar** | md, secondary, outline, pill, noBorder, inlineFlex, itemsCenter, justifyCenter, overflowHidden, relative, noShrink, noInsetRing, fontMedium. AvatarGroup: md, flex, row, itemsCenter |
| **Skeleton** | md, squircle, block, wFull, skeleton (aria-hidden; one line of text tall at its size) |
| **Breadcrumb** | sm, secondary, fontSans (`breadcrumb.main`; no variant: `filled`/`outline`/`ghost` are deprecated and ignored). Parts: `breadcrumb.list` (flex, flexWrap, itemsCenter, gap), `breadcrumb.item` (focusVisible, transition; a long item wraps), `breadcrumb.separator` |
| **SegmentedControl** | sm, primary, outline, squircle, inlineFlex, itemsStretch, padding, wFit (`segmentedControl.main`, a neutral track as tall as a Button; `wFull` fills the width). `segmentedControl.item`: sm, primary, outline, squircle, inlineFlex, itemsCenter, justifyCenter, relative, padding, gap, fontSans, fontMedium, cursorPointer, transition, whitespaceNowrap. The control's size, appearance, variant and shape reach the segments. It never runs past its container: the segments shrink and a label without room ends in an ellipsis |
| **Accordion** | md, flex, column, primary, outline, squircle, border, overflowHidden (`accordion.main`, a Card split into rows; one item open at a time unless `multiple`). Parts: `accordion.item` (the `<details>`, md), `accordion.summary` (flex, itemsCenter, justifyBetween, gap, padding, responsiveSizing, fontMedium, fontSans, cursorPointer, transition, focusVisible), `accordion.content` (flex, column, gap, padding, responsiveSizing), `accordion.chevron`. The Accordion's size reaches the parts by context |
| **Icon** | md, inlineFlex, itemsCenter, justifyCenter, outline, squircle, noPadding, noBorder, noInsetRing, noShadow, noShrink, noTransition, wFit |
| **Checkbox** | md, accent (checked controls take the accent; Radio and Switch too), border, squircle, filled, focusVisible, cursorPointer |
| **Alert** | md, primary (a gray strip; a status appearance tints it and colors its border, icon and title, or the text of a plain message), outline, squircle, border, padding, gap, flex, row, itemsStart, wFull |
| **Table** | sm, primary, outline, wFull, noBorder, fontSans. Th: fontMedium, borderB |
| **Kbd** | md, secondary, outline, squircle, fontSans, fontMedium, noBorder (a flat gray key) |
| **Label** | sm, flex, column, itemsStart, gap, inheritAppearance, fontMedium (use `row` for inline controls like Checkbox) |
| **Modal** | md, wFull, flex, column, overflowAuto, relative, noPadding, gap, squircle, shadow, primary, outline. A ModalCloseButton without a label inside it is square and one size below it (xs, xs, sm, md, lg) |
| **Container** | md, wFull, flex, column, itemsCenter, gap, noPadding, outline, sharp |
| **Section** | md, wFull, flex, column, itemsStart, gap, padding, noBorder, noInsetRing, noShadow, outline, sharp, responsiveSizing |
| **Typography** (Text, Title, etc.) | md, inheritAppearance (not primary!), outline |
| **Layout** (Row, Col, Stack, Card, Grid*) | gap, md, outline |

## Exports

- `@vaneui/ui` — All components + ThemeProvider + useTheme + defaultTheme + types
- `@vaneui/ui/vars` — CSS variables and component rules (`vars.css`), for a Tailwind v4 build
- `@vaneui/ui/tokens` — Design tokens and the `mobile` / `tablet` / `desktop` breakpoints (`tokens.css`); import it next to `vars` in a Tailwind v4 build, or the responsive props emit no CSS
- `@vaneui/ui/css` — Pre-built component styles (`ui.css`), self-contained
- `@vaneui/ui/tokens.json` — The design tokens in the DTCG format (`dist/tokens.json`, written by `scripts/generateDesignTokens.ts` at the end of the build)
- The three stylesheet entries also carry a `types` target (an empty module that `scripts/generateDualTypes.ts` writes to `dist/types/stylesheet.d.mts` and `.d.cts`), so `import '@vaneui/ui/css'` in a TypeScript file resolves. Keep their top-level `default`: Tailwind resolves `@import "@vaneui/ui/vars"` under the `style` condition alone and fails without it
- `@vaneui/ui/{component}` — Per-component entry points (`@vaneui/ui/button`, `@vaneui/ui/alert`, ...). The `exports` map in `package.json` is written by hand: a new component directory needs its entry there, and `export-surface.test.ts` fails until it has one
