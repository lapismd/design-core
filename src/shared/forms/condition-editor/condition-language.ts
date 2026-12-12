/**
 * Headless, domain-free support for the workflow condition language: a cheap
 * lexer, a conservative syntax check, scope-aware completion and sample
 * generation. The host remains the authority; nothing here evaluates a
 * condition or rejects a construct it cannot disprove.
 */

/** Maximum condition source size in UTF-8 bytes. */
export const CONDITION_MAX_BYTES = 4096;

/** Identifier roots accepted at the start of a path. */
export const CONDITION_ROOTS = ["event", "vault", "run", "steps"] as const;

/** Callable functions and their arity (method-style adds the receiver). */
export const CONDITION_FUNCTIONS: Readonly<Record<string, number>> = {
  exists: 1,
  contains: 2,
  startsWith: 2,
  endsWith: 2,
};

const FUNCTION_SIGNATURES: Readonly<Record<string, string>> = {
  exists: "exists(value)",
  contains: "contains(haystack, needle)",
  startsWith: "startsWith(text, prefix)",
  endsWith: "endsWith(text, suffix)",
};

export type ConditionValueType =
  | "string"
  | "number"
  | "boolean"
  | "object"
  | "array";

/** A readable name the host exposes to conditions. */
export interface ConditionScopeNode {
  name: string;
  type?: ConditionValueType;
  description?: string;
  children?: readonly ConditionScopeNode[];
}

export type ConditionTokenType =
  | "string"
  | "number"
  | "literal"
  | "keyword"
  | "operator"
  | "punctuation"
  | "identifier"
  | "invalid";

export interface ConditionToken {
  type: ConditionTokenType;
  from: number;
  to: number;
  text: string;
  /** Set on an unterminated string. */
  unterminated?: boolean;
}

export interface ConditionDiagnostic {
  from: number;
  to: number;
  message: string;
  severity: "error" | "warning";
}

export interface ConditionLanguageOptions {
  roots?: readonly string[];
  functions?: Readonly<Record<string, number>>;
  /** Offer root completions even without a typed prefix (Ctrl-Space). */
  explicit?: boolean;
}

const LITERALS = new Set(["true", "false", "null"]);
const OPERATORS = ["==", "!=", "<=", ">=", "&&", "||", "<", ">", "!", "+", "-"];

/** UTF-8 byte length of a source string. */
export function conditionByteLength(source: string): number {
  return new TextEncoder().encode(source).length;
}

/** Splits a source into tokens. Never throws; unknown input becomes `invalid`. */
export function lexCondition(source: string): ConditionToken[] {
  const tokens: ConditionToken[] = [];
  let i = 0;
  const push = (
    type: ConditionTokenType,
    from: number,
    to: number,
    extra?: Partial<ConditionToken>,
  ) => tokens.push({ type, from, to, text: source.slice(from, to), ...extra });
  while (i < source.length) {
    const ch = source[i]!;
    if (/\s/.test(ch)) {
      i++;
    } else if (ch === '"' || ch === "'") {
      let j = i + 1;
      let closed = false;
      while (j < source.length) {
        if (source[j] === "\\") j += 2;
        else if (source[j] === ch) {
          closed = true;
          j++;
          break;
        } else j++;
      }
      j = Math.min(j, source.length);
      push("string", i, j, closed ? {} : { unterminated: true });
      i = j;
    } else if (/[0-9]/.test(ch)) {
      const m = /^[0-9]+(?:\.[0-9]+)?/.exec(source.slice(i))!;
      push("number", i, i + m[0].length);
      i += m[0].length;
    } else if (/[A-Za-z_]/.test(ch)) {
      const m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(source.slice(i))!;
      const to = i + m[0].length;
      const afterDot = tokens[tokens.length - 1]?.text === ".";
      if (!afterDot && LITERALS.has(m[0])) push("literal", i, to);
      else if (!afterDot && m[0] === "in") push("keyword", i, to);
      else push("identifier", i, to);
      i = to;
    } else {
      const op = OPERATORS.find((o) => source.startsWith(o, i));
      if (op) {
        push("operator", i, i + op.length);
        i += op.length;
      } else if ("()[].,".includes(ch)) {
        push("punctuation", i, i + 1);
        i++;
      } else {
        push("invalid", i, i + 1);
        i++;
      }
    }
  }
  return tokens;
}

/** True when the identifier at `index` is a member (follows `.`). */
function isMember(tokens: ConditionToken[], index: number): boolean {
  const prev = tokens[index - 1];
  return prev?.text === "." && prev.type === "punctuation";
}

/** Counts top-level comma-separated arguments of the call opened at `open`. */
function callArguments(
  tokens: ConditionToken[],
  open: number,
): { count: number; close: number } {
  let depth = 0;
  let commas = 0;
  let sawAny = false;
  for (let i = open; i < tokens.length; i++) {
    const t = tokens[i]!;
    if (t.type !== "punctuation") {
      if (depth === 1) sawAny = true;
    } else if (t.text === "(" || t.text === "[") {
      if (depth === 1) sawAny = true;
      depth++;
    } else if (t.text === ")" || t.text === "]") {
      depth--;
      if (depth === 0) return { count: sawAny ? commas + 1 : 0, close: i };
    } else if (t.text === "," && depth === 1) commas++;
    else if (depth === 1) sawAny = true;
  }
  return { count: sawAny ? commas + 1 : 0, close: -1 };
}

/** Conservative syntax check. Returns an empty list for an empty source. */
export function diagnoseCondition(
  source: string,
  options: ConditionLanguageOptions = {},
): ConditionDiagnostic[] {
  const roots = new Set(options.roots ?? CONDITION_ROOTS);
  const functions = options.functions ?? CONDITION_FUNCTIONS;
  const diagnostics: ConditionDiagnostic[] = [];
  const error = (from: number, to: number, message: string) =>
    diagnostics.push({
      from,
      to: Math.max(to, from + 1),
      message,
      severity: "error",
    });

  const bytes = conditionByteLength(source);
  if (bytes > CONDITION_MAX_BYTES) {
    error(
      0,
      source.length,
      `Condition is ${bytes} bytes; the limit is ${CONDITION_MAX_BYTES}`,
    );
  }

  const tokens = lexCondition(source);
  const stack: ConditionToken[] = [];
  const pairs: Record<string, string> = { ")": "(", "]": "[" };
  tokens.forEach((token, index) => {
    if (token.type === "invalid") {
      error(token.from, token.to, `Unexpected character '${token.text}'`);
    } else if (token.type === "string" && token.unterminated) {
      error(token.from, token.to, "Unterminated string");
    } else if (token.type === "punctuation") {
      if (token.text === "(" || token.text === "[") stack.push(token);
      else if (token.text === ")" || token.text === "]") {
        const open = stack.pop();
        if (!open || open.text !== pairs[token.text]) {
          if (open) stack.push(open);
          error(token.from, token.to, `Unmatched '${token.text}'`);
        }
      }
    } else if (token.type === "identifier") {
      const next = tokens[index + 1];
      const calls = next?.text === "(" && next.type === "punctuation";
      const member = isMember(tokens, index);
      if (calls) {
        const arity = functions[token.text];
        if (arity === undefined) {
          error(token.from, token.to, `Unknown function '${token.text}'`);
        } else {
          const { count, close } = callArguments(tokens, index + 1);
          const expected = arity - (member ? 1 : 0);
          if (close >= 0 && count !== expected) {
            error(
              token.from,
              tokens[close]!.to,
              `${token.text}() takes ${expected} argument${expected === 1 ? "" : "s"}, got ${count}`,
            );
          }
        }
      } else if (!member && !roots.has(token.text)) {
        error(
          token.from,
          token.to,
          `Unknown identifier '${token.text}'; use ${[...roots].join(", ")}`,
        );
      }
    }
  });
  for (const open of stack)
    error(open.from, open.to, `Unclosed '${open.text}'`);

  const last = tokens[tokens.length - 1];
  if (
    last &&
    ((last.type === "operator" && last.text !== "!") ||
      (last.type === "keyword" && last.text === "in"))
  ) {
    error(last.from, last.to, `Expression ends with '${last.text}'`);
  }
  return diagnostics.sort((a, b) => a.from - b.from);
}

/**
 * The dotted path ending at `pos` with index groups removed, for example
 * `event.payload.na` -> `["event", "payload", "na"]`; null when `pos` does not
 * follow a path.
 */
export function pathBefore(source: string, pos: number): string[] | null {
  const head = source.slice(0, pos);
  const match =
    /(?:[A-Za-z_][A-Za-z0-9_]*(?:\[[^\]]*\])*\.)*[A-Za-z_][A-Za-z0-9_]*(?:\[[^\]]*\])*\.?[A-Za-z0-9_]*$/.exec(
      head,
    );
  if (!match) return null;
  return match[0].replace(/\[[^\]]*\]/g, "").split(".");
}

export interface ConditionCompletionOption {
  label: string;
  type: "variable" | "property" | "function" | "keyword" | "constant";
  detail?: string;
  info?: string;
  /** Text to insert when it differs from the label. */
  apply?: string;
}

export interface ConditionCompletionResult {
  from: number;
  options: ConditionCompletionOption[];
}

/** Finds the scope node for a dotted path, or undefined when unknown. */
export function resolveScope(
  scope: readonly ConditionScopeNode[] | undefined,
  path: readonly string[],
): ConditionScopeNode | undefined {
  let level = scope;
  let node: ConditionScopeNode | undefined;
  for (const segment of path) {
    node = level?.find((child) => child.name === segment);
    if (!node) return undefined;
    level = node.children;
  }
  return node;
}

function scopeOption(
  node: ConditionScopeNode,
  type: "variable" | "property",
): ConditionCompletionOption {
  return {
    label: node.name,
    type,
    ...(node.type ? { detail: node.type } : {}),
    ...(node.description ? { info: node.description } : {}),
  };
}

function functionOption(name: string): ConditionCompletionOption {
  return {
    label: name,
    type: "function",
    detail: FUNCTION_SIGNATURES[name] ?? `${name}()`,
    apply: `${name}(`,
  };
}

/** Completions at `pos`, or null when none apply (inside a string, etc.). */
export function conditionCompletions(
  source: string,
  pos: number,
  scope: readonly ConditionScopeNode[] | undefined,
  options: ConditionLanguageOptions = {},
): ConditionCompletionResult | null {
  const roots = options.roots ?? CONDITION_ROOTS;
  const functions = options.functions ?? CONDITION_FUNCTIONS;
  const inString = lexCondition(source).some(
    (t) =>
      t.type === "string" && pos > t.from && (pos < t.to || t.unterminated),
  );
  if (inString) return null;
  const word = /[A-Za-z0-9_]*$/.exec(source.slice(0, pos))![0];
  const from = pos - word.length;
  const path = pathBefore(source, pos);
  if (!path || path.length === 1) {
    if (word === "" && !options.explicit) return null;
    return {
      from,
      options: [
        ...roots.map((root) => {
          const node = scope?.find((n) => n.name === root);
          return node
            ? scopeOption(node, "variable")
            : { label: root, type: "variable" as const };
        }),
        ...Object.keys(functions).map(functionOption),
        ...["true", "false", "null"].map((label) => ({
          label,
          type: "constant" as const,
        })),
        { label: "in", type: "keyword" as const, detail: "membership" },
      ],
    };
  }
  const parent = resolveScope(scope, path.slice(0, -1));
  const members = (parent?.children ?? []).map((n) =>
    scopeOption(n, "property"),
  );
  const methods = Object.keys(functions)
    .filter((name) => functions[name]! >= 1)
    .map(functionOption);
  return { from, options: [...members, ...methods] };
}

/** Resolves the scope node of the identifier at `pos` for hover. */
export function describeAt(
  source: string,
  pos: number,
  scope: readonly ConditionScopeNode[] | undefined,
): { from: number; to: number; path: string; node: ConditionScopeNode } | null {
  const tokens = lexCondition(source);
  const index = tokens.findIndex(
    (t) => t.type === "identifier" && pos >= t.from && pos <= t.to,
  );
  if (index < 0) return null;
  const path = [tokens[index]!.text];
  let i = index;
  for (;;) {
    if (tokens[i - 1]?.text !== ".") break;
    let j = i - 2;
    while (tokens[j]?.text === "]") {
      let depth = 0;
      for (; j >= 0; j--) {
        if (tokens[j]!.text === "]") depth++;
        else if (tokens[j]!.text === "[" && --depth === 0) break;
      }
      j--;
    }
    if (tokens[j]?.type !== "identifier") break;
    path.unshift(tokens[j]!.text);
    i = j;
  }
  const node = resolveScope(scope, path);
  if (!node) return null;
  return {
    from: tokens[index]!.from,
    to: tokens[index]!.to,
    path: path.join("."),
    node,
  };
}

/** Per-name schema used to generate a default test sample. */
export type ConditionSampleSchema = Record<string, { type: string }>;

/** Generates default sample JSON text from a `name -> {type}` schema. Dotted names nest. */
export function sampleFromSchema(
  schema: ConditionSampleSchema | undefined,
): string {
  const root: Record<string, unknown> = {};
  for (const [name, { type }] of Object.entries(schema ?? {})) {
    const segments = name.split(".");
    let cursor = root;
    segments.forEach((segment, i) => {
      if (i === segments.length - 1) {
        cursor[segment] = defaultFor(type);
        return;
      }
      const next = cursor[segment];
      if (next && typeof next === "object") {
        cursor = next as Record<string, unknown>;
      } else {
        const created: Record<string, unknown> = {};
        cursor[segment] = created;
        cursor = created;
      }
    });
  }
  return JSON.stringify(root, null, 2);
}

function defaultFor(type: string): unknown {
  switch (type) {
    case "number":
      return 0;
    case "boolean":
      return false;
    case "array":
      return [];
    case "object":
      return {};
    default:
      return "";
  }
}
