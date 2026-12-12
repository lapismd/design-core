<script lang="ts">
  import ArrowDown from "@lucide/svelte/icons/arrow-down";
  import ArrowUp from "@lucide/svelte/icons/arrow-up";
  import Plus from "@lucide/svelte/icons/plus";
  import Trash2 from "@lucide/svelte/icons/trash-2";
  import { Button } from "../../shadcn/button/index.js";
  import * as Select from "../../shadcn/select/index.js";
  import ConditionEditor from "./ConditionEditor.svelte";
  import Self from "./ConditionGroup.svelte";
  import type { ConditionMatch } from "./condition-compose.js";
  import type {
    ConditionGroupNode,
    ConditionListContext,
  } from "./condition-list-types.js";

  let {
    ctx,
    group,
    parent,
  }: {
    ctx: ConditionListContext;
    group: ConditionGroupNode;
    parent?: ConditionGroupNode | undefined;
  } = $props();

  const modes: ConditionMatch[] = ["all", "any", "none"];
</script>

<div
  data-ui-part="group"
  data-nested={parent ? "true" : "false"}
  role="group"
  aria-label={parent ? "Condition group" : undefined}
>
  <div data-ui-part="group-header">
    <Select.Root
      type="single"
      value={group.match}
      disabled={ctx.disabled}
      onValueChange={(value) => ctx.setMatch(group, value as ConditionMatch)}
    >
      <Select.Trigger aria-label="Condition group match">
        {ctx.matchLabels[group.match]}
      </Select.Trigger>
      <Select.Content align="start">
        <Select.Group>
          {#each modes as mode (mode)}
            <Select.Item value={mode} label={ctx.matchLabels[mode]}
              >{ctx.matchLabels[mode]}</Select.Item
            >
          {/each}
        </Select.Group>
      </Select.Content>
    </Select.Root>
    {#if parent}
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        disabled={ctx.disabled}
        aria-label="Remove condition group"
        onclick={() => parent && ctx.remove(parent, group.id)}
        ><Trash2 aria-hidden="true" /></Button
      >
    {/if}
  </div>
  {#if group.children.length}
    <ol data-ui-part="rows">
      {#each group.children as node, index (node.id)}
        {#if node.kind === "group"}
          <li data-ui-part="row" data-row-id={node.id}>
            <span data-ui-part="join" aria-hidden="true"
              >{index === 0 ? ctx.firstJoin : ctx.joins[group.match]}</span
            >
            <div data-ui-part="row-editor">
              <Self {ctx} group={node} parent={group} />
            </div>
            <div
              data-ui-part="row-actions"
              role="group"
              aria-label="Group actions"
            >
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                disabled={ctx.disabled || index === 0}
                aria-label="Move condition group up"
                onclick={() => ctx.move(group, index, -1)}
                ><ArrowUp aria-hidden="true" /></Button
              >
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                disabled={ctx.disabled || index === group.children.length - 1}
                aria-label="Move condition group down"
                onclick={() => ctx.move(group, index, 1)}
                ><ArrowDown aria-hidden="true" /></Button
              >
            </div>
          </li>
        {:else}
          {@const label = `${ctx.rowLabel} ${ctx.number(node.id)}`}
          <li data-ui-part="row" data-row-id={node.id}>
            <span data-ui-part="join" aria-hidden="true"
              >{index === 0 ? ctx.firstJoin : ctx.joins[group.match]}</span
            >
            <div data-ui-part="row-editor">
              <ConditionEditor
                {...ctx.editorProps}
                disabled={ctx.disabled}
                id={`${ctx.baseId}-${node.id}`}
                ariaLabel={label}
                value={node.text}
                onchange={(text) => ctx.edit(node, text)}
              />
            </div>
            <div
              data-ui-part="row-actions"
              role="group"
              aria-label={`${label} actions`}
            >
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                disabled={ctx.disabled || index === 0}
                aria-label={`Move ${label} up`}
                onclick={() => ctx.move(group, index, -1)}
                ><ArrowUp aria-hidden="true" /></Button
              >
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                disabled={ctx.disabled || index === group.children.length - 1}
                aria-label={`Move ${label} down`}
                onclick={() => ctx.move(group, index, 1)}
                ><ArrowDown aria-hidden="true" /></Button
              >
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                disabled={ctx.disabled}
                aria-label={`Remove ${label}`}
                onclick={() => ctx.remove(group, node.id)}
                ><Trash2 aria-hidden="true" /></Button
              >
            </div>
          </li>
        {/if}
      {/each}
    </ol>
  {/if}
  <div data-ui-part="list-actions">
    <Button
      type="button"
      variant="ghost"
      size="sm"
      disabled={ctx.disabled}
      onclick={() => ctx.add(group, "condition")}
      ><Plus aria-hidden="true" />{parent
        ? `${ctx.addLabel} to group`
        : ctx.addLabel}</Button
    >
    <Button
      type="button"
      variant="ghost"
      size="sm"
      disabled={ctx.disabled}
      onclick={() => ctx.add(group, "group")}
      ><Plus aria-hidden="true" />{ctx.addGroupLabel}</Button
    >
  </div>
</div>
