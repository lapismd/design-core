import { SearchQuery } from "@codemirror/search";
import { EditorState } from "@codemirror/state";

export interface TranscriptSearchMatch {
  blockId: string;
  from: number;
  to: number;
}

/** Matches in document order. An empty or invalid query matches nothing. */
export function transcriptSearchMatches(
  blocks: readonly { id: string; text: string }[],
  query: SearchQuery,
): TranscriptSearchMatch[] {
  if (!query.valid) return [];
  const matches: TranscriptSearchMatch[] = [];
  for (const block of blocks) {
    const cursor = query.getCursor(EditorState.create({ doc: block.text }).doc);
    for (let next = cursor.next(); !next.done; next = cursor.next()) {
      matches.push({
        blockId: block.id,
        from: next.value.from,
        to: next.value.to,
      });
    }
  }
  return matches;
}

/** Replacement text for one match, including regular-expression substitutions. */
export function searchReplacement(query: SearchQuery, matched: string): string {
  const replacement = query.literal
    ? query.replace
    : query.replace.replace(/\\([nrt\\])/g, (_match, escape: string) =>
        escape === "n"
          ? "\n"
          : escape === "r"
            ? "\r"
            : escape === "t"
              ? "\t"
              : "\\",
      );
  if (!query.regexp) return replacement;
  const flags = query.caseSensitive ? "" : "i";
  return matched.replace(new RegExp(query.search, flags), replacement);
}
