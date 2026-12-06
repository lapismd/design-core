import { SearchQuery } from "@codemirror/search";
import { expect, it } from "vitest";
import {
  searchReplacement,
  transcriptSearchMatches,
} from "./transcript-search.js";

const blocks = [
  { id: "one", text: "Alpha beta Alpha" },
  { id: "two", text: "The alphabet is next." },
];

it("finds matches across readers in document order", () => {
  const matches = transcriptSearchMatches(
    blocks,
    new SearchQuery({ search: "alpha" }),
  );
  expect(matches).toEqual([
    { blockId: "one", from: 0, to: 5 },
    { blockId: "one", from: 11, to: 16 },
    { blockId: "two", from: 4, to: 9 },
  ]);
});

it("honours case, whole-word and regular-expression queries", () => {
  expect(
    transcriptSearchMatches(
      blocks,
      new SearchQuery({ search: "alpha", caseSensitive: true }),
    ),
  ).toEqual([{ blockId: "two", from: 4, to: 9 }]);
  expect(
    transcriptSearchMatches(
      blocks,
      new SearchQuery({ search: "alpha", wholeWord: true }),
    ),
  ).toEqual([
    { blockId: "one", from: 0, to: 5 },
    { blockId: "one", from: 11, to: 16 },
  ]);
  expect(
    transcriptSearchMatches(
      blocks,
      new SearchQuery({ search: "b.ta", regexp: true }),
    ),
  ).toEqual([{ blockId: "one", from: 6, to: 10 }]);
  expect(
    transcriptSearchMatches(
      blocks,
      new SearchQuery({ search: "(", regexp: true }),
    ),
  ).toEqual([]);
});

it("builds plain and regular-expression replacements", () => {
  const plain = new SearchQuery({ search: "beta", replace: "line" });
  expect(searchReplacement(plain, "beta")).toBe("line");
  const pattern = new SearchQuery({
    search: "(\\w+) beta",
    replace: "$1 line",
    regexp: true,
  });
  expect(searchReplacement(pattern, "Alpha beta")).toBe("Alpha line");
});
