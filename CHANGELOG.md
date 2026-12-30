# Changelog

All notable changes to `@vaneui/mcp` are recorded here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the
package follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html). The entries up
to 1.2.0 were written from the commit history, and their dates are the dates of the release
commits.

## Unreleased

## 1.3.24

`2026-12-30`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.20.0: focus that shows at once and in full, filled text
  that paints its fill, sizes that step apart, a gray `Progress` track under more contrast and the
  new chart colors.
- `list_docs`, `search_docs` and `get_doc` have six new pages: Interaction States, Empty States,
  Errors, Loading, Browser Support and Versions and Upgrades.
- Component pages carry their first example, a picture of their parts and the version each
  component arrived in.

## 1.3.23

`2026-12-27`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.19.0: the tinted `Alert` and its tighter corners, and the
  warning colors, text levels, shadows and gray ramp of 1.18.0.
- `list_docs`, `search_docs` and `get_doc` have five new pages: All Tokens, Chart Colors, Icons, For
  Designers and Roadmap.
- The token pages give each token as a table row: its value in light and dark, the contrast of a text
  color and what uses it.

## 1.3.22

`2026-12-25`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.17.0. The pages and examples write the new prop names:
  `as` (it was `tag`), `prefix` and `suffix` (`startSection` and `endSection`), `content` on
  `PopupTrigger` (`popup`), `laptopHide` and the other `laptop*` props (`desktop*`), `flexNowrap`
  (`flexNoWrap`) and `radioGroup` on `Field` (`radiogroup`). The Common Props page lists the old names.
- `get_component_props` lists a prop that `@vaneui/ui` renamed once, under its new name.
- The foundations pages are rewritten in shorter words, and the tokens and their code sit on one new
  page, `design-tokens`.

## 1.3.21

`2026-12-24`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.16.0 and 1.16.1. The pages describe the one scale
  for surface padding, corners and control sizes (a Card and a Modal pad 12 to 40px from `xs`
  to `xl`, surfaces take 8 to 16px corners, controls are 24 to 48px tall) and the hover and
  pressed steps that move one lightness step from a part's resting color. `css-variables` gains
  the section `where-the-hover-and-pressed-tokens-are-painted`, which lists the components that
  still paint those tokens as written. The fill rules on the typography, Label, Table and Color
  pages now hold inside any filled component, not only a filled Card, Section or Alert.

## 1.3.20

`2026-12-21`

### Added

- Nine Foundations pages from vaneui.com in the docs corpus: `principles`, `color`,
  `typography`, `spacing-and-layout`, `shape`, `elevation`, `motion`, `accessibility` and
  `writing-ui-text`. They give the rules behind the defaults with the numbers that back them
  (contrast ratios, the type and spacing scales, radii, shadows, durations) and the UI text rules.

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.15.0. The component pages gain sections on choosing
  between related components, what to do and avoid, and keyboard and screen reader support. The
  Modal page's "Accessibility and advanced props" section is now "Modal keyboard and screen reader
  support" (section id `modal-keyboard-and-screen-reader-support`). The pages describe the 1.15.0
  role tokens (`--color-surface`, `--color-ink`, `--color-line`, `--color-selected` and the chart
  copies), the text roles on `Text` (`lead`, `label`, `caption`, `metric`), `data-theme="system"`,
  the motion and elevation tokens, `@vaneui/ui/tokens.json`, and the contrast the colors keep:
  hover and pressed steps with text at 4.5:1, a pressed step past the hover step, field edges at
  3:1. Before, the corpus described `@vaneui/ui` 1.14.0.

## 1.3.19

`2026-12-19`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.14.0. The typography, `Label`,
  `List` and `Blockquote` pages and the variant inheritance guide say that on a filled Card,
  Section or Alert whatever paints no surface of its own takes the fill's text color, and ghost
  components take its hover and pressed colors too. `Text`, the titles, `NavLink`, `MenuItem` and
  the table cells default to `textStart`, and the props data marks it as the default. The Modal,
  Popup, Tooltip and dark mode pages say that an overlay takes the direction, `lang`, theme, seed
  colors, corner scales and fonts of the place it opens from. The Menu, Popup and Tooltip pages
  cover Tab through an open popup. The Switch page and the `readOnly` description say a read-only
  field paints the muted gray of a disabled one. The Select page says the styled list needs
  `appearance: base-select` and `overflow-clip-margin`, the Accordion page that the height
  animation needs `::details-content` and `interpolate-size`, and the Label and Field pages give
  the order in which a parent's size and a provider default settle a control's size. Before, the
  corpus described `@vaneui/ui` 1.13.2.

## 1.3.18

`2026-12-17`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.13.2. The usage guide and the Menu, Popup and Tooltip
  pages say which ARIA the trigger of a `Menu` or `PopupTrigger` gets for the element it renders: a
  button or link gets `aria-haspopup`, `aria-expanded` and `aria-controls`; a text field, textarea
  or select only `aria-controls`, with the popup named after the field's label, and
  `role="combobox"` adds `aria-expanded`; a `Badge`, `Avatar` or `Card` only `aria-controls` and a
  development warning, so it belongs inside an `IconButton` or `Button`. They also say that a
  `Tooltip` around a whole `Menu` or `PopupTrigger` moves onto its trigger. Before, the corpus said
  every Menu trigger gets `aria-haspopup` and `aria-expanded`.

## 1.3.17

`2026-12-16`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.13.1. The Code page and the usage guide say that Code
  wraps with the sentence around it (a token longer than the line breaks anywhere, and a token in
  a table cell keeps its whole width), with `whitespaceNowrap` to keep it on one line. The
  SegmentedControl page says the control never runs past its container: the segments shrink and a
  label without room ends in an ellipsis. The Menu page covers `aria-current="page"` on a
  `MenuItem` and a menu that keeps the width of its longest item. The CSS variables page lists
  `--color-border-toggle`, `--color-bg-toggle` and `--color-bg-toggle-knob`, and the field pages
  give the placeholder contrast on a filled field. Before, the corpus said that Code does not wrap
  and listed `--color-border-form` as the edge of Checkbox, Radio and Switch.

## 1.3.16

`2026-12-15`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.12.1. The props lists, the usage guide, the
  Tailwind-to-props reference and the Text, Divider, Section, Code, Radio, Input and Select pages
  cover `minHDvh` and `hDvh` (a box at least, or exactly, as tall as the visible viewport),
  `textBalance` and `textPretty`, `flex1` and `noShrink` on the typography components and
  `Divider`, `truncate` and `minW0` on `Code`, `alignSelf*` on `Input`, `Select` and `Textarea`,
  the cursor props on `Row`, `Col` and `Stack`, and `srOnly` on `Checkbox`, `Radio` and `Switch`.
  Before, it listed `min-h-dvh`, `text-balance`, `flex-1` and the other classes for these.

## 1.3.15

`2026-12-14`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.12.0. The Grid page, the props lists, the usage guide,
  the responsive sections guide and the Tailwind-to-props reference cover `noCollapse` (a grid keeps
  its column count at every width) and `autoFit` (columns fitted to the grid's own width, at least
  `--grid-min` wide), and say that `Grid4` drops to 2 columns below 1024px. Before, it kept the columns on a
  phone with a `max-mobile:grid-cols-*` class and listed 3 tablet columns for `Grid4`.

## 1.3.14

`2026-12-14`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.11.0. The Input and Select pages and the usage guide
  say that `flex1`, `flexAuto` and `flexNone` go to the wrapper box of an Input with a section and
  of a Select, so those fields grow in a `Row` like a plain Input. The code samples of 17 more
  pages drop props that repeat a default and use props in place of utility classes.
- The package's `author` field names VaneUI with the contact address
  [hello@vaneui.com](mailto:hello@vaneui.com) and https://vaneui.com, so npm and package tools show
  where to write, and the README lists it under Links. Before, the `author` field was `VaneUI` alone.

## 1.3.13

`2026-12-10`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.10.0, the new default look. The component pages
  and props lists show `squircle` as the default shape, `fontMedium` on Button and Badge, checked
  toggles in the accent colour, a neutral Alert strip, app-screen heading sizes at `md`, label
  and help text at the size of the control text, Tooltip text 2px under its Button's, the
  `prefers-contrast: more` colours and the 24px targets of Checkbox, Radio and Switch.

## 1.3.12

`2026-12-09`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.9.0. The component pages and props lists add cell
  alignment on `Table` and its parts (`alignTop`, `alignMiddle`, `alignBottom`, `alignBaseline`),
  `tabularNums` / `proportionalNums`, `minW0`, and `divided` on `Row`, `Col` and `Stack`; the
  Text page covers the `truncate` fix, and the NavLink page the straight indicator bar on rounded
  links. The prop-to-class map lists `min-w-0`, `align-*` and `tabular-nums`.
- The README links the server's [Glama](https://glama.ai/mcp/servers/vaneui/mcp) listing: a
  score badge, a short section on trying the tools online, and an entry under Links.

## 1.3.11

`2026-12-06`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.8.6. A new `accordion` page and props list cover
  `Accordion` and `AccordionItem`. The component pages add the `squircle` shape, seed colours
  (`--seed-accent` and the other appearances), the scroll effects (`scrollHighlight` on Mark,
  `scrollProgress` on Progress, `scrollShadow` and `scrollFade` on layout boxes), `glide` on
  Row and Col, the sliding SegmentedControl surface, `autosize` on Input and Select, the
  `:user-invalid` look of fields, and Modal, Overlay and Popup in the browser's top layer.
- The daily corpus sync commits the re-synced docs to `main` when the tests pass on them. It
  opened a pull request before, which needed GitHub Actions to be allowed to create and
  approve pull requests in the repository.

## 1.3.10

`2026-12-02`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.8.4. The SegmentedControl page says the control is
  as wide as its segments, also in a Card, `Col` or Field, and gives its own `readOnly` and
  `invalid`; the Breadcrumb page says a long item wraps and that `filled`, `outline` and
  `ghost` are deprecated; the Table page covers striped and hoverable rows on a fill, and the
  Modal page the focus guards around the dialog. Several component pages carry fixed samples
  and props tables.

### Fixed

- `get_component_props` describes Menu by its dropdown, and lists the parts of multi-part
  pages. The prop list of `menu` came from the menu items' theme, so it gave Menu the items'
  defaults (`sm`, no `shadow`, `wFull`) and categories, where Menu's props go to the dropdown
  (`md`, `shadow`, `wFit`). The sync now reads the `propsTables` line of each docs page, the
  tables vaneui.com shows, and takes every table's categories and defaults from its own theme
  node: `menu` gives one list each for `Menu`, `MenuItem` and `MenuLabel`, `avatar` adds
  `AvatarGroup`, `breadcrumb` adds `BreadcrumbItem`, `segmented-control` adds
  `SegmentedControlItem`, and `blockquote` gains its Border category. In
  `component-props.json`, the rows of such a page carry a `component` field.
- A `search_docs` regex that backtracks without end, such as `(\w+\s?)+$X`, no longer stops
  the server. It held the server's only thread, so that call and every later one, on any tool,
  went unanswered. A regex search now stops after one second with an error that says why.
- The tools take inputs of a bounded length: `query` up to 500 characters, `slug` and
  `section` up to 200. Before, any length was read: a 1MB slug took seconds to answer, and an
  error quoted the whole input back, so the answer was over 1MB long. An error now quotes at
  most the first 80 characters of an input, also for an invalid regex.

## 1.3.9

`2026-11-26`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.8.3. The Card, Modal, Title and Text pages and the
  usage guide give the type sizes inside a Card or Modal (a `Title` 18px by default, an unsized
  `Text`, `List` or `Blockquote` 14px), the Breadcrumb page its text sizes (12 to 20px, 14px by
  default), and the Alert page uses a plain `Text` for a description instead of `Text sm`.

## 1.3.8

`2026-11-25`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.8.2. The dark mode page, the CSS variables page and
  the usage guide describe `--color-bg-raised`: in the dark scheme Cards, menus, modals, the
  open Select list and outline Buttons sit one step above the page, and the primary hover and
  pressed colors step above them.

## 1.3.7

`2026-11-23`

### Added

- Four docs pages from the re-sync, with their prop tables in `get_component_props`: `avatar`
  (Avatar and AvatarGroup), `breadcrumb` (Breadcrumb and BreadcrumbItem), `segmented-control`
  (SegmentedControl and SegmentedControlItem) and `skeleton` (the `skeleton` prop and the
  Skeleton box).

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.8.0. The pages and the usage guide describe the
  `skeleton` prop, `startSection` and `endSection` on fields, Textarea `autosize`, Table
  `striped` and `hoverable`, Badge `dot`, Progress `indeterminate`, `srOnly`, the aspect props,
  `gapXs` to `gapXl`, the gentler Card, Modal and Img corners and the `--br-scale` variable.

## 1.3.6

`2026-11-22`

### Added

- Six docs pages from the re-sync: `tailwind-to-props` (Tailwind CSS classes to VaneUI props),
  `responsive-sections`, `light-dark-tailwind-v4`, `oklch-color-scales`,
  `color-contrast-light-dark` and `markdown-react-components`.

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.7.2. The Alert page and the usage guide say that a
  `Text` message follows the Alert's size, and the Table page says which row, section and cell
  props need 1.7.2. The component pages end with the FAQ sections from vaneui.com.
- The npm page shows the README again. A pre-release published after 1.3.5 left it without
  one; pre-releases now stop once their version is on npm.

### Fixed

- `search_docs` puts the sections of a page the query names first: "modal focus trap" opens on
  the Modal page. With the FAQ sections of this re-sync, an Overlay answer whose heading holds
  "trap focus" came first. A query in quotes, such as `"focus trap"`, ranks the sections that
  hold the phrase first.

## 1.3.5

`2026-11-21`

### Changed

- The README, which npm shows on the package page, links to the AI assistants setup guide, the
  docs, `llms.txt` and `llms-full.txt` on vaneui.com, and says how an assistant without MCP
  support reads the docs. Before, it linked to vaneui.com once, from the word VaneUI.

## 1.3.4

`2026-11-20`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.7.1. The pages and the usage guide describe the
  text of Button, Badge, Chip and the other boxed components centered by its capital height
  (1.7.0), and the 1.7.1 sizes: `Input`, `Textarea`, `Select`, `Field`, `Badge` and `Table`
  default to `sm`, `Icon` sizes are 12 to 32px, and the parts of a Card and a Modal sit one
  inset apart.

## 1.3.3

`2026-11-20`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.6.3. The Alert page and the usage guide describe
  the new Alert sizes, the message block that fills the row, and where an action goes.

## 1.3.2

`2026-11-20`

### Changed

- The package's `homepage` is now `https://vaneui.com/`, so the Homepage link on the npm page
  opens the VaneUI site. Before, it opened this repository's README on GitHub. The repository
  link still points at GitHub.

## 1.3.1

`2026-11-19`

### Added

- Two docs pages from the re-sync: `vite` (the Vite setup guide) and `markdown` (rendering
  Markdown with `@vaneui/md`).

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.6.2. The Table page and the usage guide say that a
  filled Table draws its row lines in the divider color of a fill.

## 1.3.0

`2026-11-16`

Search that ranks its results, a tool that reads a docs page, a corpus that holds only what
helps a project using VaneUI, and a wider Node range.

### Added

- `get_doc` tool. `get_doc(slug)` returns a page's intro and the list of its sections, and
  `get_doc(slug, section)` returns one section in full, subsections and code examples
  included. Before, no tool returned a docs page: a client without resource support could
  only read the snippets `search_docs` gave it.
- `get_doc` and `get_component_props` take the slug the way a model meets it: a component
  name (`IconButton`), a file name (`icon-button.md`), a docs link or a resource URI. A docs
  link with a `#fragment` opens that section. An unknown page, section or component comes
  back with the closest names before the full list.
- `search_docs` takes an optional `limit` (1 to 50, 10 by default).
- Three docs pages from the re-sync: `ai-assistants`, `nextjs` and `forms`.

### Changed

- `search_docs` returns doc sections, best first, instead of the first 50 matching lines in
  file order. The query is split into words. Sections that hold every word come before
  sections that hold some, and a word in a heading or page title counts more than one in the
  text. A query with several words no longer has to appear as one exact string, so "modal
  focus trap" finds the Modal page, and `themeDefaults` finds the Theme Defaults guide first.
- Each `search_docs` result has `slug`, `section` and `heading` next to `uri`, `lineNumber`
  and `snippet`. Pass `slug` and `section` to `get_doc` to read the section. A list holds at
  most 3 sections of one page, and a second text block says how many sections matched when
  the list was cut.
- The corpus holds an allow-list of consumer-facing material from the vaneui repo: the usage
  guide, the prop-to-Tailwind mapping and five sections of the project overview. A new rule
  file or overview section stays out until it is added to the list.
- `engines.node` is `>=20` (was `24.x`), so `npx @vaneui/mcp` no longer warns or fails on
  Node 20, 22 and versions after 24.
- The corpus is re-synced from the docs of `@vaneui/ui` 1.6.0. A scheduled workflow now
  re-syncs it daily and opens a pull request when the docs changed.

### Removed

- The resources `vaneui://docs/component-patterns`, `css-conventions`, `e2e-testing`,
  `naming-law`, `playground-examples`, `props-and-theme` and `testing`, and the contributor
  sections of `vaneui://docs/claude`. They are rules for working on the library itself (its
  verification pipeline, release policy, tests and theme internals) and steered agents in
  projects that only use VaneUI.

### Fixed

- `zod` is a declared dependency. The server imports it, but it was installed only because
  the MCP SDK depends on it.
- The corpus sync takes a guide that sits beside the component pages, such as the Forms
  guide. Before, a page without a `componentKey` stopped a strict sync, so the corpus could
  not be re-synced once the docs had such a page. A component page that lost its
  `componentKey` still stops it.

### Security

- `@modelcontextprotocol/sdk` raised from `^1.29.0` to `^1.32.2` and the locked dependencies
  under it refreshed. `npm audit` reported 10 vulnerabilities before (1 critical, 6 high,
  3 moderate) and reports none now.

## 1.2.0

`2026-11-02`

### Changed

- `get_component_props` returns plain text, one line per category with the default marked,
  instead of every prop row as JSON. By default it lists the component's own props and names
  the shared layout categories and defaults the component takes. Slug `common` lists the
  shared layout props once, and detail `full` adds descriptions and the shared props.
- The split between a component's own props and the shared ones is read from the docs site,
  so it matches the props tables on vaneui.com.

## 1.1.5

`2026-10-31`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.5.0.

## 1.1.4

`2026-10-29`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.4.6.

### Fixed

- The `claude` resource leaves out the vaneui repo's contributor rules.

## 1.1.3

`2026-10-29`

### Added

- The server is published to the official MCP Registry as `io.github.vaneui/mcp` on stable
  releases.

### Changed

- The sync expands the `{% include %}` tags of docs pages and leaves partials out of the
  corpus.
- Docs corpus re-synced for `@vaneui/ui` 1.4.5.

## 1.1.2

`2026-10-11`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.4.4.

## 1.1.1

`2026-09-30`

### Changed

- Docs corpus re-synced for `@vaneui/ui` 1.4.1 to 1.4.3.
- The package is published to npm with trusted publishing.

## 1.1.0

`2026-08-18`

### Added

- Eight component pages: Field, Alert, Spinner, Tooltip, Textarea, Select, Radio and Switch.
  The prop table covers 41 components.

## 1.0.0

`2026-08-16`

First release on the version line shared with `@vaneui/ui` and `@vaneui/md`. The server
exposes the VaneUI docs as `vaneui://docs/<slug>` resources and has two tools, `search_docs`
and `get_component_props`.
