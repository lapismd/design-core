import { describe, expect, it } from "vitest";
import {
  CONDITION_MAX_BYTES,
  conditionCompletions,
  describeAt,
  diagnoseCondition,
  lexCondition,
  pathBefore,
  sampleFromSchema,
  type ConditionScopeNode,
} from "./condition-language.js";

const scope: ConditionScopeNode[] = [
  {
    name: "event",
    type: "object",
    description: "The triggering event",
    children: [
      { name: "kind", type: "string" },
      {
        name: "payload",
        type: "object",
        children: [
          { name: "path", type: "string", description: "Changed file" },
          { name: "tags", type: "array" },
        ],
      },
    ],
  },
];
const messages = (source: string) =>
  diagnoseCondition(source).map((d) => d.message);

describe("lexCondition", () => {
  it("classifies every token family", () => {
    const tokens = lexCondition(
      `event.payload.n >= 10 && !exists(run.id) || 'a' in ["b"] == null`,
    );
    const types = new Set(tokens.map((t) => t.type));
    expect([...types].sort()).toEqual(
      [
        "identifier",
        "keyword",
        "literal",
        "number",
        "operator",
        "punctuation",
        "string",
      ].sort(),
    );
    expect(tokens.find((t) => t.text === "in")?.type).toBe("keyword");
  });
  it("treats a word after a dot as a member, not a keyword or literal", () => {
    const tokens = lexCondition("event.in == event.true");
    expect(tokens.filter((t) => t.type === "keyword")).toHaveLength(0);
    expect(tokens.filter((t) => t.type === "literal")).toHaveLength(0);
  });
  it("marks unterminated strings and honours escapes", () => {
    expect(lexCondition(`"abc`)[0]).toMatchObject({ unterminated: true });
    expect(lexCondition(`"a\\"b"`)[0]).toMatchObject({ text: `"a\\"b"` });
    expect(lexCondition("a = b").some((t) => t.type === "invalid")).toBe(true);
  });
});

describe("diagnoseCondition", () => {
  it("accepts valid and empty sources", () => {
    expect(messages("")).toEqual([]);
    expect(messages(`event.payload.path == "a.md" && true`)).toEqual([]);
    expect(messages(`event.tags[0] in event.list`)).toEqual([]);
    expect(messages(`event.payload.path.startsWith("a")`)).toEqual([]);
    expect(messages(`steps[0].ok && -1 < 2 + 3 - 1`)).toEqual([]);
    expect(messages(`vault.x == 'it''s'`)).toEqual([]);
  });
  it("reports unbalanced parentheses, brackets and quotes", () => {
    expect(messages("(event.a == 1")).toEqual(["Unclosed '('"]);
    expect(messages("event.a == 1)")).toEqual(["Unmatched ')'"]);
    expect(messages("event.a[0")).toEqual(["Unclosed '['"]);
    expect(messages(`event.a == "x`)).toEqual(["Unterminated string"]);
  });
  it("reports unknown roots, functions and unexpected characters", () => {
    expect(messages("foo.bar == 1")[0]).toMatch(/Unknown identifier 'foo'/);
    expect(messages("nope(event.a)")).toEqual(["Unknown function 'nope'"]);
    expect(messages("event.a.nope(1)")).toEqual(["Unknown function 'nope'"]);
    expect(messages("event.a = 1")).toEqual(["Unexpected character '='"]);
  });
  it("checks function arity for function and method style", () => {
    expect(messages("exists()")).toEqual(["exists() takes 1 argument, got 0"]);
    expect(messages("contains(event.a)")).toEqual([
      "contains() takes 2 arguments, got 1",
    ]);
    expect(messages(`event.a.contains("x")`)).toEqual([]);
    expect(messages(`event.a.contains()`)).toEqual([
      "contains() takes 1 argument, got 0",
    ]);
    expect(messages(`startsWith(event.a, "x")`)).toEqual([]);
    expect(messages(`startsWith(f(event.a, 1), "x")`)).toEqual([
      "Unknown function 'f'",
    ]);
  });
  it("reports a trailing operator and oversized sources", () => {
    expect(messages("event.a ==")).toEqual(["Expression ends with '=='"]);
    expect(messages("event.a in")).toEqual(["Expression ends with 'in'"]);
    expect(messages("!")).toEqual([]);
    const big = `event.a == "${"é".repeat(CONDITION_MAX_BYTES / 2)}"`;
    expect(messages(big)[0]).toMatch(/bytes; the limit is 4096/);
    expect(
      messages(`event.a == "${"a".repeat(CONDITION_MAX_BYTES - 20)}"`),
    ).toEqual([]);
  });
  it("gives every diagnostic a non-empty range", () => {
    for (const d of diagnoseCondition("(foo =="))
      expect(d.to).toBeGreaterThan(d.from);
  });
});

describe("completion", () => {
  it("offers roots, functions and keywords for a typed prefix", () => {
    const result = conditionCompletions("ev", 2, scope)!;
    expect(result.from).toBe(0);
    const labels = result.options.map((o) => o.label);
    expect(labels).toEqual(
      expect.arrayContaining([
        "event",
        "vault",
        "run",
        "steps",
        "exists",
        "in",
        "true",
        "null",
      ]),
    );
    expect(result.options.find((o) => o.label === "event")?.info).toBe(
      "The triggering event",
    );
  });
  it("offers scope members after a dot, plus method functions", () => {
    const result = conditionCompletions("event.payload.", 14, scope)!;
    expect(result.from).toBe(14);
    const labels = result.options.map((o) => o.label);
    expect(labels).toEqual(
      expect.arrayContaining(["path", "tags", "contains"]),
    );
    expect(labels).not.toContain("kind");
    expect(conditionCompletions("event.payload.pa", 16, scope)!.from).toBe(14);
    expect(result.options.find((o) => o.label === "path")).toMatchObject({
      detail: "string",
      info: "Changed file",
    });
  });
  it("resolves paths through index groups", () => {
    expect(pathBefore("event.tags[0].", 14)).toEqual(["event", "tags", ""]);
  });
  it("stays quiet inside strings and without a prefix unless explicit", () => {
    expect(conditionCompletions(`event.a == "ev`, 14, scope)).toBeNull();
    expect(conditionCompletions("event.a == ", 11, scope)).toBeNull();
    expect(
      conditionCompletions("event.a == ", 11, scope, { explicit: true }),
    ).not.toBeNull();
  });
  it("describes the hovered scope node", () => {
    const hit = describeAt("event.payload.path == 1", 16, scope)!;
    expect(hit.path).toBe("event.payload.path");
    expect(hit.node.description).toBe("Changed file");
    expect(describeAt("event.nope", 8, scope)).toBeNull();
  });
});

describe("sampleFromSchema", () => {
  it("builds nested default JSON", () => {
    const text = sampleFromSchema({
      "payload.path": { type: "string" },
      "payload.size": { type: "number" },
      draft: { type: "boolean" },
      tags: { type: "array" },
    });
    expect(JSON.parse(text)).toEqual({
      payload: { path: "", size: 0 },
      draft: false,
      tags: [],
    });
    expect(sampleFromSchema(undefined)).toBe("{}");
  });
});
