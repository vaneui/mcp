// The props sync reads a component's key from the frontmatter of its docs page. These tests
// cover how a page found in a component directory is classified
// (scripts/component-pages.ts, run as TypeScript): a guide that sits beside the component
// pages must not stop a strict sync, and a component page that lost its key still must.
import { test } from "node:test";
import assert from "node:assert/strict";
import type * as ComponentPages from "../scripts/component-pages.js";

const { classifyComponentDirPage, parseFrontmatter }: typeof ComponentPages = await import(
  new URL("../scripts/component-pages.ts", import.meta.url).href
);

test("a page whose frontmatter names a componentKey is a component page", () => {
  const page = ["---", "componentKey: button", 'importPath: \'import { Button } from "@vaneui/ui"\'', "---", "", "Text."].join("\n");
  assert.deepEqual(classifyComponentDirPage(page), { kind: "component", componentKey: "button" });
});

test("a quoted componentKey loses its quotes", () => {
  assert.deepEqual(classifyComponentDirPage('---\ncomponentKey: "navLink"\n---\n'), { kind: "component", componentKey: "navLink" });
  assert.deepEqual(parseFrontmatter("---\nsince: '1.5.0'\n---\n"), { since: "1.5.0" });
});

test("a page without frontmatter is a guide", () => {
  const guide = ["A form is a native `<form>` element with controls inside it.", "", "## A form with Field", "", "Text."].join("\n");
  assert.deepEqual(classifyComponentDirPage(guide), { kind: "guide" });
  assert.deepEqual(classifyComponentDirPage(""), { kind: "guide" });
});

test("a horizontal rule further down a guide is not frontmatter", () => {
  assert.deepEqual(classifyComponentDirPage("Intro.\n\n---\n\ncomponentKey: button\n\n---\n"), { kind: "guide" });
});

test("a page with frontmatter but no componentKey is reported", () => {
  const page = ["---", 'importPath: \'import { Button } from "@vaneui/ui"\'', "since: 1.0.0", "---", "", "Text."].join("\n");
  assert.deepEqual(classifyComponentDirPage(page), { kind: "missing-key" });
  assert.deepEqual(classifyComponentDirPage("---\ncomponentKey:\nsince: 1.0.0\n---\n"), { kind: "missing-key" });
});

const { parsePropsTables, resolveThemeNode }: typeof ComponentPages = await import(
  new URL("../scripts/component-pages.ts", import.meta.url).href
);

test("propsTables frontmatter gives one table per Name=theme.node entry, in page order", () => {
  assert.deepEqual(parsePropsTables("Menu=menu.popup, MenuItem=menu.item,MenuLabel = menu.label"), [
    { name: "Menu", node: "menu.popup" },
    { name: "MenuItem", node: "menu.item" },
    { name: "MenuLabel", node: "menu.label" },
  ]);
  assert.throws(() => parsePropsTables("Menu"), /is not "Name=theme.node"/);
  assert.throws(() => parsePropsTables("Menu=menu.popup=x"), /is not "Name=theme.node"/);
  assert.throws(() => parsePropsTables("Menu=menu.popup, Menu=menu.item"), /two props tables are named "Menu"/);
});

test("a props table reads the theme node the docs site reads", () => {
  const node = (defaults: Record<string, boolean>) => ({ defaults, categories: ["size"] });
  const theme = {
    badge: node({ sm: true }),
    // Menu spreads its props on the dropdown, not on the items, which sort first.
    menu: { item: node({ sm: true }), popup: node({ md: true }), label: node({ xs: true }) },
    button: { main: node({ lg: true }) },
  };
  assert.deepEqual(resolveThemeNode(theme, "badge")?.defaults, { sm: true });
  assert.deepEqual(resolveThemeNode(theme, "menu")?.defaults, { md: true });
  assert.deepEqual(resolveThemeNode(theme, "menu.item")?.defaults, { sm: true });
  assert.deepEqual(resolveThemeNode(theme, "button")?.defaults, { lg: true });
  assert.equal(resolveThemeNode(theme, "menu.nope"), undefined);
  assert.equal(resolveThemeNode(theme, "constructor"), undefined);
});
