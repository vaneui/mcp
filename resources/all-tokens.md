This list holds every VaneUI design token: [color](/docs/foundations/color), [typography](/docs/foundations/typography), spacing, radius, control height, shadow, motion, z-index, breakpoints and the rest. Each row shows a sample and the value, and most have a description.

The copy button on a row puts `var(--name)` on the clipboard, or the token's path where it has no CSS name. Search by name, value or description, or pick one group.

For design tools and token pipelines, the same data is in `@vaneui/ui/tokens.json`. To see the tokens in context, with the code to change them, read [Design Tokens](/docs/foundations/design-tokens).

**Color**

The text, background, border and focus colors of each appearance in light and dark, the role colors for your own elements and the neutral ramp the grays are steps of.

`palette`: Primitives: the neutral ramp every gray of the schemes is a step of. The steps 50 to 950 are the Tailwind palette's; the others are tuned steps between them.

`light.color dark.color`: The colors of the light scheme. The hover and pressed tints (bg-hover-*, bg-active-*, bg-filled-hover-*, bg-filled-active-*) are the fallback, painted only where the browser has no relative colors. Elsewhere a component moves its own rest background one OKLCH lightness step in the hue of its tint and the direction it goes from the rest color: 0.045 hovered and 0.08 pressed in the light scheme, 0.08 and 0.14 in the dark one, and its text moves just enough to keep 4.5:1. The colors of the dark scheme. The hover and pressed tints (bg-hover-*, bg-active-*, bg-filled-hover-*, bg-filled-active-*) are the fallback, painted only where the browser has no relative colors. Elsewhere a component moves its own rest background one OKLCH lightness step in the hue of its tint and the direction it goes from the rest color: 0.045 hovered and 0.08 pressed in the light scheme, 0.08 and 0.14 in the dark one, and its text moves just enough to keep 4.5:1.

| Token | Value | Description |
| --- | --- | --- |
| `--color-neutral-50` | #fafafa |  |
| `--color-neutral-100` | #f5f5f5 |  |
| `--color-neutral-150` | #ededed | Tuned: the light hover step of a tint, between 100 and 200, so the tertiary text still keeps 4.5:1 on the pressed step after it (200), and a pressed step stays 1.06:1 from hover. |
| `--color-neutral-200` | #e5e5e5 |  |
| `--color-neutral-300` | #d4d4d4 |  |
| `--color-neutral-325` | #bebebe | Tuned: dark secondary text, 1.25:1 above the tertiary (400) and 4.5:1 on its pressed tint (700); 300 is too close to the primary text. Also dark tertiary text under more contrast (7:1 on a raised Card) and the pressed step of the dark primary fill. |
| `--color-neutral-400` | #a1a1a1 |  |
| `--color-neutral-475` | #7a7a7a | Tuned: the dark field line, 3:1 on the dark page, a raised Card, the field and the tint of a status Field around it (the info tint is the lightest), where 500 is 2.83:1 on that tint. |
| `--color-neutral-500` | #737373 |  |
| `--color-neutral-550` | #646464 | Tuned: light tertiary text, 4.5:1 on its tint (100) and its pressed step (200), where 500 is 4.34:1, and 1.25:1 under the secondary (600). In the dark scheme the off track of a filled Switch, 3:1 on a raised Card, where 600 is 2.3:1, and the secondary fill, dark enough under its light text for a placeholder at 4.5:1 a clear step below a value (at 51% no placeholder fits between). |
| `--color-neutral-600` | #525252 |  |
| `--color-neutral-700` | #404040 |  |
| `--color-neutral-750` | #333333 | Tuned: the dark pressed step of the primary and tertiary tints, a step above the hover step and still 4.5:1 under the tertiary text (400), where 700 is 4.0:1; the divider between segments. |
| `--color-neutral-775` | #2c2c2c | Tuned: the dark hover tint of the tertiary and secondary grays, between their rest (800, the gray fill and the segment track) and pressed step, so the hover step goes up from 800. |
| `--color-neutral-800` | #262626 |  |
| `--color-neutral-900` | #171717 |  |
| `--color-neutral-950` | #0a0a0a |  |
| `--color-text-primary` | light #0a0a0a · dark #fafafa |  |
| `--color-text-secondary` | light #525252 · dark #bebebe |  |
| `--color-text-tertiary` | light #646464 · dark #a1a1a1 |  |
| `--color-text-link` | light #155dfc · dark #51a2ff |  |
| `--color-text-accent` | light #1143e2 · dark #51a2ff |  |
| `--color-text-success` | light #006c48 · dark #00d492 |  |
| `--color-text-danger` | light #b10000 · dark #ff6467 |  |
| `--color-text-warning` | light #844600 · dark #ffb900 |  |
| `--color-text-info` | light #006888 · dark #00d3f2 |  |
| `--color-text-filled-primary` | light #fafafa · dark #171717 |  |
| `--color-text-filled-secondary` | light #fafafa · dark #fafafa |  |
| `--color-text-filled-tertiary` | light #fafafa · dark #fafafa |  |
| `--color-text-filled-link` | light #dbeafe · dark #eff6ff |  |
| `--color-text-filled-accent` | light #ffffff · dark #ffffff |  |
| `--color-text-filled-success` | light #d0fae5 · dark #d0fae5 |  |
| `--color-text-filled-danger` | light #ffffff · dark #ffffff |  |
| `--color-text-filled-warning` | light #461901 · dark #461901 |  |
| `--color-text-filled-info` | light #cefafe · dark #cefafe |  |
| `--color-bg-primary` | light #ffffff · dark #0a0a0a |  |
| `--color-bg-secondary` | light #fafafa · dark #171717 |  |
| `--color-bg-tertiary` | light #f5f5f5 · dark #262626 |  |
| `--color-bg-accent` | light #eff6ff · dark #162456 |  |
| `--color-bg-success` | light #ecfdf5 · dark #002c22 |  |
| `--color-bg-danger` | light #ffecec · dark #460809 |  |
| `--color-bg-warning` | light #fffbeb · dark #432004 |  |
| `--color-bg-info` | light #ecfeff · dark #053345 |  |
| `--color-bg-form` | light #ffffff · dark #0a0a0a |  |
| `--color-bg-toggle` | light #737373 · dark #646464 |  |
| `--color-bg-toggle-knob` | light #ffffff · dark #d4d4d4 |  |
| `--color-bg-hover-primary` | light #f5f5f5 · dark #262626 | The hover tint: the fallback without relative colors. |
| `--color-bg-hover-secondary` | light #ededed · dark #2c2c2c | The hover tint: the fallback without relative colors. |
| `--color-bg-hover-tertiary` | light #ededed · dark #2c2c2c | The hover tint: the fallback without relative colors. |
| `--color-bg-hover-accent` | light #dbeafe · dark #192c6b | The hover tint: the fallback without relative colors. |
| `--color-bg-hover-success` | light #d0fae5 · dark #004f3b | The hover tint: the fallback without relative colors. |
| `--color-bg-hover-danger` | light #ffe2e2 · dark #580c0e | The hover tint: the fallback without relative colors. |
| `--color-bg-hover-warning` | light #fef3c6 · dark #733e0a | The hover tint: the fallback without relative colors. |
| `--color-bg-hover-info` | light #cefafe · dark #104e64 | The hover tint: the fallback without relative colors. |
| `--color-bg-active-primary` | light #ededed · dark #333333 | The pressed tint: the fallback without relative colors. |
| `--color-bg-active-secondary` | light #e5e5e5 · dark #404040 | The pressed tint: the fallback without relative colors. |
| `--color-bg-active-tertiary` | light #e5e5e5 · dark #333333 | The pressed tint: the fallback without relative colors. |
| `--color-bg-active-accent` | light #bedbff · dark #1a3077 | The pressed tint: the fallback without relative colors. |
| `--color-bg-active-success` | light #a4f4cf · dark #00543e | The pressed tint: the fallback without relative colors. |
| `--color-bg-active-danger` | light #ffc9c9 · dark #600f10 | The pressed tint: the fallback without relative colors. |
| `--color-bg-active-warning` | light #fee685 · dark #7c430d | The pressed tint: the fallback without relative colors. |
| `--color-bg-active-info` | light #a2f4fd · dark #0c546b | The pressed tint: the fallback without relative colors. |
| `--color-bg-filled-primary` | light #171717 · dark #e5e5e5 |  |
| `--color-bg-filled-secondary` | light #525252 · dark #646464 |  |
| `--color-bg-filled-tertiary` | light #737373 · dark #737373 |  |
| `--color-bg-filled-accent` | light #155dfc · dark #155dfc |  |
| `--color-bg-filled-success` | light #007a55 · dark #007a55 |  |
| `--color-bg-filled-danger` | light #e7000b · dark #e7000b |  |
| `--color-bg-filled-warning` | light #ffd230 · dark #ffd230 |  |
| `--color-bg-filled-info` | light #007595 · dark #007595 |  |
| `--color-bg-filled-hover-primary` | light #262626 · dark #d4d4d4 | The hover tint: the fallback without relative colors. |
| `--color-bg-filled-hover-secondary` | light #404040 · dark #404040 | The hover tint: the fallback without relative colors. |
| `--color-bg-filled-hover-tertiary` | light #646464 · dark #646464 | The hover tint: the fallback without relative colors. |
| `--color-bg-filled-hover-accent` | light #1447e6 · dark #1447e6 | The hover tint: the fallback without relative colors. |
| `--color-bg-filled-hover-success` | light #006045 · dark #006045 | The hover tint: the fallback without relative colors. |
| `--color-bg-filled-hover-danger` | light #c10007 · dark #c10007 | The hover tint: the fallback without relative colors. |
| `--color-bg-filled-hover-warning` | light #ffb900 · dark #ffb900 | The hover tint: the fallback without relative colors. |
| `--color-bg-filled-hover-info` | light #005f78 · dark #005f78 | The hover tint: the fallback without relative colors. |
| `--color-bg-filled-active-primary` | light #333333 · dark #bebebe | The pressed tint: the fallback without relative colors. |
| `--color-bg-filled-active-secondary` | light #333333 · dark #333333 | The pressed tint: the fallback without relative colors. |
| `--color-bg-filled-active-tertiary` | light #525252 · dark #525252 | The pressed tint: the fallback without relative colors. |
| `--color-bg-filled-active-accent` | light #193cb8 · dark #193cb8 | The pressed tint: the fallback without relative colors. |
| `--color-bg-filled-active-success` | light #004f3b · dark #004f3b | The pressed tint: the fallback without relative colors. |
| `--color-bg-filled-active-danger` | light #9f0712 · dark #9f0712 | The pressed tint: the fallback without relative colors. |
| `--color-bg-filled-active-warning` | light #fe9a00 · dark #fe9a00 | The pressed tint: the fallback without relative colors. |
| `--color-bg-filled-active-info` | light #104e64 · dark #104e64 | The pressed tint: the fallback without relative colors. |
| `--color-border-primary` | light #e5e5e5 · dark #262626 |  |
| `--color-border-secondary` | light #e5e5e5 · dark #262626 |  |
| `--color-border-tertiary` | light #e5e5e5 · dark #262626 |  |
| `--color-border-form` | light #737373 · dark #7a7a7a |  |
| `--color-divider-segment` | light #d4d4d4 · dark #333333 |  |
| `--color-border-toggle` | light #737373 · dark #737373 |  |
| `--color-border-accent` | light #8ec5ff · dark #1447e6 |  |
| `--color-border-success` | light #5ee9b5 · dark #007a55 |  |
| `--color-border-danger` | light #ffa2a2 · dark #c10007 |  |
| `--color-border-warning` | light #ffd230 · dark #a65f00 |  |
| `--color-border-info` | light #53eafd · dark #007595 |  |
| `--color-divider-filled` | light #ffffff at 15% · dark #a1a1a1 at 35% |  |
| `--color-focus-primary` | light #155dfc · dark #51a2ff |  |
| `--color-focus-secondary` | light #155dfc · dark #51a2ff |  |
| `--color-focus-tertiary` | light #155dfc · dark #51a2ff |  |
| `--color-focus-accent` | light #155dfc · dark #51a2ff |  |
| `--color-focus-success` | light #009966 · dark #00d492 |  |
| `--color-focus-danger` | light #e7000b · dark #ff6467 |  |
| `--color-focus-warning` | light #a65f00 · dark #ffb900 |  |
| `--color-focus-info` | light #0092b8 · dark #00d3f2 |  |
| `--color-surface` | light #ffffff · dark #0a0a0a |  |
| `--color-surface-raised` | light #ffffff · dark #171717 |  |
| `--color-surface-overlay` | light #ffffff · dark #171717 |  |
| `--color-ink` | light #0a0a0a · dark #fafafa |  |
| `--color-ink-secondary` | light #525252 · dark #bebebe |  |
| `--color-ink-tertiary` | light #646464 · dark #a1a1a1 |  |
| `--color-ink-placeholder` | light #525252 · dark #bebebe |  |
| `--color-line` | light #e5e5e5 · dark #262626 |  |
| `--color-line-strong` | light #737373 · dark #737373 |  |
| `--color-selected` | light #155dfc · dark #155dfc |  |
| `--color-on-selected` | light #ffffff · dark #ffffff |  |
| `--color-chart-1` | light #155dfc · dark #2b7fff |  |
| `--color-chart-2` | light #f54900 · dark #f54900 |  |
| `--color-chart-3` | light #009689 · dark #00bba7 |  |
| `--color-chart-4` | light #bb4d00 · dark #fe9a00 |  |
| `--color-chart-5` | light #f6339a · dark #f6339a |  |
| `--color-chart-6` | light #00a63e · dark #00a63e |  |
| `--color-chart-7` | light #7f22fe · dark #8e51ff |  |
| `--color-chart-8` | light #e7000b · dark #fb2c36 |  |
| `--color-bg-raised` | light #ffffff · dark #171717 |  |

**Typography**

The font families and weights, and the font size, line height and letter spacing of Text and the titles at each size and screen width.

`typography`: The type scale of Text, Title, SectionTitle and PageTitle on a page, per size and screen width (base on screens 1024px and up, tablet 768 to 1023px, mobile below 768px); in a Card, a Modal or a Popup a Title and an unsized Text read a step smaller.

`typography.fontSizeUnit`: The font-size unit of each size: Text, Link, List, Label and the table cells of a size are the unit times 2px (16px at md).

| Token | Value | Description |
| --- | --- | --- |
| `--font-sans` | ui-sans-serif, system-ui, sans-serif, Apple Color Emoji, Segoe UI Emoji, Segoe UI Symbol, Noto Color Emoji |  |
| `--font-serif` | ui-serif, Georgia, Cambria, Times New Roman, Times, serif |  |
| `--font-heading` | ui-sans-serif, system-ui, sans-serif, Apple Color Emoji, Segoe UI Emoji, Segoe UI Symbol, Noto Color Emoji |  |
| `--font-mono` | ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace |  |
| `typography.fontWeight.thin` | 100 |  |
| `typography.fontWeight.extralight` | 200 |  |
| `typography.fontWeight.light` | 300 |  |
| `typography.fontWeight.normal` | 400 |  |
| `typography.fontWeight.medium` | 500 |  |
| `typography.fontWeight.semibold` | 600 |  |
| `typography.fontWeight.bold` | 700 |  |
| `typography.fontWeight.extrabold` | 800 |  |
| `typography.fontWeight.black` | 900 |  |
| `--fs-unit-xs` | 6 |  |
| `--fs-unit-sm` | 7 |  |
| `--fs-unit-md` | 8 |  |
| `--fs-unit-lg` | 9 |  |
| `--fs-unit-xl` | 10 |  |
| `--lh-base` | 1.4286 | The line height of UI text (20 / 14). |
| `--ls-base` | 0 | In em, a share of the font size: body text, links and Title. Its custom property holds it as a length in em, which calc(var(--ls-base) / 1em) gives as this number. |
| `--ls-display` | -0.022 | In em, a share of the font size: SectionTitle and PageTitle. Its custom property holds it as a length in em, which calc(var(--ls-display) / 1em) gives as this number. |
| `typography.text.xs.base` | 12/16px, weight 400 | On screens 1024px and up. |
| `typography.text.xs.tablet` | 12/16px, weight 400 | On screens 768 to 1023px. |
| `typography.text.xs.mobile` | 12/16px, weight 400 | On screens below 768px. |
| `typography.text.sm.base` | 14/20px, weight 400 | On screens 1024px and up. |
| `typography.text.sm.tablet` | 14/20px, weight 400 | On screens 768 to 1023px. |
| `typography.text.sm.mobile` | 14/20px, weight 400 | On screens below 768px. |
| `typography.text.md.base` | 16/24px, weight 400 | On screens 1024px and up. |
| `typography.text.md.tablet` | 16/24px, weight 400 | On screens 768 to 1023px. |
| `typography.text.md.mobile` | 16/24px, weight 400 | On screens below 768px. |
| `typography.text.lg.base` | 18/28px, weight 400 | On screens 1024px and up. |
| `typography.text.lg.tablet` | 18/28px, weight 400 | On screens 768 to 1023px. |
| `typography.text.lg.mobile` | 18/28px, weight 400 | On screens below 768px. |
| `typography.text.xl.base` | 20/28px, weight 400 | On screens 1024px and up. |
| `typography.text.xl.tablet` | 20/28px, weight 400 | On screens 768 to 1023px. |
| `typography.text.xl.mobile` | 20/28px, weight 400 | On screens below 768px. |
| `typography.title.xs.base` | 14/20px, weight 600 | On screens 1024px and up. |
| `typography.title.xs.tablet` | 14/20px, weight 600 | On screens 768 to 1023px. |
| `typography.title.xs.mobile` | 14/20px, weight 600 | On screens below 768px. |
| `typography.title.sm.base` | 16/24px, weight 600 | On screens 1024px and up. |
| `typography.title.sm.tablet` | 16/24px, weight 600 | On screens 768 to 1023px. |
| `typography.title.sm.mobile` | 15/20px, weight 600 | On screens below 768px. |
| `typography.title.md.base` | 18/28px, weight 600 | On screens 1024px and up. |
| `typography.title.md.tablet` | 18/28px, weight 600 | On screens 768 to 1023px. |
| `typography.title.md.mobile` | 16/24px, weight 600 | On screens below 768px. |
| `typography.title.lg.base` | 20/28px, weight 600 | On screens 1024px and up. |
| `typography.title.lg.tablet` | 20/28px, weight 600 | On screens 768 to 1023px. |
| `typography.title.lg.mobile` | 18/24px, weight 600 | On screens below 768px. |
| `typography.title.xl.base` | 24/32px, weight 600 | On screens 1024px and up. |
| `typography.title.xl.tablet` | 22/28px, weight 600 | On screens 768 to 1023px. |
| `typography.title.xl.mobile` | 20/28px, weight 600 | On screens below 768px. |
| `typography.section-title.xs.base` | 16/24px, weight 600, letter spacing -0.022em | On screens 1024px and up. |
| `typography.section-title.xs.tablet` | 16/24px, weight 600, letter spacing -0.022em | On screens 768 to 1023px. |
| `typography.section-title.xs.mobile` | 15/20px, weight 600, letter spacing -0.022em | On screens below 768px. |
| `typography.section-title.sm.base` | 18/28px, weight 600, letter spacing -0.022em | On screens 1024px and up. |
| `typography.section-title.sm.tablet` | 18/28px, weight 600, letter spacing -0.022em | On screens 768 to 1023px. |
| `typography.section-title.sm.mobile` | 16/24px, weight 600, letter spacing -0.022em | On screens below 768px. |
| `typography.section-title.md.base` | 20/28px, weight 600, letter spacing -0.022em | On screens 1024px and up. |
| `typography.section-title.md.tablet` | 20/28px, weight 600, letter spacing -0.022em | On screens 768 to 1023px. |
| `typography.section-title.md.mobile` | 18/24px, weight 600, letter spacing -0.022em | On screens below 768px. |
| `typography.section-title.lg.base` | 30/36px, weight 600, letter spacing -0.022em | On screens 1024px and up. |
| `typography.section-title.lg.tablet` | 28/32px, weight 600, letter spacing -0.022em | On screens 768 to 1023px. |
| `typography.section-title.lg.mobile` | 24/28px, weight 600, letter spacing -0.022em | On screens below 768px. |
| `typography.section-title.xl.base` | 36/40px, weight 600, letter spacing -0.022em | On screens 1024px and up. |
| `typography.section-title.xl.tablet` | 32/36px, weight 600, letter spacing -0.022em | On screens 768 to 1023px. |
| `typography.section-title.xl.mobile` | 28/32px, weight 600, letter spacing -0.022em | On screens below 768px. |
| `typography.page-title.xs.base` | 20/28px, weight 600, letter spacing -0.025em | On screens 1024px and up. |
| `typography.page-title.xs.tablet` | 20/28px, weight 600, letter spacing -0.025em | On screens 768 to 1023px. |
| `typography.page-title.xs.mobile` | 18/24px, weight 600, letter spacing -0.025em | On screens below 768px. |
| `typography.page-title.sm.base` | 24/32px, weight 600, letter spacing -0.025em | On screens 1024px and up. |
| `typography.page-title.sm.tablet` | 22/28px, weight 600, letter spacing -0.025em | On screens 768 to 1023px. |
| `typography.page-title.sm.mobile` | 20/28px, weight 600, letter spacing -0.025em | On screens below 768px. |
| `typography.page-title.md.base` | 30/36px, weight 600, letter spacing -0.025em | On screens 1024px and up. |
| `typography.page-title.md.tablet` | 28/32px, weight 600, letter spacing -0.025em | On screens 768 to 1023px. |
| `typography.page-title.md.mobile` | 24/28px, weight 600, letter spacing -0.025em | On screens below 768px. |
| `typography.page-title.lg.base` | 48/52px, weight 600, letter spacing -0.025em | On screens 1024px and up. |
| `typography.page-title.lg.tablet` | 40/44px, weight 600, letter spacing -0.025em | On screens 768 to 1023px. |
| `typography.page-title.lg.mobile` | 32/36px, weight 600, letter spacing -0.025em | On screens below 768px. |
| `typography.page-title.xl.base` | 60/64px, weight 600, letter spacing -0.025em | On screens 1024px and up. |
| `typography.page-title.xl.tablet` | 48/52px, weight 600, letter spacing -0.025em | On screens 768 to 1023px. |
| `typography.page-title.xl.mobile` | 36/40px, weight 600, letter spacing -0.025em | On screens below 768px. |

**Spacing**

The steps of the spacing base: most paddings and gaps of the components are one of them.

`spacing`: The spacing base (4px) and steps of it named by the multiplier, as the spacing utilities are (4 is 16px). Most paddings and gaps are the base times a step or a half step; the side padding of a control follows its height and can fall between the steps, and a few sizes, such as the box of a Checkbox, are off them.

| Token | Value | Description |
| --- | --- | --- |
| `spacing.1` | 4px |  |
| `spacing.2` | 8px |  |
| `spacing.3` | 12px |  |
| `spacing.4` | 16px |  |
| `spacing.5` | 20px |  |
| `spacing.6` | 24px |  |
| `spacing.8` | 32px |  |
| `spacing.10` | 40px |  |
| `spacing.12` | 48px |  |
| `spacing.16` | 64px |  |
| `spacing.20` | 80px |  |
| `spacing.24` | 96px |  |
| `--spacing` | 4px (0.25rem) |  |

**Radius**

The corner radius of a surface (a Card, a Modal, a Popup) and of a control (a Button, a field) at each size, and the scales that multiply it.

`radius.surface`: The corner of a surface (Card, Modal, Popup, Accordion) at the rounded shape. An Alert has its own, tighter one.

`radius.control`: The corner of a control (Button, IconButton, the fields) at the rounded shape: a quarter of its height.

| Token | Value | Description |
| --- | --- | --- |
| `radius.surface.xs` | 8px |  |
| `radius.surface.sm` | 10px |  |
| `radius.surface.md` | 12px |  |
| `radius.surface.lg` | 14px |  |
| `radius.surface.xl` | 16px |  |
| `radius.control.xs` | 6px |  |
| `radius.control.sm` | 8px |  |
| `radius.control.md` | 9px |  |
| `radius.control.lg` | 10px |  |
| `radius.control.xl` | 12px |  |
| `--br-base` | 4px (0.25rem) | The unit a radius multiplies. |
| `--br-scale` | 1 | Multiplies every corner radius; pill and sharp keep their shape. A control's squircle already reaches half its height at 1, so above about 0.84 the scale changes no control: above 1 it rounds the surfaces only (2 makes them twice as round), below 1 it sharpens everything (0 is square). |
| `--squircle-scale` | 2.4 | A squircle corner's radius as a multiple of the rounded one, where corner-shape is supported. |

**Control height**

The height of a Button, an IconButton, a field and an Avatar at each size.

`controlHeight`: The height of a Button, IconButton, field, NavLink, MenuItem and Avatar at each size.

| Token | Value | Description |
| --- | --- | --- |
| `controlHeight.xs` | 24px |  |
| `controlHeight.sm` | 32px |  |
| `controlHeight.md` | 36px |  |
| `controlHeight.lg` | 40px |  |
| `controlHeight.xl` | 48px |  |

**Shadow**

The shadows of the components at each size, and the three levels of elevation: a raised Card, a Popup or Menu dropdown, and a Modal.

| Token | Value | Description |
| --- | --- | --- |
| `--shadow-color` | light #000000 · dark #000000 | The color of every shadow layer. Its custom property holds the color's RGB channels, which a shadow reads as rgb(var(--shadow-color) / var(--shadow-alpha)). |
| `--shadow-alpha` | light 0.1 · dark 0.4 | The alpha of a shadow's main layer. |
| `--shadow-alpha-soft` | light 0.06 · dark 0.25 | The alpha of a shadow's soft second layer. |
| `--shadow-ui-xs` | light 0px 1px 2px 0px #000000 at 10% · dark 0px 1px 2px 0px #000000 at 40% | A control at `xs` with `shadow` (`Button`, `Badge`, `Input`) |
| `--shadow-ui-sm` | light 0px 1px 3px 0px #000000 at 10% · dark 0px 1px 3px 0px #000000 at 40% | A control at `sm` with `shadow` |
| `--shadow-ui-md` | light 0px 2px 4px -1px #000000 at 10%, 0px 1px 2px 0px #000000 at 6% · dark 0px 2px 4px -1px #000000 at 40%, 0px 1px 2px 0px #000000 at 25% | A control at `md` with `shadow` |
| `--shadow-ui-lg` | light 0px 3px 6px -1px #000000 at 10%, 0px 1px 2px -1px #000000 at 6% · dark 0px 3px 6px -1px #000000 at 40%, 0px 1px 2px -1px #000000 at 25% | A control at `lg` with `shadow` |
| `--shadow-ui-xl` | light 0px 4px 8px -2px #000000 at 10%, 0px 2px 3px -1px #000000 at 6% · dark 0px 4px 8px -2px #000000 at 40%, 0px 2px 3px -1px #000000 at 25% | A control at `xl` with `shadow` |
| `--shadow-layout-xs` | light 0px 2px 4px -1px #000000 at 10%, 0px 1px 2px 0px #000000 at 6% · dark 0px 2px 4px -1px #000000 at 40%, 0px 1px 2px 0px #000000 at 25% | A surface at `xs` with `shadow` (`Card`, `Modal`, `Popup`) |
| `--shadow-layout-sm` | light 0px 4px 8px -2px #000000 at 10%, 0px 1px 3px -1px #000000 at 6% · dark 0px 4px 8px -2px #000000 at 40%, 0px 1px 3px -1px #000000 at 25% | A surface at `sm` with `shadow` |
| `--shadow-layout-md` | light 0px 6px 12px -3px #000000 at 10%, 0px 2px 4px -1px #000000 at 6% · dark 0px 6px 12px -3px #000000 at 40%, 0px 2px 4px -1px #000000 at 25% | A surface at `md` with `shadow` |
| `--shadow-layout-lg` | light 0px 10px 20px -5px #000000 at 10%, 0px 2px 6px -2px #000000 at 6% · dark 0px 10px 20px -5px #000000 at 40%, 0px 2px 6px -2px #000000 at 25% | A surface at `lg` with `shadow` |
| `--shadow-layout-xl` | light 0px 16px 32px -6px #000000 at 10%, 0px 3px 8px -2px #000000 at 6% · dark 0px 16px 32px -6px #000000 at 40%, 0px 3px 8px -2px #000000 at 25% | A surface at `xl` with `shadow` |
| `--shadow-popup` | light 0px 12px 24px -6px #000000 at 10%, 0px 4px 8px -2px #000000 at 6% · dark 0px 12px 24px -6px #000000 at 40%, 0px 4px 8px -2px #000000 at 25% | A `Popup`, the Menu dropdown, a `Tooltip` and the open `Select` list; `--shadow-overlay` names it |
| `--shadow-modal` | light 0px 24px 48px -12px #000000 at 10%, 0px 8px 16px -4px #000000 at 6% · dark 0px 24px 48px -12px #000000 at 40%, 0px 8px 16px -4px #000000 at 25% | A `Modal`; `--shadow-dialog` names it |
| `--shadow-raised` | light 0px 6px 12px -3px #000000 at 10%, 0px 2px 4px -1px #000000 at 6% · dark 0px 6px 12px -3px #000000 at 40%, 0px 2px 4px -1px #000000 at 25% | A `<Card shadow>` at `md`; for your own raised elements |
| `--shadow-overlay` | light 0px 12px 24px -6px #000000 at 10%, 0px 4px 8px -2px #000000 at 6% · dark 0px 12px 24px -6px #000000 at 40%, 0px 4px 8px -2px #000000 at 25% | A `Popup`, the Menu dropdown, a `Tooltip` and the open `Select` list; for your own floating elements |
| `--shadow-dialog` | light 0px 24px 48px -12px #000000 at 10%, 0px 8px 16px -4px #000000 at 6% · dark 0px 24px 48px -12px #000000 at 40%, 0px 8px 16px -4px #000000 at 25% | A `Modal`; for your own dialogs |

**Motion**

How long the components take to change, and the curves they change along.

| Token | Value | Description |
| --- | --- | --- |
| `--transition-duration` | 200ms | Every transition of the components: overlays opening and closing, the Accordion, the `SegmentedControl` slide |
| `--transition-duration-fast` | 100ms | A hover, a toggle or a tooltip, for your own animation |
| `--transition-duration-slow` | 300ms | A panel or a sheet that crosses the screen, for your own animation |
| `--transition-timing` | cubic-bezier(0.215, 0.61, 0.355, 1) | The ease-out curve every transition of the components runs on |
| `--transition-timing-enter` | cubic-bezier(0.215, 0.61, 0.355, 1) | Something coming in, for your own animation: the same curve as `--transition-timing` |
| `--transition-timing-exit` | cubic-bezier(0.4, 0, 1, 1) | Something leaving, for your own animation: an ease-in |

**Z-index**

The stacking order of overlays, modals and popups.

`zIndex`: The base of each overlay layer; script stacks open overlays from it.

| Token | Value | Description |
| --- | --- | --- |
| `--z-overlay` | 200 | An `Overlay` scrim |
| `--z-modal` | 200 | A `Modal` |
| `--z-popup` | 300 | A `Popup`, the Menu dropdown and a `Tooltip` |

**Breakpoints**

The screen widths the responsive props act below.

| Token | Value | Description |
| --- | --- | --- |
| `--breakpoint-mobile` | 768px (48rem) | Below 768px: `mobileStack`, `mobileHide`, `mobileShow`, `mobileWFull` |
| `--breakpoint-tablet` | 1024px (64rem) | Below 1024px: `tabletStack`, `tabletHide`, `tabletShow`, `tabletWFull` |
| `--breakpoint-desktop` | 1280px (80rem) | Below 1280px: `laptopStack`, `laptopHide`, `laptopShow`, `laptopWFull` |

**Other**

The opacity of a disabled control, the border width, the focus ring, the scrim of an overlay and the widths of a Modal.

`moreContrast`: The colors that change when the system asks for more contrast (prefers-contrast: more), in each scheme: secondary and tertiary text a step stronger, the edges of surfaces, fields and toggles at 3:1 on the page. Every color not listed keeps its scheme value.

`containerWidth`: The max-width of a Container at each size.

`surfacePadding`: The padding of a Card and a Modal on every side, per size and screen width (base on screens 1024px and up, tablet 768 to 1023px, mobile below 768px).

`focusRing`: The keyboard focus ring of a control, drawn outside it in the focus color.

`overlay.background`: The scrim behind a Modal or an Overlay, in each scheme.

`overlay.modalWidth`: The width of a Modal at each size (at most the screen less 2rem).

| Token | Value | Description |
| --- | --- | --- |
| `moreContrast.light.color.text-secondary` | #404040 |  |
| `moreContrast.light.color.text-tertiary` | #525252 |  |
| `moreContrast.light.color.border-primary` | #737373 |  |
| `moreContrast.light.color.border-secondary` | #737373 |  |
| `moreContrast.light.color.border-tertiary` | #737373 |  |
| `moreContrast.light.color.border-form` | #525252 |  |
| `moreContrast.light.color.divider-segment` | #525252 |  |
| `moreContrast.light.color.border-toggle` | #525252 |  |
| `moreContrast.light.color.bg-toggle` | #525252 |  |
| `moreContrast.light.color.ink-secondary` | #404040 |  |
| `moreContrast.light.color.ink-tertiary` | #525252 |  |
| `moreContrast.light.color.ink-placeholder` | #404040 |  |
| `moreContrast.light.color.line` | #737373 |  |
| `moreContrast.light.color.line-strong` | #525252 |  |
| `moreContrast.dark.color.text-secondary` | #d4d4d4 |  |
| `moreContrast.dark.color.text-tertiary` | #bebebe |  |
| `moreContrast.dark.color.border-primary` | #737373 |  |
| `moreContrast.dark.color.border-secondary` | #737373 |  |
| `moreContrast.dark.color.border-tertiary` | #737373 |  |
| `moreContrast.dark.color.border-form` | #a1a1a1 |  |
| `moreContrast.dark.color.divider-segment` | #737373 |  |
| `moreContrast.dark.color.border-toggle` | #a1a1a1 |  |
| `moreContrast.dark.color.bg-toggle` | #737373 |  |
| `moreContrast.dark.color.ink-secondary` | #d4d4d4 |  |
| `moreContrast.dark.color.ink-tertiary` | #bebebe |  |
| `moreContrast.dark.color.ink-placeholder` | #d4d4d4 |  |
| `moreContrast.dark.color.line` | #737373 |  |
| `moreContrast.dark.color.line-strong` | #a1a1a1 |  |
| `--container-3xl` | 768px (48rem) |  |
| `--container-4xl` | 896px (56rem) |  |
| `--container-5xl` | 1024px (64rem) |  |
| `--container-6xl` | 1152px (72rem) |  |
| `--container-7xl` | 1280px (80rem) |  |
| `surfacePadding.xs.base` | 12px |  |
| `surfacePadding.xs.tablet` | 12px |  |
| `surfacePadding.xs.mobile` | 8px |  |
| `surfacePadding.sm.base` | 16px |  |
| `surfacePadding.sm.tablet` | 16px |  |
| `surfacePadding.sm.mobile` | 12px |  |
| `surfacePadding.md.base` | 24px |  |
| `surfacePadding.md.tablet` | 20px |  |
| `surfacePadding.md.mobile` | 16px |  |
| `surfacePadding.lg.base` | 32px |  |
| `surfacePadding.lg.tablet` | 24px |  |
| `surfacePadding.lg.mobile` | 20px |  |
| `surfacePadding.xl.base` | 40px |  |
| `surfacePadding.xl.tablet` | 32px |  |
| `surfacePadding.xl.mobile` | 24px |  |
| `--disabled-opacity` | 0.5 | A disabled control is dimmed once, to this opacity. |
| `borderWidth.default` | 1px | The border of a Card, a field and an outline control. |
| `focusRing.width` | 2px |  |
| `focusRing.offset` | 2px |  |
| `--overlay-bg` | #000000 at 50% · #000000 at 70% |  |
| `--overlay-blur` | 4px | The backdrop blur of an Overlay with blur. |
| `--modal-width-xs` | 320px (20rem) |  |
| `--modal-width-sm` | 384px (24rem) |  |
| `--modal-width-md` | 448px (28rem) |  |
| `--modal-width-lg` | 512px (32rem) |  |
| `--modal-width-xl` | 576px (36rem) |  |
| `--modal-width` | 448px (28rem) |  |
