/** How a group combines its children, as in the Filter Builder. */
export type ConditionMatch = "all" | "any" | "none";

/** A condition source or a nested group, without UI identity. */
export type ConditionTree =
  | { kind: "condition"; text: string }
  | { kind: "group"; match: ConditionMatch; children: ConditionTree[] };

export type ConditionGroupTree = Extract<ConditionTree, { kind: "group" }>;

type Operator = "||" | "&&";

/** Splits `text` at top-level `operator`, ignoring quotes and nesting. */
function split(text: string, operator: Operator): string[] | undefined {
  const parts: string[] = [];
  const mark = operator[0]!;
  let depth = 0;
  let quote = "";
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i]!;
    if (quote) {
      if (c === "\\") i++;
      else if (c === quote) quote = "";
    } else if (c === "'" || c === '"') quote = c;
    else if (c === "(" || c === "[") depth++;
    else if (c === ")" || c === "]") {
      depth--;
      if (depth < 0) return undefined;
    } else if (depth === 0 && c === mark && text[i + 1] === mark) {
      parts.push(text.slice(start, i));
      start = i + 2;
      i++;
    }
  }
  if (quote || depth !== 0) return undefined;
  parts.push(text.slice(start));
  return parts;
}

/** The inside of `( … )` when the whole text is one balanced group. */
function unwrap(text: string): string | undefined {
  const t = text.trim();
  if (!t.startsWith("(") || !t.endsWith(")")) return undefined;
  let depth = 0;
  let quote = "";
  for (let i = 0; i < t.length; i++) {
    const c = t[i]!;
    if (quote) {
      if (c === "\\") i++;
      else if (c === quote) quote = "";
    } else if (c === "'" || c === '"') quote = c;
    else if (c === "(") depth++;
    else if (c === ")") {
      depth--;
      if (depth === 0 && i < t.length - 1) return undefined;
    }
  }
  return depth === 0 ? t.slice(1, -1).trim() : undefined;
}

/** The expression for a node, or an empty string when nothing is set. */
export function serializeCondition(node: ConditionTree): string {
  if (node.kind === "condition") return node.text.trim();
  const kids = node.children.map(serializeCondition).filter(Boolean);
  if (kids.length === 0) return "";
  const join = (operator: Operator) =>
    kids.length === 1
      ? kids[0]!
      : kids.map((kid) => `(${kid})`).join(` ${operator} `);
  if (node.match === "all") return join("&&");
  if (node.match === "any") return join("||");
  return `!(${join("||")})`;
}

/**
 * The `when` entries (all must hold) for a root group. An `all` root keeps one
 * entry per child; `any` and `none` roots become a single expression.
 */
export function conditionsToEntries(root: ConditionGroupTree): string[] {
  if (root.match !== "all") return [serializeCondition(root)].filter(Boolean);
  return root.children.map(serializeCondition).filter(Boolean);
}

function parseNode(source: string): ConditionTree {
  const text = source.trim();
  if (text.startsWith("!")) {
    const inner = unwrap(text.slice(1));
    if (inner !== undefined) {
      const parts = split(inner, "||");
      const wrapped = parts?.map(unwrap);
      const kids =
        wrapped && wrapped.length > 1 && wrapped.every((p) => p !== undefined)
          ? (wrapped as string[])
          : [inner];
      return { kind: "group", match: "none", children: kids.map(parseNode) };
    }
  }
  for (const [operator, match] of [
    ["||", "any"],
    ["&&", "all"],
  ] as const) {
    const parts = split(text, operator);
    const wrapped = parts?.map(unwrap);
    if (wrapped && wrapped.length > 1 && wrapped.every((p) => p !== undefined))
      return {
        kind: "group",
        match,
        children: (wrapped as string[]).map(parseNode),
      };
  }
  return { kind: "condition", text };
}

/**
 * Reads `when` entries written by {@link conditionsToEntries} back into a root
 * group. Entries it does not recognise stay plain conditions under `all`.
 */
export function entriesToConditions(
  entries: readonly string[],
): ConditionGroupTree {
  const list = entries.map((entry) => entry.trim()).filter(Boolean);
  if (list.length === 1) {
    const node = parseNode(list[0]!);
    if (node.kind === "group") return node;
  }
  return { kind: "group", match: "all", children: list.map(parseNode) };
}
