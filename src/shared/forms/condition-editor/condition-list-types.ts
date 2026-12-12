import type { ComponentProps } from "svelte";
import type { ConditionMatch } from "./condition-compose.js";
import type ConditionEditor from "./ConditionEditor.svelte";

export type ConditionNode =
  | { id: string; kind: "condition"; text: string }
  | {
      id: string;
      kind: "group";
      match: ConditionMatch;
      children: ConditionNode[];
    };

export type ConditionGroupNode = Extract<ConditionNode, { kind: "group" }>;

export type ConditionRowEditorProps = Omit<
  ComponentProps<typeof ConditionEditor>,
  "value" | "onchange" | "id" | "ariaLabel"
>;

/** What the recursive group needs from the list that owns the tree. */
export interface ConditionListContext {
  readonly disabled: boolean;
  readonly baseId: string;
  readonly rowLabel: string;
  readonly firstJoin: string;
  readonly joins: Record<ConditionMatch, string>;
  readonly matchLabels: Record<ConditionMatch, string>;
  readonly addLabel: string;
  readonly addGroupLabel: string;
  readonly editorProps: ConditionRowEditorProps;
  number(id: string): number;
  edit(node: ConditionNode, text: string): void;
  remove(group: ConditionGroupNode, id: string): void;
  move(group: ConditionGroupNode, index: number, by: -1 | 1): void;
  add(group: ConditionGroupNode, kind: "condition" | "group"): void;
  setMatch(group: ConditionGroupNode, match: ConditionMatch): void;
}
