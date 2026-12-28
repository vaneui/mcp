#!/usr/bin/env node
// Builds resources/component-props.json from the built @vaneui/ui and the frontmatter of vaneui-web's pages.

import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join, resolve, basename } from "node:path";
import { readFile, readdir, access, writeFile, mkdir } from "node:fs/promises";
import type { ComponentPropRow } from "../src/tools.js";
import { classifyComponentDirPage, parsePropsTables, resolveThemeNode, type PropsTable } from "./component-pages.ts";

type KeyLists = Record<string, readonly string[] | undefined>;

interface VaneuiIndexModule {
  ComponentCategories?: KeyLists;
  ComponentKeys?: KeyLists;
  /** Renamed props, old name to new. Missing before the first rename. */
  DeprecatedKeys?: Record<string, string>;
  defaultTheme?: Record<string, unknown>;
}

interface PropCategoryDescription {
  name?: string;
  props?: Record<string, { description?: string } | undefined>;
}

interface VaneuiPropsModule {
  PropDescriptions?: Record<string, PropCategoryDescription | undefined>;
}

interface ComponentMd {
  slug: string;
  componentKey: string;
  srcPath: string;
  /** The page's `propsTables`; `undefined` when it has one table, for its componentKey. */
  tables?: PropsTable[];
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const PKG_ROOT = resolve(__dirname, "..");
const RESOURCES_DIR = join(PKG_ROOT, "resources");

const REPO_ROOT = process.env.VANEUI_PATH
  ? resolve(process.env.VANEUI_PATH)
  : resolve(PKG_ROOT, "..", "vaneui");
const WEB_ROOT = process.env.VANEUI_WEB_PATH
  ? resolve(process.env.VANEUI_WEB_PATH)
  : resolve(PKG_ROOT, "..", "vaneui-web");

const STRICT = process.argv.includes("--strict");

// Categories that vaneui.com documents once, on the common-props page.
async function readCommonCategories(webRoot: string): Promise<Set<string>> {
  const path = join(webRoot, "app", "docs", "commonCategories.ts");
  const text = await readFile(path, "utf8");
  const list = text.match(/new Set<[^>]*>\(\[([\s\S]*?)\]\)/);
  const keys = list ? [...list[1].matchAll(/['"]([A-Za-z0-9]+)['"]/g)].map((m) => m[1]) : [];
  if (keys.length === 0) {
    throw new Error(`no categories found in ${path}`);
  }
  return new Set(keys);
}

const COMPONENT_DIRS = [
  "basic-components",
  "form-components",
  "layout-components",
  "overlay-components",
  "typography-components",
];

async function pathExists(p: string): Promise<boolean> {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

function fail(msg: string): void {
  if (STRICT) {
    console.error(msg);
    process.exit(1);
  }
  console.warn(msg);
}

async function collectComponentMd(webRoot: string): Promise<ComponentMd[]> {
  const result: ComponentMd[] = [];
  const dataRoot = join(webRoot, "app", "docs", "data");
  for (const dir of COMPONENT_DIRS) {
    const full = join(dataRoot, dir);
    if (!(await pathExists(full))) continue;
    const entries = await readdir(full, { withFileTypes: true });
    for (const ent of entries) {
      // `_`-prefixed files are partials that pages include, not component pages.
      if (!ent.isFile() || !ent.name.endsWith(".md") || ent.name.startsWith("_")) continue;
      const srcPath = join(full, ent.name);
      const text = await readFile(srcPath, "utf8");
      const page = classifyComponentDirPage(text);
      const slug = basename(ent.name, ".md").toLowerCase();
      if (page.kind === "guide") {
        console.log(`[sync-component-props] ${dir}/${ent.name}: a guide without frontmatter, no props to extract`);
        continue;
      }
      if (page.kind === "missing-key") {
        fail(`[sync-component-props] ${dir}/${ent.name}: missing 'componentKey' frontmatter — skipping`);
        continue;
      }
      let tables: PropsTable[] | undefined;
      if (page.propsTables !== undefined) {
        try {
          tables = parsePropsTables(page.propsTables);
        } catch (err) {
          fail(`[sync-component-props] ${dir}/${ent.name}: ${err instanceof Error ? err.message : String(err)} — skipping`);
          continue;
        }
      }
      result.push({ slug, componentKey: page.componentKey, srcPath, tables });
    }
  }
  return result.sort((a, b) => a.slug.localeCompare(b.slug));
}

async function main(): Promise<void> {
  if (!(await pathExists(REPO_ROOT))) {
    fail(`[sync-component-props] vaneui not found at ${REPO_ROOT}. Pass VANEUI_PATH or check out vaneui as a sibling repo.`);
    return;
  }
  if (!(await pathExists(WEB_ROOT))) {
    fail(`[sync-component-props] vaneui-web not found at ${WEB_ROOT}. Pass VANEUI_WEB_PATH or check out vaneui-web as a sibling repo.`);
    return;
  }

  // Imports the dist file by path, so the script works without linking the package.
  const vaneuiEsm = join(REPO_ROOT, "dist", "esm", "index.mjs");
  const vaneuiPropsEsm = join(REPO_ROOT, "dist", "esm", "components", "ui", "props", "index.mjs");
  if (!(await pathExists(vaneuiEsm)) || !(await pathExists(vaneuiPropsEsm))) {
    fail(`[sync-component-props] vaneui dist not built. Expected ${vaneuiEsm} and ${vaneuiPropsEsm}. Run \`npm run build\` inside the vaneui repo first.`);
    return;
  }

  let mod: VaneuiIndexModule;
  let propsMod: VaneuiPropsModule;
  try {
    mod = await import(pathToFileURL(vaneuiEsm).href);
    propsMod = await import(pathToFileURL(vaneuiPropsEsm).href);
  } catch (err) {
    fail(`[sync-component-props] failed to import @vaneui/ui dist: ${err instanceof Error ? err.message : String(err)}`);
    return;
  }

  const ComponentCategories = mod.ComponentCategories;
  const ComponentKeys = mod.ComponentKeys;
  const defaultTheme = mod.defaultTheme;
  const oldNames = new Set(Object.keys(mod.DeprecatedKeys ?? {}));
  const PropDescriptions = propsMod.PropDescriptions;

  if (!ComponentCategories || !ComponentKeys || !defaultTheme || !PropDescriptions) {
    fail(`[sync-component-props] @vaneui/ui dist is missing one of: ComponentCategories, ComponentKeys, defaultTheme, PropDescriptions.`);
    return;
  }

  let commonCategories: Set<string>;
  try {
    commonCategories = await readCommonCategories(WEB_ROOT);
  } catch (err) {
    fail(`[sync-component-props] could not read the common categories: ${err instanceof Error ? err.message : String(err)}`);
    return;
  }

  const components = await collectComponentMd(WEB_ROOT);
  if (components.length === 0) {
    fail(`[sync-component-props] no component MD files found under vaneui-web.`);
    return;
  }

  const out: Record<string, ComponentPropRow[]> = {};
  let totalRows = 0;
  for (const { slug, componentKey, tables } of components) {
    if (!ComponentCategories[componentKey]) {
      fail(`[sync-component-props] ${slug}: componentKey '${componentKey}' not in ComponentCategories — skipping`);
      continue;
    }

    const rows: ComponentPropRow[] = [];
    let skip = false;
    for (const table of tables ?? [{ name: "", node: componentKey }]) {
      const node = resolveThemeNode(defaultTheme, table.node);
      if (!node) {
        fail(`[sync-component-props] ${slug}: '${table.node}' is not a theme node of @vaneui/ui — skipping`);
        skip = true;
        break;
      }
      for (const catKey of node.categories) {
        // ComponentKeys lists a renamed prop under both names: one row, for the new one
        const propKeys = (ComponentKeys[catKey] ?? []).filter((prop) => !oldNames.has(prop));
        const catMeta = PropDescriptions[catKey];
        const categoryName = catMeta?.name ?? catKey;
        const propDescs = catMeta?.props ?? {};
        const isCommon = commonCategories.has(catKey);
        for (const prop of propKeys) {
          const row: ComponentPropRow = {
            prop,
            category: categoryName,
            isDefault: node.defaults[prop] === true,
            description: propDescs[prop]?.description ?? "",
            isCommon,
          };
          if (tables) row.component = table.name;
          rows.push(row);
        }
      }
    }
    if (skip) continue;
    out[slug] = rows;
    totalRows += rows.length;
  }

  if (!(await pathExists(RESOURCES_DIR))) {
    await mkdir(RESOURCES_DIR, { recursive: true });
  }
  const outPath = join(RESOURCES_DIR, "component-props.json");
  await writeFile(outPath, JSON.stringify(out, null, 2) + "\n", "utf8");
  console.log(
    `[sync-component-props] wrote ${Object.keys(out).length} components / ${totalRows} prop rows to resources/component-props.json`,
  );
}

main().catch((err) => {
  console.error("sync-component-props failed:", err);
  process.exit(1);
});
