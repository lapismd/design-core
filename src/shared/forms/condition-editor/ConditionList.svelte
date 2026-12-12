<script lang="ts">
  import { tick } from "svelte";
  import ArrowDown from "@lucide/svelte/icons/arrow-down";
  import ArrowUp from "@lucide/svelte/icons/arrow-up";
  import Plus from "@lucide/svelte/icons/plus";
  import ListFilter from "@lucide/svelte/icons/list-filter";
  import Trash2 from "@lucide/svelte/icons/trash-2";
  import { Button } from "../../shadcn/button/index.js";
  import ConditionEditor from "./ConditionEditor.svelte";
  import "./condition-editor.css";

  type EditorProps = Omit<
    import("svelte").ComponentProps<typeof ConditionEditor>,
    "value" | "onchange" | "id" | "ariaLabel"
  >;

  let {
    value = $bindable([]),
    onchange,
    disabled = false,
    id,
    ariaLabel = "Conditions",
    rowLabel = "Condition",
    addLabel = "Add condition",
    /** Heading shown with the count; hidden when empty text. */
    title = "Conditions",
    /** Label before the first row. */
    firstJoin = "if",
    /** Label before every later row; all rows must hold. */
    join = "and",
    emptyText = "No conditions. The workflow always runs.",
    ...editorProps
  }: EditorProps & {
    /** Ordered condition sources; all must hold. */
    value?: string[];
    /** Called with the complete updated array after every edit. */
    onchange?: (value: string[]) => void;
    id?: string;
    /** Accessible name for the whole list. */
    ariaLabel?: string;
    /** Prefix for each row name; rows are named `<rowLabel> <n>`. */
    rowLabel?: string;
    addLabel?: string;
    title?: string;
    firstJoin?: string;
    join?: string;
    emptyText?: string;
  } = $props();

  const generatedId = $props.id();
  const baseId = $derived(id ?? `condition-list-${generatedId}`);

  let counter = 0;
  const nextKey = () => `row-${counter++}`;
  let keys = $state<string[]>([]);
  $effect(() => {
    if (keys.length !== value.length) {
      keys = value.map((_, i) => keys[i] ?? nextKey());
    }
  });
  const rowKeys = $derived(value.map((_, i) => keys[i] ?? `pending-${i}`));

  function commit(next: string[], nextKeys: string[]) {
    if (disabled) return;
    keys = nextKeys;
    value = next;
    onchange?.(next);
  }

  function edit(index: number, text: string) {
    commit(
      value.map((v, i) => (i === index ? text : v)),
      keys,
    );
  }
  function remove(index: number) {
    commit(
      value.filter((_, i) => i !== index),
      keys.filter((_, i) => i !== index),
    );
  }
  function move(index: number, by: -1 | 1) {
    const target = index + by;
    if (target < 0 || target >= value.length) return;
    const swap = <T,>(items: T[]) => {
      const copy = [...items];
      [copy[index], copy[target]] = [copy[target]!, copy[index]!];
      return copy;
    };
    commit(swap(value), swap(keys));
  }
  let host = $state<HTMLElement | null>(null);
  async function add() {
    commit([...value, ""], [...keys, nextKey()]);
    await tick();
    host
      ?.querySelectorAll<HTMLElement>('[role="searchbox"]')
      [value.length - 1]?.focus();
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
      <strong><ListFilter aria-hidden="true" />{title}</strong>
      <span data-ui-part="count">{value.length}</span>
    </div>
  {/if}
  {#if value.length === 0}
    <p data-ui-part="empty">{emptyText}</p>
  {:else}
    <ol data-ui-part="rows">
      {#each value as condition, index (rowKeys[index])}
        <li data-ui-part="row">
          <span data-ui-part="join" aria-hidden="true"
            >{index === 0 ? firstJoin : join}</span
          >
          <div data-ui-part="row-editor">
            <ConditionEditor
              {...editorProps}
              {disabled}
              id={`${baseId}-${rowKeys[index]}`}
              ariaLabel={`${rowLabel} ${index + 1}`}
              value={condition}
              onchange={(text) => edit(index, text)}
            />
          </div>
          <div
            data-ui-part="row-actions"
            role="group"
            aria-label={`${rowLabel} ${index + 1} actions`}
          >
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              disabled={disabled || index === 0}
              aria-label={`Move ${rowLabel} ${index + 1} up`}
              onclick={() => move(index, -1)}
              ><ArrowUp aria-hidden="true" /></Button
            >
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              disabled={disabled || index === value.length - 1}
              aria-label={`Move ${rowLabel} ${index + 1} down`}
              onclick={() => move(index, 1)}
              ><ArrowDown aria-hidden="true" /></Button
            >
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              {disabled}
              aria-label={`Remove ${rowLabel} ${index + 1}`}
              onclick={() => remove(index)}
              ><Trash2 aria-hidden="true" /></Button
            >
          </div>
        </li>
      {/each}
    </ol>
  {/if}
  <div data-ui-part="list-actions">
    <Button type="button" variant="ghost" size="sm" {disabled} onclick={add}
      ><Plus aria-hidden="true" />{addLabel}</Button
    >
  </div>
</div>
