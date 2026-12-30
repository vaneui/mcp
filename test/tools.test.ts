// Runs against the compiled dist/, so it tests the code that ships.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import type * as Tools from "../src/tools.js";
import type { ComponentPropRow } from "../src/tools.js";

const tools: typeof Tools = await import(new URL("../dist/tools.js", import.meta.url).href);
const { COMMON_SLUG, formatComponentProps, getComponentProps } = tools;

const index: Record<string, ComponentPropRow[]> = JSON.parse(
  readFileSync(new URL("../resources/component-props.json", import.meta.url), "utf8"),
);
const slugs = Object.keys(index);

test("compact output lists own props by category with the default marked", async () => {
  const text = await formatComponentProps({ slug: "card" });
  assert.match(text, /^Size: xs sm md\* lg xl$/m);
  assert.match(text, /^Variant: filled outline\* ghost$/m);
  assert.match(text, /^Shared layout props \(get_component_props "common" lists them\): .*\bJustify\b/m);
  assert.match(text, /^Shared defaults: .*\bcolumn\b/m);
  // A shared prop is named only in a "Shared defaults" line (CardHeader's justifyBetween), never in a category line.
  assert.doesNotMatch(text, /^(?!Shared )[A-Z][\w ]*: .*\bjustifyBetween\b/m);
});

test("compact output names every shared category and lists no shared prop, for every component", async () => {
  for (const slug of slugs) {
    const text = await formatComponentProps({ slug });
    const shared = index[slug].filter((row) => row.isCommon);
    const categoryLines = text.split("\n").filter((line) => /^[A-Z][\w ]*: /.test(line) && !line.startsWith("Shared "));
    for (const row of shared) {
      assert.ok(!categoryLines.some((line) => line.split(": ")[1].split(" ").includes(row.prop) || line.split(": ")[1].split(" ").includes(`${row.prop}*`)), `${slug}: shared prop ${row.prop} listed`);
    }
    for (const category of new Set(shared.map((row) => row.category))) {
      assert.ok(text.includes(category), `${slug}: shared category ${category} not named`);
    }
    for (const row of index[slug].filter((r) => !r.isCommon)) {
      assert.ok(text.includes(row.isDefault ? `${row.prop}*` : row.prop), `${slug}: own prop ${row.prop} missing`);
    }
  }
});

test("full output has descriptions and the shared props", async () => {
  const text = await formatComponentProps({ slug: "card", detail: "full" });
  assert.match(text, /^ {2}md\*: /m);
  assert.match(text, /^ {2}justifyBetween: \S/m);
  assert.doesNotMatch(text, /Descriptions: call again/);
});

test("the common slug lists each shared prop once, with no defaults", async () => {
  const text = await formatComponentProps({ slug: COMMON_SLUG });
  assert.match(text, /^Justify: .*\bjustifyBetween\b/m);
  assert.equal(text.match(/\bjustifyBetween\b/g)?.length, 1);
  assert.doesNotMatch(text, /\*/);
  const rows = await getComponentProps({ slug: COMMON_SLUG });
  assert.ok(rows.every((row) => row.isCommon));
});

test("getComponentProps still returns the raw rows", async () => {
  assert.deepEqual(await getComponentProps({ slug: "button" }), index.button);
});

test("an unknown slug names the known ones, common included", async () => {
  await assert.rejects(formatComponentProps({ slug: "nope" }), /Known slugs: common, accordion, alert, /);
});

test("a component slug may be written as a component name, a file name or a docs link", async () => {
  const expected = await formatComponentProps({ slug: "icon-button" });
  for (const slug of ["IconButton", "iconButton", "Icon-Button", "icon-button.md", "/docs/basic-components/icon-button", "vaneui://docs/icon-button"]) {
    assert.equal(await formatComponentProps({ slug }), expected, slug);
  }
  assert.match(await formatComponentProps({ slug: "Button" }), /^button boolean props\./);
  assert.equal(await formatComponentProps({ slug: "Common" }), await formatComponentProps({ slug: COMMON_SLUG }));
  assert.deepEqual(await getComponentProps({ slug: "NavLink" }), index.navlink);
});

test("an unknown slug suggests the closest components before the full list", async () => {
  await assert.rejects(formatComponentProps({ slug: "grid3" }), /Unknown component slug "grid3"\. Did you mean: grid\? Known slugs: common, accordion, alert, /);
  await assert.rejects(formatComponentProps({ slug: "menu-item" }), /Did you mean: menu\? Known slugs: /);
  await assert.rejects(formatComponentProps({ slug: "buton" }), /Did you mean: button\? Known slugs: /);
});

test("a page that lists its props tables has one list per component, from that component's theme node", async () => {
  // The resource keeps the page's frontmatter, with the tables vaneui.com shows.
  for (const slug of slugs) {
    const frontmatter = readFileSync(new URL(`../resources/${slug}.md`, import.meta.url), "utf8").split("\n---")[0];
    const listed = /^propsTables:\s*(.+)$/m.exec(frontmatter)?.[1];
    const names = [...new Set(index[slug].map((row) => row.component))];
    if (listed) assert.deepEqual(names, listed.split(",").map((entry) => entry.split("=")[0].trim()), slug);
    else assert.deepEqual(names, [undefined], slug);
  }
  const defaults = (component: string) =>
    index.menu.filter((row) => row.component === component && row.isDefault).map((row) => row.prop);
  // The dropdown (menu.popup) is md, has a shadow and fits its content; the items are sm.
  assert.ok(["md", "shadow", "wFit"].every((prop) => defaults("Menu").includes(prop)), defaults("Menu").join(" "));
  assert.ok(!defaults("Menu").includes("sm"));
  assert.ok(defaults("MenuItem").includes("sm"));
  assert.ok(defaults("MenuLabel").includes("secondary"));

  const text = await formatComponentProps({ slug: "menu" });
  assert.match(text, /^menu boolean props, one list for each of Menu, MenuItem, MenuLabel\./);
  const section = (name: string) => text.split(`\n\n${name}:\n`)[1].split("\n\n")[0];
  assert.match(section("Menu"), /^Size: xs sm md\* lg xl$/m);
  assert.match(section("MenuItem"), /^Size: xs sm\* md lg xl$/m);
  assert.match(section("MenuLabel"), /^Appearance: primary accent secondary\* /m);
  assert.match(await formatComponentProps({ slug: "avatar" }), /\n\nAvatarGroup:\n/);
});
