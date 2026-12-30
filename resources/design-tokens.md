Every foundation in VaneUI rests on CSS variables, called design tokens, that the components read. This page is the code reference: what each token sets and how to change it. For how to use a foundation on a screen, start with its own page: [Color](/docs/foundations/color), [Typography](/docs/foundations/typography), [Spacing and Layout](/docs/foundations/spacing-and-layout), [Shape](/docs/foundations/shape), [Elevation](/docs/foundations/elevation) and [Motion](/docs/foundations/motion). How the variables are built is on [CSS variables](/docs/customization/css-variables).

To search every token and copy its name, see [All Tokens](/docs/foundations/all-tokens). The same data is in `@vaneui/ui/tokens.json`.

## Color

Each color role is a token, so a component reads correctly in light and dark mode.

### Appearance props in component code

One appearance applies per component, set with a boolean prop, and one variant sets how it is painted.

```tsx
<Button danger filled>Delete project</Button>
<Badge success dot>Paid</Badge>
<Button secondary>Cancel</Button>
```

Use the props, not hex values: a color written as `className="bg-red-500"` skips dark mode, hover, focus and contrast.

### Tokens behind each color role

Every appearance reads ten tokens: text, tint, hover and pressed steps, the filled background with its steps, text on the fill, border and focus ring. The chips show light first and dark second.

Each cell is the token its column names for the row's appearance: text `--color-text-<appearance>`, tint `--color-bg-<appearance>`, hover `--color-bg-hover-<appearance>`, pressed `--color-bg-active-<appearance>`, filled `--color-bg-filled-<appearance>`, filled hover `--color-bg-filled-hover-<appearance>`, filled pressed `--color-bg-filled-active-<appearance>`, text on filled `--color-text-filled-<appearance>`, border `--color-border-<appearance>`, focus `--color-focus-<appearance>`.

**Light**

| Appearance | Text | Tint | Hover | Pressed | Filled | Filled hover | Filled pressed | Text on filled | Border | Focus |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| primary | #0a0a0a | #ffffff | #f5f5f5 | #ededed | #171717 | #262626 | #333333 | #fafafa | #e5e5e5 | #155dfc |
| secondary | #525252 | #fafafa | #ededed | #e5e5e5 | #525252 | #404040 | #333333 | #fafafa | #e5e5e5 | #155dfc |
| tertiary | #646464 | #f5f5f5 | #ededed | #e5e5e5 | #737373 | #646464 | #525252 | #fafafa | #e5e5e5 | #155dfc |
| accent | #1143e2 | #eff6ff | #dbeafe | #bedbff | #155dfc | #1447e6 | #193cb8 | #ffffff | #8ec5ff | #155dfc |
| success | #006c48 | #ecfdf5 | #d0fae5 | #a4f4cf | #007a55 | #006045 | #004f3b | #d0fae5 | #5ee9b5 | #009966 |
| danger | #b10000 | #ffecec | #ffe2e2 | #ffc9c9 | #e7000b | #c10007 | #9f0712 | #ffffff | #ffa2a2 | #e7000b |
| warning | #844600 | #fffbeb | #fef3c6 | #fee685 | #ffd230 | #ffb900 | #fe9a00 | #461901 | #ffd230 | #a65f00 |
| info | #006888 | #ecfeff | #cefafe | #a2f4fd | #007595 | #005f78 | #104e64 | #cefafe | #53eafd | #0092b8 |

**Dark**

| Appearance | Text | Tint | Hover | Pressed | Filled | Filled hover | Filled pressed | Text on filled | Border | Focus |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| primary | #fafafa | #0a0a0a | #262626 | #333333 | #e5e5e5 | #d4d4d4 | #bebebe | #171717 | #262626 | #51a2ff |
| secondary | #bebebe | #171717 | #2c2c2c | #404040 | #646464 | #404040 | #333333 | #fafafa | #262626 | #51a2ff |
| tertiary | #a1a1a1 | #262626 | #2c2c2c | #333333 | #737373 | #646464 | #525252 | #fafafa | #262626 | #51a2ff |
| accent | #51a2ff | #162456 | #192c6b | #1a3077 | #155dfc | #1447e6 | #193cb8 | #ffffff | #1447e6 | #51a2ff |
| success | #00d492 | #002c22 | #004f3b | #00543e | #007a55 | #006045 | #004f3b | #d0fae5 | #007a55 | #00d492 |
| danger | #ff6467 | #460809 | #580c0e | #600f10 | #e7000b | #c10007 | #9f0712 | #ffffff | #c10007 | #ff6467 |
| warning | #ffb900 | #432004 | #733e0a | #7c430d | #ffd230 | #ffb900 | #fe9a00 | #461901 | #a65f00 | #ffb900 |
| info | #00d3f2 | #053345 | #104e64 | #0c546b | #007595 | #005f78 | #104e64 | #cefafe | #007595 | #00d3f2 |

Pick an appearance to see its tokens with hex values, what paints them and their contrast. The copy button puts the `var()` on the clipboard.

**primary**: everyday ink and main actions

| Token | Light | Dark | Used by |
| --- | --- | --- | --- |
| `--color-text-primary` | #0a0a0a (19.79:1 on page, 19.79:1 on tint) | #fafafa (18.96:1 on page, 18.96:1 on tint) | Text and icons of an outline or ghost component |
| `--color-bg-primary` | #ffffff | #0a0a0a | The background of an outline surface, such as a `Card` |
| `--color-bg-hover-primary` | #f5f5f5 | #262626 | The hue of the step under the pointer on an outline or ghost component |
| `--color-bg-active-primary` | #ededed | #333333 | The hue of the pressed step on an outline or ghost component |
| `--color-bg-filled-primary` | #171717 | #e5e5e5 | The background of a filled component |
| `--color-bg-filled-hover-primary` | #262626 | #d4d4d4 | The hue of the step under the pointer on a filled component |
| `--color-bg-filled-active-primary` | #333333 | #bebebe | The hue of the pressed step on a filled component |
| `--color-text-filled-primary` | #fafafa (17.17:1 on fill) | #171717 (14.23:1 on fill) | Text and icons on the filled background |
| `--color-border-primary` | #e5e5e5 | #262626 | The edge of an outline surface or control |
| `--color-focus-primary` | #155dfc | #51a2ff | The focus ring around a control |

**secondary**: help text and quiet actions

| Token | Light | Dark | Used by |
| --- | --- | --- | --- |
| `--color-text-secondary` | #525252 (7.81:1 on page, 7.48:1 on tint) | #bebebe (10.65:1 on page, 9.64:1 on tint) | Text and icons of an outline or ghost component |
| `--color-bg-secondary` | #fafafa | #171717 | The background of an outline surface, such as a `Card` |
| `--color-bg-hover-secondary` | #ededed | #2c2c2c | The hue of the step under the pointer on an outline or ghost component |
| `--color-bg-active-secondary` | #e5e5e5 | #404040 | The hue of the pressed step on an outline or ghost component |
| `--color-bg-filled-secondary` | #525252 | #646464 | The background of a filled component |
| `--color-bg-filled-hover-secondary` | #404040 | #404040 | The hue of the step under the pointer on a filled component |
| `--color-bg-filled-active-secondary` | #333333 | #333333 | The hue of the pressed step on a filled component |
| `--color-text-filled-secondary` | #fafafa (7.48:1 on fill) | #fafafa (5.66:1 on fill) | Text and icons on the filled background |
| `--color-border-secondary` | #e5e5e5 | #262626 | The edge of an outline surface or control |
| `--color-focus-secondary` | #155dfc | #51a2ff | The focus ring around a control |

**tertiary**: quieter gray surfaces

| Token | Light | Dark | Used by |
| --- | --- | --- | --- |
| `--color-text-tertiary` | #646464 (5.91:1 on page, 5.42:1 on tint) | #a1a1a1 (7.66:1 on page, 5.85:1 on tint) | Text and icons of an outline or ghost component |
| `--color-bg-tertiary` | #f5f5f5 | #262626 | The background of an outline surface, such as a `Card` |
| `--color-bg-hover-tertiary` | #ededed | #2c2c2c | The hue of the step under the pointer on an outline or ghost component |
| `--color-bg-active-tertiary` | #e5e5e5 | #333333 | The hue of the pressed step on an outline or ghost component |
| `--color-bg-filled-tertiary` | #737373 | #737373 | The background of a filled component |
| `--color-bg-filled-hover-tertiary` | #646464 | #646464 | The hue of the step under the pointer on a filled component |
| `--color-bg-filled-active-tertiary` | #525252 | #525252 | The hue of the pressed step on a filled component |
| `--color-text-filled-tertiary` | #fafafa (4.54:1 on fill) | #fafafa (4.54:1 on fill) | Text and icons on the filled background |
| `--color-border-tertiary` | #e5e5e5 | #262626 | The edge of an outline surface or control |
| `--color-focus-tertiary` | #155dfc | #51a2ff | The focus ring around a control |

**accent**: checked, on, current

| Token | Light | Dark | Used by |
| --- | --- | --- | --- |
| `--color-text-accent` | #1143e2 (7.17:1 on page, 6.59:1 on tint) | #51a2ff (7.5:1 on page, 5.6:1 on tint) | Text and icons of an outline or ghost component |
| `--color-bg-accent` | #eff6ff | #162456 | The background of an outline surface, such as a `Card` |
| `--color-bg-hover-accent` | #dbeafe | #192c6b | The hue of the step under the pointer on an outline or ghost component |
| `--color-bg-active-accent` | #bedbff | #1a3077 | The hue of the pressed step on an outline or ghost component |
| `--color-bg-filled-accent` | #155dfc | #155dfc | The background of a filled component |
| `--color-bg-filled-hover-accent` | #1447e6 | #1447e6 | The hue of the step under the pointer on a filled component |
| `--color-bg-filled-active-accent` | #193cb8 | #193cb8 | The hue of the pressed step on a filled component |
| `--color-text-filled-accent` | #ffffff (5.24:1 on fill) | #ffffff (5.24:1 on fill) | Text and icons on the filled background |
| `--color-border-accent` | #8ec5ff | #1447e6 | The edge of an outline surface or control |
| `--color-focus-accent` | #155dfc | #51a2ff | The focus ring around a control |

**success**: done, paid, healthy

| Token | Light | Dark | Used by |
| --- | --- | --- | --- |
| `--color-text-success` | #006c48 (6.48:1 on page, 6.15:1 on tint) | #00d492 (10.21:1 on page, 7.83:1 on tint) | Text and icons of an outline or ghost component |
| `--color-bg-success` | #ecfdf5 | #002c22 | The background of an outline surface, such as a `Card` |
| `--color-bg-hover-success` | #d0fae5 | #004f3b | The hue of the step under the pointer on an outline or ghost component |
| `--color-bg-active-success` | #a4f4cf | #00543e | The hue of the pressed step on an outline or ghost component |
| `--color-bg-filled-success` | #007a55 | #007a55 | The background of a filled component |
| `--color-bg-filled-hover-success` | #006045 | #006045 | The hue of the step under the pointer on a filled component |
| `--color-bg-filled-active-success` | #004f3b | #004f3b | The hue of the pressed step on a filled component |
| `--color-text-filled-success` | #d0fae5 (4.72:1 on fill) | #d0fae5 (4.72:1 on fill) | Text and icons on the filled background |
| `--color-border-success` | #5ee9b5 | #007a55 | The edge of an outline surface or control |
| `--color-focus-success` | #009966 | #00d492 | The focus ring around a control |

**danger**: errors, overdue, delete

| Token | Light | Dark | Used by |
| --- | --- | --- | --- |
| `--color-text-danger` | #b10000 (7.31:1 on page, 6.43:1 on tint) | #ff6467 (6.85:1 on page, 5.59:1 on tint) | Text and icons of an outline or ghost component |
| `--color-bg-danger` | #ffecec | #460809 | The background of an outline surface, such as a `Card` |
| `--color-bg-hover-danger` | #ffe2e2 | #580c0e | The hue of the step under the pointer on an outline or ghost component |
| `--color-bg-active-danger` | #ffc9c9 | #600f10 | The hue of the pressed step on an outline or ghost component |
| `--color-bg-filled-danger` | #e7000b | #e7000b | The background of a filled component |
| `--color-bg-filled-hover-danger` | #c10007 | #c10007 | The hue of the step under the pointer on a filled component |
| `--color-bg-filled-active-danger` | #9f0712 | #9f0712 | The hue of the pressed step on a filled component |
| `--color-text-filled-danger` | #ffffff (4.76:1 on fill) | #ffffff (4.76:1 on fill) | Text and icons on the filled background |
| `--color-border-danger` | #ffa2a2 | #c10007 | The edge of an outline surface or control |
| `--color-focus-danger` | #e7000b | #ff6467 | The focus ring around a control |

**warning**: needs attention soon

| Token | Light | Dark | Used by |
| --- | --- | --- | --- |
| `--color-text-warning` | #844600 (7.34:1 on page, 7.08:1 on tint) | #ffb900 (11.49:1 on page, 8.42:1 on tint) | Text and icons of an outline or ghost component |
| `--color-bg-warning` | #fffbeb | #432004 | The background of an outline surface, such as a `Card` |
| `--color-bg-hover-warning` | #fef3c6 | #733e0a | The hue of the step under the pointer on an outline or ghost component |
| `--color-bg-active-warning` | #fee685 | #7c430d | The hue of the pressed step on an outline or ghost component |
| `--color-bg-filled-warning` | #ffd230 | #ffd230 | The background of a filled component |
| `--color-bg-filled-hover-warning` | #ffb900 | #ffb900 | The hue of the step under the pointer on a filled component |
| `--color-bg-filled-active-warning` | #fe9a00 | #fe9a00 | The hue of the pressed step on a filled component |
| `--color-text-filled-warning` | #461901 (10.36:1 on fill) | #461901 (10.36:1 on fill) | Text and icons on the filled background |
| `--color-border-warning` | #ffd230 | #a65f00 | The edge of an outline surface or control |
| `--color-focus-warning` | #a65f00 | #ffb900 | The focus ring around a control |

**info**: tips and work in progress

| Token | Light | Dark | Used by |
| --- | --- | --- | --- |
| `--color-text-info` | #006888 (6.29:1 on page, 6.05:1 on tint) | #00d3f2 (10.93:1 on page, 7.4:1 on tint) | Text and icons of an outline or ghost component |
| `--color-bg-info` | #ecfeff | #053345 | The background of an outline surface, such as a `Card` |
| `--color-bg-hover-info` | #cefafe | #104e64 | The hue of the step under the pointer on an outline or ghost component |
| `--color-bg-active-info` | #a2f4fd | #0c546b | The hue of the pressed step on an outline or ghost component |
| `--color-bg-filled-info` | #007595 | #007595 | The background of a filled component |
| `--color-bg-filled-hover-info` | #005f78 | #005f78 | The hue of the step under the pointer on a filled component |
| `--color-bg-filled-active-info` | #104e64 | #104e64 | The hue of the pressed step on a filled component |
| `--color-text-filled-info` | #cefafe (4.7:1 on fill) | #cefafe (4.7:1 on fill) | Text and icons on the filled background |
| `--color-border-info` | #53eafd | #007595 | The edge of an outline surface or control |
| `--color-focus-info` | #0092b8 | #00d3f2 | The focus ring around a control |

Most pressable parts step from their own resting color and take only the hue from the hover and pressed tokens ([where those tokens are painted](/docs/customization/css-variables#where-the-hover-and-pressed-tokens-are-painted)). The outline `primary` fields, `Checkbox`, `Radio` and `Switch` paint `--color-bg-form`, so set it along with `--color-bg-primary` to recolor them.

### Link, field and toggle tokens

Links, fields, toggles, dividers and the raised surface of dark mode have tokens of their own.

| Token | Light | Dark | Used by |
| --- | --- | --- | --- |
| `--color-text-link` | #155dfc (5.24:1 on page) | #51a2ff (7.5:1 on page) | The text of a `Link`, apart from the accent |
| `--color-text-filled-link` | #dbeafe | #eff6ff | Link text on a filled surface, for your own elements: a `Link` on a fill takes the fill's text color |
| `--color-bg-raised` | #ffffff | #171717 | A primary `Card`, `Modal`, `Popup`, the open `Select` list and an outline `Button` in dark mode. Light mode leaves it unset, so they take the page color |
| `--color-bg-form` | #ffffff | #0a0a0a | An outline `primary` `Input`, `Textarea` and `Select`, the box of a `Checkbox` or `Radio` and the track of an outline or ghost `Switch` |
| `--color-border-form` | #737373 | #7a7a7a | The 3:1 line of an outline `Input`, `Textarea` or `Select` in a neutral appearance |
| `--color-border-toggle` | #737373 | #737373 | The 3:1 edge of an unchecked `Checkbox`, `Radio` or `Switch`, and the knob of an outline `Switch` |
| `--color-bg-toggle` | #737373 | #646464 | The track of a filled `Switch` (the default) while it is off |
| `--color-bg-toggle-knob` | #ffffff | #d4d4d4 | The knob of a filled `Switch` |
| `--color-divider-segment` | #d4d4d4 | #333333 | The divider between the segments of a `SegmentedControl` |
| `--color-divider-filled` | #ffffff at 15% | #a1a1a1 at 35% | Dividers and table row rules on a filled surface |

`Link` takes `--color-text-link`, separate from the accent. Keep its underline in running text.

### Role tokens for your own elements

Your own elements can read the colors the components paint by what they are, such as a surface, ink or a line.

| Token | Light | Dark | Used by |
| --- | --- | --- | --- |
| `--color-surface` | #ffffff | #0a0a0a | The page, a primary `Section` |
| `--color-surface-raised` | #ffffff | #171717 | A primary `Card`, one step lighter than the page in dark mode |
| `--color-surface-overlay` | #ffffff | #171717 | A `Popup`, Menu dropdown or `Modal`, one step lighter than the page in dark mode |
| `--color-ink` | #0a0a0a (19.79:1 on surface) | #fafafa (18.96:1 on surface) | Primary text |
| `--color-ink-secondary` | #525252 (7.81:1 on surface) | #bebebe (10.65:1 on surface) | Secondary text |
| `--color-ink-tertiary` | #646464 (5.91:1 on surface) | #a1a1a1 (7.66:1 on surface) | Tertiary text |
| `--color-ink-placeholder` | #525252 (7.81:1 on surface) | #bebebe (10.65:1 on surface) | The placeholder of an outline or read-only `primary` field (the default `Input`) |
| `--color-line` | #e5e5e5 | #262626 | The line of a `Divider` and the edge of a primary `Card` |
| `--color-line-strong` | #737373 | #737373 | The edge of an unchecked `Checkbox`, `Radio` or `Switch` |
| `--color-selected` | #155dfc | #155dfc | A checked accent `Checkbox` |
| `--color-on-selected` | #ffffff (5.24:1 on selected) | #ffffff (5.24:1 on selected) | The mark of a checked accent `Checkbox` |

`--color-chart-1` to `--color-chart-8` are a copy of the [series colors of `@vaneui/charts`](/docs/foundations/chart-colors), for your own elements.

| Token | Light | Dark | Used by |
| --- | --- | --- | --- |
| `--color-chart-1` | #155dfc | #2b7fff | Series 1, for your own elements; follows `--seed-accent` |
| `--color-chart-2` | #f54900 | #f54900 | Series 2, for your own elements |
| `--color-chart-3` | #009689 | #00bba7 | Series 3, for your own elements |
| `--color-chart-4` | #bb4d00 | #fe9a00 | Series 4, for your own elements |
| `--color-chart-5` | #f6339a | #f6339a | Series 5, for your own elements |
| `--color-chart-6` | #00a63e | #00a63e | Series 6, for your own elements |
| `--color-chart-7` | #7f22fe | #8e51ff | Series 7, for your own elements |
| `--color-chart-8` | #e7000b | #fb2c36 | Series 8, for your own elements |

In a Tailwind v4 build they are utilities too: `bg-surface-raised`, `text-ink-secondary`, `border-line`, `bg-chart-3`.

```tsx
<aside className="bg-surface-raised text-ink-secondary border border-line">...</aside>
```

No component reads these tokens, so setting one restyles nothing of VaneUI's. Your own value [wins at the root](/docs/customization/css-variables#your-own-value-wins-at-the-root).

### Light and dark pairs

Each scheme token is a `light-dark()` pair on every `data-theme` element. Set `"dark"` on `<html>` or a wrapper, or `"system"` to follow the device:

```html
<html data-theme="system">
```

See [Dark mode](/docs/customization/dark-mode) for server rendering, a theme switch and subtrees.

### Seed colors in CSS

One seed derives the whole palette of an appearance in both schemes.

```css
:root { --seed-accent: #7c3aed; }
.billing { --seed-success: teal; }
```

The seeds are `--seed-accent`, `--seed-success`, `--seed-danger`, `--seed-warning` and `--seed-info`. Text keeps 4.5:1 whatever the seed. Check that a filled button still stands out from the page. The [full seed rules](/docs/customization/css-variables#seed-colors) are on CSS variables.

The neutral focus ring and the link color do not follow a seed. Set them to your hue as well, after the VaneUI stylesheet:

```css
:root[data-theme],
[data-theme]:not(:root) {
  --color-text-link: light-dark(#6d28d9, #a78bfa);
  --color-focus-primary: light-dark(#6d28d9, #a78bfa);
  --color-focus-secondary: light-dark(#6d28d9, #a78bfa);
  --color-focus-tertiary: light-dark(#6d28d9, #a78bfa);
}
```

A page without `data-theme` needs the same four on `:root`, with one value each.

### Color on a filled surface

On a filled `Card`, `Section` or `Alert`, whatever paints no surface of its own, such as `Text`, `Link` and `ghost` buttons, takes colors that read on the fill. Outline and filled components keep their own. See [the rules for filled surfaces](/docs/customization/css-variables#colors-on-a-filled-surface).

### What the default colors guarantee for contrast

The ratios are WCAG 2 ratios.

- **Value text** (field values, labels, body text) reaches 4.5:1 in every appearance and variant, at rest, hovered and pressed, in light and dark, and with any seed.
- **Placeholders** are lighter on purpose, and some fall under 4.5:1 ([details](/docs/form-components/input#variants)). Give every field a visible label.
- **Edges and focus** reach 3:1: toggle edges, the line of an outline field, the focus ring against the page and the halo of a focused field. A `ghost` field paints no edge, so use it for inline editing only.
- **`prefers-contrast: more`** strengthens secondary and tertiary text, borders and the track of a `Switch` that is off. A `Progress` track also turns gray with a 1px edge, so its value stands out.

Check your own pairs with the [contrast checker](/tools/contrast-checker).

### Changing the color tokens

- For the whole app, see [CSS variables](/docs/customization/css-variables).
- For both schemes, declare a `light-dark()` pair, as [Dark mode](/docs/customization/dark-mode#changing-a-color-in-both-schemes) describes.
- For defaults per component, use [ThemeProvider defaults](/docs/customization/theme-defaults).
- To start from one brand color, use the [Theme Generator](/tools/theme-generator).
- For design tools, `@vaneui/ui/tokens.json` holds the tokens in DTCG format ([its groups](/docs/customization/css-variables#design-tokens-file)).

## Typography

The [Typography](/docs/foundations/typography) page covers hierarchy, heading levels and line length.

### Font stacks

| Token | Default | Used by |
|-------|---------|---------|
| `--font-sans` | System sans stack | `Text`, `Link`, `Button`, `Input`, `Avatar` |
| `--font-heading` | `var(--font-sans)` | `Title`, `SectionTitle`, `PageTitle` |
| `--font-serif` | System serif stack | `fontSerif` |
| `--font-mono` | System monospace stack | `Code`, `fontMono` |

### Font size and line height by component

Each row shows the size and line height on a desktop, a tablet and a phone. A size prop picks the step, and [CSS variables](/docs/customization/css-variables#font-size-unit-scale) explains how it becomes pixels.

Font size and line height in px (`size/line height`). Tablet is below 1024px and phone below 768px.

| Style | Desktop | Tablet | Phone | Weight | Letter spacing |
| --- | --- | --- | --- | --- | --- |
| `PageTitle xl` | 60/64 | 48/52 | 36/40 | 600 | -0.025em |
| `PageTitle lg` | 48/52 | 40/44 | 32/36 | 600 | -0.025em |
| `SectionTitle xl` | 36/40 | 32/36 | 28/32 | 600 | -0.022em |
| `SectionTitle lg` | 30/36 | 28/32 | 24/28 | 600 | -0.022em |
| `PageTitle md` | 30/36 | 28/32 | 24/28 | 600 | -0.025em |
| `Title xl` | 24/32 | 22/28 | 20/28 | 600 | 0 |
| `PageTitle sm` | 24/32 | 22/28 | 20/28 | 600 | -0.025em |
| `Text xl` | 20/28 | 20/28 | 20/28 | 400 | 0 |
| `Title lg` | 20/28 | 20/28 | 18/24 | 600 | 0 |
| `SectionTitle md` | 20/28 | 20/28 | 18/24 | 600 | -0.022em |
| `PageTitle xs` | 20/28 | 20/28 | 18/24 | 600 | -0.025em |
| `Text lg` | 18/28 | 18/28 | 18/28 | 400 | 0 |
| `Title md` | 18/28 | 18/28 | 16/24 | 600 | 0 |
| `SectionTitle sm` | 18/28 | 18/28 | 16/24 | 600 | -0.022em |
| `Text md` | 16/24 | 16/24 | 16/24 | 400 | 0 |
| `Title sm` | 16/24 | 16/24 | 15/20 | 600 | 0 |
| `SectionTitle xs` | 16/24 | 16/24 | 15/20 | 600 | -0.022em |
| `Text sm` | 14/20 | 14/20 | 14/20 | 400 | 0 |
| `Title xs` | 14/20 | 14/20 | 14/20 | 600 | 0 |
| `Text xs` | 12/16 | 12/16 | 12/16 | 400 | 0 |

Control text sizes are under [control heights](#control-heights).

### Panel scale

In a `Card`, `Modal`, `Popup` (not a `Tooltip`) or `Accordion` content, text is smaller:

| `Title` size | `xs` | `sm` | `md` | `lg` | `xl` |
|--------------|------|------|------|------|------|
| Font size | 14px | 16px | 18px | 20px | 24px |
| Line height | 20px | 24px | 24px | 28px | 32px |

- A `Title` keeps these sizes at every width.
- `Text`, `List` and `Blockquote` at `md`, the default, are 14px on a 20px line. Other sizes keep their page size.
- The scale applies through `Col`, `Stack`, `Row`, `Grid`, `form` and `fieldset` wrappers. Another element ends it.
- `SectionTitle` and `PageTitle` keep their page sizes.

### Long text and numbers

- `truncate` ends a line in an ellipsis. In a flex row, the parent also needs `minW0`.
- `breakAll` breaks a long token anywhere, and `tabularNums` is inherited.
- Reading width has no prop: give the prose a `maxWidth` of about `34rem`.
- [Text roles](/docs/typography-components/text#text-roles) (`lead`, `label`, `caption`, `metric`) stand for common prop sets.

### Changing the type scale

Set the variables on `:root`. `--fs-unit-xs` to `--fs-unit-xl` move the text scale of `Text`, links, labels, navigation and table cells, but not headings or components that size their own text, such as `Button`, `Badge` and the fields.

```css
:root {
  --font-sans: "Inter", sans-serif;
  --font-heading: "Fraunces", serif;
  --fs-unit-md: 8.5;
}
```

To change the default size of a component across the app, use `themeDefaults`:

```tsx
<ThemeProvider themeDefaults={{ pageTitle: { sm: true } }}>
  <App />
</ThemeProvider>
```

## Spacing and layout

### The base unit

`--spacing` is 0.25rem (4px). A size prop picks a factor of it for gap, padding, margin and radius. Side padding of a control follows its height, so a `md` `Button` pads 14px.

### Steps by size

Padded surfaces step down on tablets and phones without a prop.

`--spacing` is 4px. Most paddings and gaps are a step of it, named by the multiplier, while the side padding of a control follows the control's height.

| Step | px | CSS |
| --- | --- | --- |
| 1 | 4px | `calc(var(--spacing) * 1)` |
| 2 | 8px | `calc(var(--spacing) * 2)` |
| 3 | 12px | `calc(var(--spacing) * 3)` |
| 4 | 16px | `calc(var(--spacing) * 4)` |
| 5 | 20px | `calc(var(--spacing) * 5)` |
| 6 | 24px | `calc(var(--spacing) * 6)` |
| 8 | 32px | `calc(var(--spacing) * 8)` |
| 10 | 40px | `calc(var(--spacing) * 10)` |
| 12 | 48px | `calc(var(--spacing) * 12)` |
| 16 | 64px | `calc(var(--spacing) * 16)` |
| 20 | 80px | `calc(var(--spacing) * 20)` |
| 24 | 96px | `calc(var(--spacing) * 24)` |

Steps by size, in px at desktop · tablet (below 1024px) · phone (below 768px):

| What | Components | `xs` | `sm` | `md` | `lg` | `xl` |
| --- | --- | --- | --- | --- | --- | --- |
| Gap of a layout box | `Row`, `Col`, `Stack`, `Card`, `Grid2` to `Grid6` | 8 · 8 · 8 | 12 · 12 · 12 | 16 · 16 · 16 | 24 · 24 · 24 | 32 · 32 · 32 |
| Padding of a Card or Modal | `Card`, `Modal` | 12 · 12 · 8 | 16 · 16 · 12 | 24 · 20 · 16 | 32 · 24 · 20 | 40 · 32 · 24 |
| Padding of a Popup or Alert | `Popup`, `Alert` | 8 · 8 · 6 | 12 · 10 · 8 | 16 · 12 · 10 | 20 · 16 · 12 | 24 · 20 · 16 |
| Padding of a Stack | `Stack` | 8 · 8 · 4 | 12 · 10 · 8 | 16 · 12 · 8 | 24 · 16 · 12 | 32 · 24 · 16 |
| Padding of a Section | `Section` | 24 · 12 · 8 | 36 · 18 · 12 | 48 · 24 · 16 | 72 · 36 · 24 | 96 · 48 · 32 |
| Gap in a Section | `Section` | 16 · 12 · 8 | 24 · 18 · 12 | 32 · 24 · 16 | 48 · 36 · 24 | 64 · 48 · 32 |
| Icon to label gap in a Button | `Button` | 4 · 4 · 4 | 6 · 6 · 6 | 6 · 6 · 6 | 8 · 8 · 8 | 8 · 8 · 8 |

Padding of a Card or Modal: the parts of a Card or Modal pad on the same curve, and an Accordion row takes its inline padding.

Padding of a Section: the top and bottom padding. At lg and xl the side padding stops at 32px below 1024px and 16px below 768px.

`gapXs` to `gapXl` fix a gap step whatever the size: 8, 12, 16, 24 and 32px on layout components. In a panel, a `Row` at `md` has an 8px gap and a `Col` 12px. A class such as `p-4` sets one number and, on a `Card`, `Stack` or `Section`, replaces the tablet and mobile steps too.

### Control heights

The height of a Button, IconButton, field, NavLink, MenuItem and Avatar at each size. A `Button`, an `Input` and a `Select` of one size are the same height.

| Size | Height | Text size |
| --- | --- | --- |
| `xs` | 24px | 12px |
| `sm` (the default) | 32px | 14px |
| `md` | 36px | 14px |
| `lg` | 40px | 14px |
| `xl` | 48px | 16px |

These cover `Button`, `IconButton`, the fields, `NavLink`, `MenuItem` and `Avatar`. A `Textarea` is taller, because it starts at three lines.

### Breakpoints

Props apply below a width, so at exactly 768px the mobile props are off.

The props act below their breakpoint: `mobileStack` stacks a row on a screen narrower than 768px.

| Breakpoint | Width | Token | Props that act below it |
| --- | --- | --- | --- |
| mobile | 768px | `--breakpoint-mobile` | `mobileStack`, `mobileHide`, `mobileShow`, `mobileWFull` |
| tablet | 1024px | `--breakpoint-tablet` | `tabletStack`, `tabletHide`, `tabletShow`, `tabletWFull` |
| desktop | 1280px | `--breakpoint-desktop` | `laptopStack`, `laptopHide`, `laptopShow`, `laptopWFull` |

`*Stack` turns a `Row` into a column, `*Hide` hides below the width, `*Show` shows only below it and `*WFull` fills the width. In your own Tailwind build, import `@vaneui/ui/tokens`, or these props emit no CSS.

```tsx
<Row mobileStack itemsStretch>
  <Card>Billing</Card>
  <Card>Team</Card>
</Row>
```

### Grid columns

| Grid | Desktop | Below 1024px | Below 768px |
|------|---------|--------------|-------------|
| `Grid2` | 2 | 2 | 1 |
| `Grid3` | 3 | 2 | 1 |
| `Grid4` | 4 | 2 | 2 |
| `Grid5` | 5 | 3 | 2 |
| `Grid6` | 6 | 4 | 2 |

`noCollapse` keeps the count at every width. `autoFit` fits as many columns as the grid's own width allows, each at least `--grid-min` (12rem).

```tsx
<Grid4 autoFit style={{ '--grid-min': '16rem' } as React.CSSProperties}>
  <Card>Reports</Card>
  <Card>Boards</Card>
</Grid4>
```

### Container widths and long content

| `Container` size | `xs` | `sm` | `md` (default) | `lg` | `xl` |
|------------------|------|------|----------------|------|------|
| Maximum width | 48rem | 56rem | 64rem | 72rem | 80rem |

`Container` has no padding, so wrap it in a `Section`. Add `minW0` to the `Col` or `Card` that holds a long name, and `truncate` to the text.

### Changing the spacing scale

Set `--spacing` on `:root` to scale every step at once. Type scales with it.

```css
:root {
  --spacing: 0.275rem;
}
```

To change one component across the app, use `themeDefaults`:

```tsx
<ThemeProvider themeDefaults={{ card: { main: { lg: true } } }}>
  <App />
</ThemeProvider>
```

## Shape

The code behind [Shape](/docs/foundations/shape).

### Default shape by component

| Default | Components |
|---------|------------|
| `pill` | `Badge`, `Avatar`, `Progress`, `Radio`, `Switch` and its thumb |
| `sharp` | `Row`, `Col`, `Stack`, `Section`, `Container`, `Grid2` to `Grid6`, `Field`, `RadioGroup`, `Mark` |
| `squircle` | `Button`, `IconButton`, `Input`, `Textarea`, `Select`, `Checkbox`, `SegmentedControl`, `NavLink`, `MenuItem`, `MenuLabel`, `Card`, `Modal`, `Popup`, the Menu dropdown, `Tooltip`, `Alert`, `Accordion`, `Chip`, `Code`, `Kbd`, `Img`, `Icon`, `Skeleton` |

A layout component that paints a surface, such as `<Section primary filled>`, stays sharp until you give it a shape.

### Radius by size

The corner radius at the `rounded` shape, at each size:

| Size | Surface (`Card`, `Modal`, `Popup`, `Accordion`) | Control (`Button`, `IconButton`, the fields) |
| --- | --- | --- |
| `xs` | 8px | 6px |
| `sm` | 10px | 8px |
| `md` | 12px | 9px |
| `lg` | 14px | 10px |
| `xl` | 16px | 12px |

The default shape, `squircle`, draws `corner-shape: squircle` at 2.4 times the radius. Browsers without `corner-shape` (Firefox, and Safari before 27.3) draw a squircle exactly like `rounded`.

| Token | Value | What it does |
| --- | --- | --- |
| `--br-base` | 4px | The unit a radius multiplies. |
| `--br-scale` | 1 | Multiplies every corner radius; pill and sharp keep their shape. A control's squircle already reaches half its height at 1, so above about 0.84 the scale changes no control: above 1 it rounds the surfaces only (2 makes them twice as round), below 1 it sharpens everything (0 is square). |
| `--squircle-scale` | 2.4 | A squircle corner's radius as a multiple of the rounded one, where corner-shape is supported. |

An `Alert` has tighter corners, 6, 7, 8, 10 and 12px from `xs` to `xl`, and a `Tooltip` 5, 6, 8, 9 and 11px. A control's radius is a quarter of its height. Nested parts that VaneUI builds, such as a menu item or a segment, get a concentric radius.

### Corner scale and squircle scale

A corner scale multiplies every radius, and a squircle scale sets how soft a squircle corner is. [CSS variables](/docs/customization/css-variables#corner-radius-for-the-whole-library) documents both. `pill` and `sharp` ignore the scale, and browsers without `corner-shape` (Firefox, and Safari before 27.3) draw a squircle like `rounded`.

### Change the shape

For one instance, use a shape prop such as `<Button pill>`. For one component everywhere, set its default:

```tsx
<ThemeProvider themeDefaults={{ button: { main: { pill: true } }, chip: { pill: true } }}>
  <App />
</ThemeProvider>
```

## Elevation

The code behind [Elevation](/docs/foundations/elevation).

### Components in each layer

| Layer | Components | Props |
|-------|------------|-------|
| Page | `Section`, `Row`, `Col` | `primary`, `borderB` |
| Card | `Card`, `Table` | `border`, `noShadow` |
| Menu or popup | `Popup`, Menu dropdown, `Tooltip`, open `Select` list | `shadow` (on by default), `shadowXs` to `shadowXl` |
| Dialog | `Modal` over an `Overlay` scrim | `backdropBlur` on `Overlay` |

A sticky header stays in the page layer. A `Tooltip` is filled with ink instead of a raised surface.

### Surface and scrim tokens

| Token | Light | Dark | Used by |
|-------|-------|------|---------|
| `--color-bg-primary` | white | neutral-950 | The page and `<Section primary>` |
| `--color-bg-raised` | unset (page color) | neutral-900 | Primary `Card`, `Modal`, `Popup`, Menu dropdown, open `Select` list, outline `Button` and `IconButton` |
| `--overlay-bg` | black at 50% | black at 70% | The scrim behind a `Modal` or `Overlay` |
| `--overlay-blur` | `4px` | `4px` | The `backdropBlur` prop on `Overlay` |

### Shadow tokens

| Token | Light | Dark | Used by |
|-------|-------|------|---------|
| `--shadow-color` | `0 0 0` | `0 0 0` | Every shadow, as RGB channels |
| `--shadow-alpha` | `0.1` | `0.4` | Main shadow layer |
| `--shadow-alpha-soft` | `0.06` | `0.25` | Soft second layer |

A floating layer casts the shadow of its layer at every size: a `Popup`, Menu dropdown, `Tooltip` or open `Select` list casts `--shadow-overlay`, and a `Modal` casts `--shadow-dialog`. A Card's shadow follows its size. `shadowXs` to `shadowXl` fix the step.

### Elevation tokens for your own elements

| Token | Light | Dark | Used by |
| --- | --- | --- | --- |
| `--shadow-raised` | 0px 6px 12px -3px #000000 at 10%, 0px 2px 4px -1px #000000 at 6% | 0px 6px 12px -3px #000000 at 40%, 0px 2px 4px -1px #000000 at 25% | A `<Card shadow>` at `md`; for your own raised elements |
| `--shadow-overlay` | 0px 12px 24px -6px #000000 at 10%, 0px 4px 8px -2px #000000 at 6% | 0px 12px 24px -6px #000000 at 40%, 0px 4px 8px -2px #000000 at 25% | A `Popup`, the Menu dropdown, a `Tooltip` and the open `Select` list; for your own floating elements |
| `--shadow-dialog` | 0px 24px 48px -12px #000000 at 10%, 0px 8px 16px -4px #000000 at 6% | 0px 24px 48px -12px #000000 at 40%, 0px 8px 16px -4px #000000 at 25% | A `Modal`; for your own dialogs |
| `--shadow-ui-xs` | 0px 1px 2px 0px #000000 at 10% | 0px 1px 2px 0px #000000 at 40% | A control at `xs` with `shadow` (`Button`, `Badge`, `Input`) |
| `--shadow-ui-sm` | 0px 1px 3px 0px #000000 at 10% | 0px 1px 3px 0px #000000 at 40% | A control at `sm` with `shadow` |
| `--shadow-ui-md` | 0px 2px 4px -1px #000000 at 10%, 0px 1px 2px 0px #000000 at 6% | 0px 2px 4px -1px #000000 at 40%, 0px 1px 2px 0px #000000 at 25% | A control at `md` with `shadow` |
| `--shadow-ui-lg` | 0px 3px 6px -1px #000000 at 10%, 0px 1px 2px -1px #000000 at 6% | 0px 3px 6px -1px #000000 at 40%, 0px 1px 2px -1px #000000 at 25% | A control at `lg` with `shadow` |
| `--shadow-ui-xl` | 0px 4px 8px -2px #000000 at 10%, 0px 2px 3px -1px #000000 at 6% | 0px 4px 8px -2px #000000 at 40%, 0px 2px 3px -1px #000000 at 25% | A control at `xl` with `shadow` |
| `--shadow-layout-xs` | 0px 2px 4px -1px #000000 at 10%, 0px 1px 2px 0px #000000 at 6% | 0px 2px 4px -1px #000000 at 40%, 0px 1px 2px 0px #000000 at 25% | A surface at `xs` with `shadow` (`Card`, `Modal`, `Popup`) |
| `--shadow-layout-sm` | 0px 4px 8px -2px #000000 at 10%, 0px 1px 3px -1px #000000 at 6% | 0px 4px 8px -2px #000000 at 40%, 0px 1px 3px -1px #000000 at 25% | A surface at `sm` with `shadow` |
| `--shadow-layout-md` | 0px 6px 12px -3px #000000 at 10%, 0px 2px 4px -1px #000000 at 6% | 0px 6px 12px -3px #000000 at 40%, 0px 2px 4px -1px #000000 at 25% | A surface at `md` with `shadow` |
| `--shadow-layout-lg` | 0px 10px 20px -5px #000000 at 10%, 0px 2px 6px -2px #000000 at 6% | 0px 10px 20px -5px #000000 at 40%, 0px 2px 6px -2px #000000 at 25% | A surface at `lg` with `shadow` |
| `--shadow-layout-xl` | 0px 16px 32px -6px #000000 at 10%, 0px 3px 8px -2px #000000 at 6% | 0px 16px 32px -6px #000000 at 40%, 0px 3px 8px -2px #000000 at 25% | A surface at `xl` with `shadow` |

In a Tailwind v4 build the `raised`, `overlay` and `dialog` tokens are utilities too (`shadow-raised`). No component reads them, so setting one restyles nothing of VaneUI's.

### Sticky header

```tsx
<Row sticky primary scrollShadow className="z-10">
  <Title>Projects</Title>
</Row>
```

`--sticky-top` clears a fixed bar above the header, and `--scroll-shadow` sets the shadow that fades in over the first 32px of page scroll. It needs CSS scroll timelines (Chrome 115, Safari 26, Firefox 159). Keep the header from covering a focused control:

```css
html { scroll-padding-top: 4rem; } /* the sticky header's height */
```

### Top layer and z-index

An open `Modal`, `Overlay` or `Popup` sits in the browser's top layer, and the one opened last is on top. Browsers without the popover API (before Chrome 114, Firefox 125 and Safari 17) stack by `z-index`:

The base of each overlay layer; script stacks open overlays from it.

| Token | Value | Layer |
| --- | --- | --- |
| `--z-overlay` | 200 | An `Overlay` scrim |
| `--z-modal` | 200 | A `Modal` |
| `--z-popup` | 300 | A `Popup`, the Menu dropdown and a `Tooltip` |

### Your own floating UI above a modal

An open modal makes the rest of the page inert. A child of `<body>` that must stay usable, such as a toast container, takes the `data-vane-overlay` attribute. An element inside your app registers with `useOverlayRegistration()`:

```tsx
import type { ReactNode } from 'react';
import { useOverlayRegistration } from '@vaneui/ui';

function Toasts({ children }: { children: ReactNode }) {
  const ref = useOverlayRegistration();
  return (
    <div ref={ref} role="region" aria-label="Notifications">
      {children}
    </div>
  );
}
```

### Change the elevation tokens

Put these after the VaneUI stylesheet. The dark scheme sets its own values, so change them under both dark selectors:

```css
:root {
  --shadow-color: 15 23 42; /* tinted shadows in both schemes */
}

@media screen {
  :root[data-theme="dark"], [data-theme="dark"]:not(:root) {
    --shadow-alpha: 0.5;
    --color-bg-raised: oklch(24% 0 0);
  }
}

@media screen and (prefers-color-scheme: dark) {
  :root[data-theme="system"], [data-theme="system"]:not(:root) {
    --shadow-alpha: 0.5;
    --color-bg-raised: oklch(24% 0 0);
  }
}
```

To turn a shadow on or off for a component everywhere, set `shadow` or `noShadow` through [theme defaults](/docs/customization/theme-defaults).

## Motion

The code behind [Motion](/docs/foundations/motion).

### Duration and timing tokens

| Token | Duration | Used for |
| --- | --- | --- |
| `--transition-duration-fast` | 100ms | A hover, a toggle or a tooltip, for your own animation |
| `--transition-duration` | 200ms | Every transition of the components: overlays opening and closing, the Accordion, the `SegmentedControl` slide |
| `--transition-duration-slow` | 300ms | A panel or a sheet that crosses the screen, for your own animation |

| Token | Curve | Used for |
| --- | --- | --- |
| `--transition-timing` | `cubic-bezier(0.215, 0.61, 0.355, 1)` | The ease-out curve every transition of the components runs on |
| `--transition-timing-enter` | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Something coming in, for your own animation: the same curve as `--transition-timing` |
| `--transition-timing-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Something leaving, for your own animation: an ease-in |

The components read `--transition-duration` and `--transition-timing` for transitions, overlays, the accordion and sliding selections. The other four tokens are for your own animation.

### What moves by default

The `transition` prop eases colors, borders, shadows and transforms, and `noTransition` turns it off. The focus color shows at once. Controls, fields, `NavLink`, `MenuItem`, `Chip`, `Badge` and `Progress` have it on. `Card`, `Row`, `Col` and `Icon` do not.

| Effect | Motion | Under reduced motion |
|--------|--------|----------------------|
| `transition` | Eases colors | At once |
| Pressed `Button` or `IconButton` | Moves 1px down | No motion |
| `Modal`, `Popup`, `Overlay` | Fade, and a scale from 95% for the first two | Appear at once |
| `glide` and `SegmentedControl` | The selected surface slides | Moves at once |
| Accordion | The height animates | Opens at once |
| `Spinner`, `skeleton`, `Progress indeterminate` | A loop | Holds still |

`glide` and the `SegmentedControl` slide need CSS anchor positioning, and the accordion height needs Chrome 131. Elsewhere the change happens at once.

### Scroll effects

These are CSS scroll-driven animations (Chrome 115, Safari 26, Firefox 159): `scrollHighlight` on `Mark`, `scrollProgress` on `Progress`, and `scrollShadow` and `scrollFade` on layout boxes. Without support the highlight shows in full, the progress bar is hidden and the others do nothing.

### Timing and code for your own animation

| Change | Duration |
|--------|----------|
| A hover, a toggle, a tooltip | 100 to 150ms |
| A menu or a popup | About 200ms (`--transition-duration`) |
| A dialog or a sheet that crosses the screen | 250 to 300ms |

Ease out on enter and ease in on exit, and make the exit 50 to 100ms shorter. Put the exit timing on the closed state and the entry timing on the open one:

```css
.toast {
  opacity: 0;
  translate: 0 8px;
  transition: opacity var(--transition-duration-fast) var(--transition-timing-exit),
    translate var(--transition-duration-fast) var(--transition-timing-exit);
}

.toast[data-open] {
  opacity: 1;
  translate: 0 0;
  transition-duration: var(--transition-duration);
  transition-timing-function: var(--transition-timing-enter);
}

@media (prefers-reduced-motion: reduce) {
  .toast {
    translate: none;
    transition-property: opacity;
  }
}
```

### Changing the motion tokens

Set `--transition-duration` and `--transition-timing` on `:root`, outside any cascade layer and after the VaneUI stylesheet. [CSS variables](/docs/customization/css-variables#role-elevation-and-motion-tokens-for-your-own-elements) covers layers and subtrees.

```css
:root {
  --transition-duration: 150ms;
}
```
