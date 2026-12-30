VaneUI screens are neutral by default, so a color stands out and tells the reader something. This page shows the eight appearances and how to use them in light mode, in dark mode and with your own brand color.

## Eight appearances, one for each job

An appearance is a color with a job. You pick one with a prop such as `success`, and the component takes care of its text, background and border.

```tsx preview
<Grid4>
  <Card primary filled sm>
    <Text fontSemibold>primary</Text>
    <Text>Everyday ink and main actions</Text>
  </Card>
  <Card secondary filled sm>
    <Text fontSemibold>secondary</Text>
    <Text>Help text and quiet actions</Text>
  </Card>
  <Card tertiary filled sm>
    <Text fontSemibold>tertiary</Text>
    <Text>Quieter gray surfaces</Text>
  </Card>
  <Card accent filled sm>
    <Text fontSemibold>accent</Text>
    <Text>Checked, on, current</Text>
  </Card>
  <Card success filled sm>
    <Text fontSemibold>success</Text>
    <Text>Done, paid, healthy</Text>
  </Card>
  <Card danger filled sm>
    <Text fontSemibold>danger</Text>
    <Text>Errors, overdue, delete</Text>
  </Card>
  <Card warning filled sm>
    <Text fontSemibold>warning</Text>
    <Text>Needs attention soon</Text>
  </Card>
  <Card info filled sm>
    <Text fontSemibold>info</Text>
    <Text>Tips and work in progress</Text>
  </Card>
</Grid4>
```

The first three are grays. Most of a screen should use them, with the other five saved for moments that need attention.

## The whole palette

Each appearance has ten colors: its text, a tint for outline surfaces, the hover and pressed steps on that tint, the filled background with its own hover and pressed steps, the text on the fill, a border and a focus ring. The chips are painted with the live tokens, light mode first and dark mode second, so they are exactly what the components paint. A text color shows as the letters "Aa" on the surface it is read on.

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

The [Design Tokens](/docs/foundations/design-tokens#color) page lists each of these tokens with its hex value and contrast. To see the palette your own brand color makes, try a seed in the [Theme Generator](/tools/theme-generator).

## Pick an appearance for what it means

Choose by what the thing is, not by which color looks nice beside it. A delete button is `danger` because it destroys something. A list of team names stays gray because a team is neither good nor bad.

Status colors (`success`, `danger`, `warning` and `info`) are for things that have a status. A highlight made with `Mark` is the one exception: it is amber by convention. Charts follow the same rule: see [status colors in charts](/docs/foundations/chart-colors#status-colors-carry-a-meaning).

```tsx preview
<Grid2>
  <Col>
    <Card>
      <Title>Website redesign</Title>
      <Text secondary>Last edited yesterday</Text>
      <Row flexWrap>
        <Button filled>Save changes</Button>
        <Button danger>Delete project</Button>
      </Row>
    </Card>
    <Row itemsStart>
      <Badge success>Do</Badge>
      <Text sm>Keep the screen gray and give red to the one action that destroys work.</Text>
    </Row>
  </Col>
  <Col>
    <Card>
      <Title>Teams</Title>
      <Row flexWrap>
        <Badge success>Design</Badge>
        <Badge warning>Research</Badge>
        <Badge danger>Marketing</Badge>
      </Row>
    </Card>
    <Row itemsStart>
      <Badge danger>Don&apos;t</Badge>
      <Text sm>Color team names with status colors, which suggests that Marketing is in trouble.</Text>
    </Row>
  </Col>
</Grid2>
```

## Outline, filled and ghost set how loud a color is

Each appearance comes in three variants. `outline` is the usual choice, and most components need no prop for it. `filled` is a solid block of color that pulls the eye first. `ghost` has no border or background, only a tint under the pointer, which suits toolbars and actions repeated on every row.

```tsx demo
<Row flexWrap>
  <Button>Outline</Button>
  <Button filled>Filled</Button>
  <Button ghost>Ghost</Button>
  <Button danger>Outline</Button>
  <Button danger filled>Filled</Button>
  <Button danger ghost>Ghost</Button>
</Row>
```

## One filled action per region

A region is a group the reader treats as one task, such as a card, a dialog or a form. Give its main action `filled` and leave the rest quieter. When every button is solid, none of them reads as the next step.

```tsx demo
<Card>
  <Title>New article</Title>
  <Row flexWrap>
    <Button secondary>Cancel</Button>
    <Button>Save draft</Button>
    <Button filled>Publish</Button>
  </Row>
</Card>
```

**Do:** fill only Publish, so the main action is clear at a glance.

```tsx preview
<Col>
  <Card>
    <Title>New article</Title>
    <Row flexWrap>
      <Button filled>Cancel</Button>
      <Button filled>Save draft</Button>
      <Button filled>Publish</Button>
    </Row>
  </Card>
  <Row itemsStart>
    <Badge danger>Don&apos;t</Badge>
    <Text sm>Fill every button and leave the reader to work out which one matters.</Text>
  </Row>
</Col>
```

## Status needs a word or an icon

Some people cannot tell red from green, and a screen reader does not announce a color. Put a word or an icon next to every status color. A dot is a helpful extra beside the word, but it cannot replace it.

```tsx preview
<Grid2>
  <Col>
    <Card>
      <Row justifyBetween>
        <Text>Invoice 103</Text>
        <Badge success dot>Paid</Badge>
      </Row>
      <Row justifyBetween>
        <Text>Invoice 104</Text>
        <Badge warning dot>Pending</Badge>
      </Row>
      <Row justifyBetween>
        <Text>Invoice 105</Text>
        <Badge danger dot>Overdue</Badge>
      </Row>
    </Card>
    <Row itemsStart>
      <Badge success>Do</Badge>
      <Text sm>Say the status in words and let the color help people scan.</Text>
    </Row>
  </Col>
  <Col>
    <Card>
      <Row justifyBetween>
        <Text>Invoice 103</Text>
        <Badge success dot aria-label="Paid" />
      </Row>
      <Row justifyBetween>
        <Text>Invoice 104</Text>
        <Badge warning dot aria-label="Pending" />
      </Row>
      <Row justifyBetween>
        <Text>Invoice 105</Text>
        <Badge danger dot aria-label="Overdue" />
      </Row>
    </Card>
    <Row itemsStart>
      <Badge danger>Don&apos;t</Badge>
      <Text sm>Show a colored dot alone, which leaves sighted readers to guess from the color.</Text>
    </Row>
  </Col>
</Grid2>
```

## The accent shows what is checked or on

The accent is blue unless you change it. Checked boxes, radios, switches, progress bars and the line that can mark the current navigation link use it, so readers learn that it means "here" or "on".

```tsx preview
<Card>
  <Col noGap>
    <NavLink indicatorStart active>Notifications</NavLink>
    <NavLink indicatorStart>Billing</NavLink>
  </Col>
  <Label row>
    <Checkbox defaultChecked />
    Email me a weekly summary
  </Label>
  <Label row>
    <Switch defaultChecked />
    Show alerts on this device
  </Label>
  <Progress value={60} aria-label="Profile setup" />
  <Row>
    <Button filled>Save</Button>
  </Row>
</Card>
```

Keep to one accent color on a screen, and do not treat it as a second brand color for buttons. The main action stays a neutral `filled` button.

```tsx preview
<Grid2>
  <Col>
    <Card>
      <Title>Reminders</Title>
      <Label row>
        <Checkbox defaultChecked />
        Remind me the day before
      </Label>
      <Row>
        <Button filled>Save</Button>
      </Row>
    </Card>
    <Row itemsStart>
      <Badge success>Do</Badge>
      <Text sm>Let the accent mark the checked box and keep the button neutral.</Text>
    </Row>
  </Col>
  <Col>
    <Card>
      <Title accent>Reminders</Title>
      <Label row>
        <Checkbox defaultChecked />
        Remind me the day before
      </Label>
      <Row flexWrap>
        <Button accent filled>Save</Button>
        <Button accent>Preview</Button>
      </Row>
    </Card>
    <Row itemsStart>
      <Badge danger>Don&apos;t</Badge>
      <Text sm>Spread the accent over headings and buttons until it no longer means anything.</Text>
    </Row>
  </Col>
</Grid2>
```

## Dark mode needs no extra work

Every appearance has a light and a dark version built in. Set `data-theme` to `"dark"` on the `<html>` element, or to `"system"` to follow the device setting, and no component needs a change. The default colors give text at least 4.5:1 contrast in both modes, at rest, under the pointer and when pressed.

```tsx preview
<Grid2>
  <Card data-theme="light">
    <Row justifyBetween>
      <Title>Invoice 104</Title>
      <Badge warning>Pending</Badge>
    </Row>
    <Text secondary>Due next Friday</Text>
    <Row flexWrap>
      <Button filled>Send reminder</Button>
      <Button secondary>Download</Button>
    </Row>
  </Card>
  <Card data-theme="dark">
    <Row justifyBetween>
      <Title>Invoice 104</Title>
      <Badge warning>Pending</Badge>
    </Row>
    <Text secondary>Due next Friday</Text>
    <Row flexWrap>
      <Button filled>Send reminder</Button>
      <Button secondary>Download</Button>
    </Row>
  </Card>
</Grid2>
```

## One seed turns your brand color into a palette

Give VaneUI a single color, called a seed, and it builds the accent's fills, text, tints, borders and focus ring from it, for light and dark alike. The status colors can each take a seed too. The grays do not.

The filled background is your color itself, shown below by an `accent filled` button, and the rest of the palette keeps its hue. Any seed stays readable: text keeps at least 4.5:1 at rest, under the pointer and when pressed, on the page and on a card, in light and dark mode. Links and the focus ring around gray controls stay blue until you change them as well, which the [Design Tokens](/docs/foundations/design-tokens#seed-colors-in-css) page explains.

```tsx preview
<Grid3>
  <Col>
    <Row>
      <Row rounded noShrink aria-hidden="true" style={{ background: '#7c3aed', width: '1.5rem', height: '1.5rem' }} />
      <Code>#7c3aed</Code>
    </Row>
    <Card style={{ '--seed-accent': '#7c3aed' } as React.CSSProperties}>
      <Title>Violet</Title>
      <Label row>
        <Checkbox defaultChecked />
        Weekly summary
      </Label>
      <Progress value={60} aria-label="Setup with a violet accent" />
      <Row flexWrap>
        <Button accent filled>Violet fill</Button>
        <Badge accent>Selected</Badge>
      </Row>
    </Card>
  </Col>
  <Col>
    <Row>
      <Row rounded noShrink aria-hidden="true" style={{ background: '#0f766e', width: '1.5rem', height: '1.5rem' }} />
      <Code>#0f766e</Code>
    </Row>
    <Card style={{ '--seed-accent': '#0f766e' } as React.CSSProperties}>
      <Title>Teal</Title>
      <Label row>
        <Checkbox defaultChecked />
        Weekly summary
      </Label>
      <Progress value={60} aria-label="Setup with a teal accent" />
      <Row flexWrap>
        <Button accent filled>Teal fill</Button>
        <Badge accent>Selected</Badge>
      </Row>
    </Card>
  </Col>
  <Col>
    <Row>
      <Row rounded noShrink aria-hidden="true" style={{ background: '#be185d', width: '1.5rem', height: '1.5rem' }} />
      <Code>#be185d</Code>
    </Row>
    <Card style={{ '--seed-accent': '#be185d' } as React.CSSProperties}>
      <Title>Pink</Title>
      <Label row>
        <Checkbox defaultChecked />
        Weekly summary
      </Label>
      <Progress value={60} aria-label="Setup with a pink accent" />
      <Row flexWrap>
        <Button accent filled>Pink fill</Button>
        <Badge accent>Selected</Badge>
      </Row>
    </Card>
  </Col>
</Grid3>
```

## A filled surface takes over the color of its text

On any filled component (a card, section or alert), text, links and `ghost` buttons switch to colors that read on the fill, whatever appearance you gave them. Outline and filled buttons have a background of their own, so they keep their colors. Use one of those for an action that has to look dangerous.

```tsx preview
<Grid2>
  <Col>
    <Card danger filled>
      <Title>Delete project?</Title>
      <Text>This cannot be undone.</Text>
      <Row flexWrap>
        <Button ghost>Cancel</Button>
        <Button danger>Delete</Button>
      </Row>
    </Card>
    <Row itemsStart>
      <Badge success>Do</Badge>
      <Text sm>Give the destructive action its own surface so it stands apart.</Text>
    </Row>
  </Col>
  <Col>
    <Card danger filled>
      <Title>Delete project?</Title>
      <Text>This cannot be undone.</Text>
      <Row flexWrap>
        <Button ghost>Cancel</Button>
        <Button ghost danger>Delete</Button>
      </Row>
    </Card>
    <Row itemsStart>
      <Badge danger>Don&apos;t</Badge>
      <Text sm>Rely on a red ghost button, which looks the same as Cancel here.</Text>
    </Row>
  </Col>
</Grid2>
```

## Color tokens and code

The [Design Tokens](/docs/foundations/design-tokens#color) page lists the tokens behind the appearances and how to change them. For more depth, see [CSS variables](/docs/customization/css-variables), [dark mode](/docs/customization/dark-mode) and [theming](/docs/customization/theming-overview).

Three tools on this site help with your own colors: the [Theme Generator](/tools/theme-generator) builds a light and dark palette from a seed, the [Contrast Checker](/tools/contrast-checker) tests a pair of colors in both modes, and the [OKLCH Converter](/tools/oklch-converter) turns a hex value into the OKLCH the tokens use.
