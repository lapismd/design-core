import { describe, expect, it } from "vitest";
import {
  conditionsToEntries,
  entriesToConditions,
  serializeCondition,
  type ConditionGroupTree,
  type ConditionTree,
} from "./condition-compose.js";

const c = (text: string): ConditionTree => ({ kind: "condition", text });
const g = (
  match: ConditionGroupTree["match"],
  ...children: ConditionTree[]
): ConditionGroupTree => ({ kind: "group", match, children });

describe("conditionsToEntries", () => {
  it("keeps one entry per child under all and skips empty ones", () => {
    expect(
      conditionsToEntries(
        g("all", c('event.kind == "push"'), c(" "), c("run.ok")),
      ),
    ).toEqual(['event.kind == "push"', "run.ok"]);
  });

  it("writes any and none roots as one expression", () => {
    expect(conditionsToEntries(g("any", c("a"), c("b")))).toEqual([
      "(a) || (b)",
    ]);
    expect(conditionsToEntries(g("none", c("a"), c("b")))).toEqual([
      "!((a) || (b))",
    ]);
    expect(conditionsToEntries(g("any", c("a")))).toEqual(["a"]);
    expect(conditionsToEntries(g("none", c("a")))).toEqual(["!(a)"]);
    expect(conditionsToEntries(g("any"))).toEqual([]);
  });

  it("nests groups", () => {
    expect(serializeCondition(g("all", c("a"), g("any", c("b"), c("c"))))).toBe(
      "(a) && ((b) || (c))",
    );
  });
});

describe("entriesToConditions", () => {
  const trees: ConditionGroupTree[] = [
    g("all", c('event.kind == "a || b"'), c("contains(event.tags, 'x(')")),
    g("any", c("a"), c("b"), c("c")),
    g("none", c("a"), c("b")),
    g("all", c("a"), g("any", c("b"), g("none", c("c"), c("d")))),
    g("any", c("a"), g("all", c("b"), c("c"))),
  ];

  it.each(trees)("round trips through entries", (tree) => {
    expect(entriesToConditions(conditionsToEntries(tree))).toEqual(tree);
  });

  it("keeps unrecognised entries as plain conditions", () => {
    expect(entriesToConditions(["a || b", "run.ok"])).toEqual(
      g("all", c("a || b"), c("run.ok")),
    );
    expect(entriesToConditions([])).toEqual(g("all"));
  });

  it("does not split inside nesting or quotes", () => {
    expect(entriesToConditions(["((a) || (b))"])).toEqual(
      g("all", c("((a) || (b))")),
    );
  });
});
