<script lang="ts">
  import { tick, untrack } from "svelte";
  import RotateCcw from "@lucide/svelte/icons/rotate-ccw";
  import ListFilter from "@lucide/svelte/icons/list-filter";
  import { Button } from "../../shadcn/button/index.js";
  import ConditionGroup from "./ConditionGroup.svelte";
  import {
    conditionsToEntries,
    entriesToConditions,
    type ConditionGroupTree,
    type ConditionMatch,
    type ConditionTree,
  } from "./condition-compose.js";
  import type {
    ConditionGroupNode,
    ConditionListContext,
    ConditionNode,
    ConditionRowEditorProps,
  } from "./condition-list-types.js";
  import "./condition-editor.css";

  let {
    value = $bindable([]),
    onchange,
    disabled = false,
    id,
    ariaLabel = "Conditions",
    rowLabel = "Condition",
    addLabel = "Add condition",
    addGroupLabel = "Add group",
    resetLabel = "Reset",
    /** Heading shown with the count; the header is hidden when empty. */
    title = "Conditions",
    /** Label before the first row of a group. */
    firstJoin = "if",
    /** Label before later rows, by how the group combines them. */
    joins = { all: "and", any: "or", none: "nor" },
    matchLabels = {
      all: "All of the following are true",
      any: "Any of the following are true",
      none: "None of the following are true",
    },
    emptyText = "No conditions. The workflow always runs.",
    onreset,
    ...editorProps
  }: ConditionRowEditorProps & {
    /**
     * Ordered `when` entries; every entry must hold. Groups and the any/none
     * modes are written as parenthesised expressions inside the entries.
     */
    value?: string[];
    /** Called with the complete updated array after every edit. */
    onchange?: (value: string[]) => void;
    id?: string;
    /** Accessible name for the whole list. */
    ariaLabel?: string;
    /** Prefix for each row name; rows are named `<rowLabel> <n>`. */
    rowLabel?: string;
    addLabel?: string;
    addGroupLabel?: string;
    resetLabel?: string;
    title?: string;
    firstJoin?: string;
    joins?: Record<ConditionMatch, string>;
    matchLabels?: Record<ConditionMatch, string>;
    emptyText?: string;
    /** Called after the list was reset to no conditions. */
    onreset?: () => void;
  } = $props();

  const generatedId = $props.id();
  const baseId = $derived(id ?? `condition-list-${generatedId}`);

  let counter = 0;
  const nextId = () => `row-${counter++}`;
  const withIds = (node: ConditionTree): ConditionNode =>
    node.kind === "condition"
      ? { id: nextId(), kind: "condition", text: node.text }
      : {
          id: nextId(),
          kind: "group",
          match: node.match,
          children: node.children.map(withIds),
        };
  const strip = (node: ConditionNode): ConditionTree =>
    node.kind === "condition"
      ? { kind: "condition", text: node.text }
      : {
          kind: "group",
          match: node.match,
          children: node.children.map(strip),
        };

  let root = $state<ConditionGroupNode>({
    id: "root",
    kind: "group",
    match: "all",
    children: [],
  });
  let emitted: string | null = null;

  // Rebuild the tree only for a value this component did not just emit.
  $effect(() => {
    const text = JSON.stringify(value);
    if (text === emitted) return;
    untrack(() => {
      root = {
        ...(withIds(entriesToConditions(value)) as ConditionGroupNode),
        id: "root",
      };
    });
  });

  function commit() {
    if (disabled) return;
    const entries = conditionsToEntries(strip(root) as ConditionGroupTree);
    emitted = JSON.stringify(entries);
    value = entries;
    onchange?.(entries);
  }

  const order = $derived.by(() => {
    const numbers = new Map<string, number>();
    const visit = (node: ConditionNode) => {
      if (node.kind === "condition") numbers.set(node.id, numbers.size + 1);
      else node.children.forEach(visit);
    };
    visit(root);
    return numbers;
  });
  const count = $derived(
    (function filled(node: ConditionNode): number {
      return node.kind === "condition"
        ? node.text.trim()
          ? 1
          : 0
        : node.children.reduce((sum, child) => sum + filled(child), 0);
    })(root),
  );

  let host = $state<HTMLElement | null>(null);

  const ctx: ConditionListContext = {
    get disabled() {
      return disabled;
    },
    get baseId() {
      return baseId;
    },
    get rowLabel() {
      return rowLabel;
    },
    get firstJoin() {
      return firstJoin;
    },
    get joins() {
      return joins;
    },
    get matchLabels() {
      return matchLabels;
    },
    get addLabel() {
      return addLabel;
    },
    get addGroupLabel() {
      return addGroupLabel;
    },
    get editorProps() {
      return editorProps;
    },
    number: (rowId) => order.get(rowId) ?? 0,
    edit(node, text) {
      if (node.kind !== "condition") return;
      node.text = text;
      commit();
    },
    remove(group, rowId) {
      group.children = group.children.filter((child) => child.id !== rowId);
      commit();
    },
    move(group, index, by) {
      const target = index + by;
      if (target < 0 || target >= group.children.length) return;
      const next = [...group.children];
      [next[index], next[target]] = [next[target]!, next[index]!];
      group.children = next;
      commit();
    },
    add(group, kind) {
      const row: ConditionNode =
        kind === "condition"
          ? { id: nextId(), kind: "condition", text: "" }
          : {
              id: nextId(),
              kind: "group",
              match: "all",
              children: [{ id: nextId(), kind: "condition", text: "" }],
            };
      group.children = [...group.children, row];
      commit();
      void tick().then(() =>
        host
          ?.querySelector<HTMLElement>(
            `[data-row-id="${row.id}"] [role="searchbox"]`,
          )
          ?.focus(),
      );
    },
    setMatch(group, match) {
      group.match = match;
      commit();
    },
  };

  function reset() {
    if (disabled) return;
    root = { id: "root", kind: "group", match: "all", children: [] };
    commit();
    onreset?.();
  }
</script>

<div
  bind:this={host}
  class="ui-condition-list"
  data-ui-component="condition-list"
  id={baseId}
  role="group"
  aria-label={ariaLabel}
>
  {#if title}
    <div data-ui-part="header">
      <strong
        ><ListFilter aria-hidden="true" />{title}
        <span data-ui-part="count">{count}</span></strong
      >
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        disabled={disabled || root.children.length === 0}
        aria-label={resetLabel}
        title={resetLabel}
        onclick={reset}><RotateCcw aria-hidden="true" /></Button
      >
    </div>
  {/if}
  {#if root.children.length === 0}
    <p data-ui-part="empty">{emptyText}</p>
  {/if}
  <ConditionGroup {ctx} group={root} />
</div>
