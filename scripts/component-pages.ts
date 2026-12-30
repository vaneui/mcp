// A page with frontmatter but no `componentKey` is reported; a page without frontmatter is a guide.

/** Reads only the simple `key: value` lines that the docs pages use. */
export function parseFrontmatter(text: string): Record<string, string> {
  if (!text.startsWith("---")) return {};
  const end = text.indexOf("\n---", 3);
  if (end === -1) return {};
  const block = text.slice(3, end).trim();
  const out: Record<string, string> = {};
  for (const line of block.split(/\r?\n/)) {
    const m = line.match(/^([a-zA-Z0-9_-]+)\s*:\s*(.*?)\s*$/);
    if (!m) continue;
    let value = m[2];
    // Strip surrounding quotes if any.
    if (
      (value.startsWith("'") && value.endsWith("'")) ||
      (value.startsWith('"') && value.endsWith('"'))
    ) {
      value = value.slice(1, -1);
    }
    out[m[1]] = value;
  }
  return out;
}

export type ComponentDirPage =
  | { kind: "component"; componentKey: string; propsTables?: string }
  | { kind: "guide" }
  | { kind: "missing-key" };

/** What a Markdown page found in a component directory is, read from its frontmatter. */
export function classifyComponentDirPage(text: string): ComponentDirPage {
  const frontmatter = parseFrontmatter(text);
  if (frontmatter.componentKey) {
    const { componentKey, propsTables } = frontmatter;
    return propsTables === undefined ? { kind: "component", componentKey } : { kind: "component", componentKey, propsTables };
  }
  return Object.keys(frontmatter).length === 0 ? { kind: "guide" } : { kind: "missing-key" };
}

/** One props table of a docs page: the component as exported, and the theme node its rows come from. */
export interface PropsTable {
  /** The component the table is for, as exported: `MenuItem`. */
  name: string;
  /** A component key (`button`) or a dotted path to one part (`menu.item`). */
  node: string;
}

// A component (`MenuItem`) or a run named in words (`Grid2 to Grid6`), as the docs site reads it.
const TABLE_NAME = /^[A-Za-z]\w*(?: [A-Za-z]\w*)*$/;
const TABLE_NODE = /^[A-Za-z]\w*(\.[A-Za-z]\w*)*$/;

/** Parses `Name=theme.node` entries separated by commas, such as `Menu=menu.popup, MenuItem=menu.item`. */
export function parsePropsTables(value: string): PropsTable[] {
  const tables = value
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const [name, node, ...rest] = entry.split("=").map((part) => part.trim());
      if (rest.length > 0 || !TABLE_NAME.test(name) || !TABLE_NODE.test(node ?? "")) {
        throw new Error(`propsTables entry "${entry}" is not "Name=theme.node"`);
      }
      return { name, node };
    });
  const names = new Set<string>();
  for (const { name } of tables) {
    if (names.has(name)) throw new Error(`two props tables are named "${name}"`);
    names.add(name);
  }
  return tables;
}

/** What a props table reads from a theme node: the element's defaults and the prop categories it takes. */
export interface ThemeNode {
  defaults: Record<string, unknown>;
  categories: readonly string[];
}

function isThemeNode(value: unknown): value is ThemeNode {
  if (!value || typeof value !== "object") return false;
  const { defaults, categories } = value as { defaults?: unknown; categories?: unknown };
  return Boolean(defaults) && typeof defaults === "object" && Array.isArray(categories);
}

/** In the order the docs site tries them (vaneui-web app/docs/propTableRows.ts). */
const ROOT_PARTS = ["main", "content", "root", "popup", "input"] as const;

/** Resolves a component key (`badge`) or a dotted path to one part (`menu.item`), as the docs site does. */
export function resolveThemeNode(defaultTheme: Record<string, unknown>, path: string): ThemeNode | undefined {
  let value: unknown = defaultTheme;
  for (const segment of path.split(".")) {
    value = value && typeof value === "object" && Object.hasOwn(value, segment)
      ? (value as Record<string, unknown>)[segment]
      : undefined;
  }
  if (isThemeNode(value)) return value;
  if (value && typeof value === "object") {
    const parts = value as Record<string, unknown>;
    for (const part of ROOT_PARTS) {
      if (Object.hasOwn(parts, part) && isThemeNode(parts[part])) return parts[part];
    }
  }
  return undefined;
}
