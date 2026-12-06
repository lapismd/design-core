<!-- Adapted from JJ Store StoreModelFilePicker; Apache-2.0. -->
<script module lang="ts">
  export interface FilePathSuggestion {
    /** The path written into the field when chosen. */
    value: string;
    label?: string;
    description?: string;
  }
</script>

<script lang="ts">
  import { onDestroy } from "svelte";
  import * as ButtonGroup from "../../shadcn/button-group/index.js";
  import { Input } from "../../shadcn/input/index.js";
  import { Button } from "../../shadcn/button/index.js";
  import FileIcon from "@lucide/svelte/icons/file";
  import FolderIcon from "@lucide/svelte/icons/folder";
  import * as Popover from "../../shadcn/popover/index.js";
  import * as Command from "../../shadcn/command/index.js";
  import "./file-path-input.css";

  let {
    id,
    label,
    value = $bindable(""),
    disabled = false,
    readonly = false,
    placeholder,
    maxLength = 4096,
    invalid = false,
    browseLabel,
    kind = "file",
    suggest,
    onBrowse,
    onBrowseError,
    onValueChange,
  }: {
    id: string;
    label: string;
    value?: string;
    disabled?: boolean;
    readonly?: boolean;
    placeholder?: string;
    maxLength?: number;
    invalid?: boolean;
    browseLabel?: string;
    /** What the field holds; picks the icon and default chooser label. */
    kind?: "file" | "folder";
    /**
     * Host-supplied suggestions for a query. When set, typing and the chooser
     * button open a command list under the field instead of a native dialog.
     */
    suggest?: (
      query: string,
    ) => Promise<readonly FilePathSuggestion[]> | readonly FilePathSuggestion[];
    /** Host owns native dialogs, filters, permissions and filesystem access. Null cancels. */
    onBrowse?: () => Promise<string | null>;
    onBrowseError?: (error: unknown) => void;
    onValueChange?: (path: string) => void;
  } = $props();
  const KindIcon = $derived(kind === "folder" ? FolderIcon : FileIcon);
  const chooserLabel = $derived(
    browseLabel ?? (kind === "folder" ? "Choose folder" : "Browse…"),
  );
  const listId = $props.id();
  let groupEl = $state<HTMLElement | null>(null);
  let inputEl = $state<HTMLInputElement | null>(null);
  let listOpen = $state(false);
  let suggestions = $state<readonly FilePathSuggestion[]>([]);
  let highlighted = $state("");
  let suggestRequest = 0;
  async function refresh(query: string) {
    if (!suggest) return;
    const request = ++suggestRequest;
    try {
      const next = await suggest(query);
      if (request !== suggestRequest) return;
      suggestions = next;
      highlighted = next[0]?.value ?? "";
    } catch {
      if (request === suggestRequest) suggestions = [];
    }
  }
  function openList(query: string) {
    if (!suggest || disabled || readonly) return;
    listOpen = true;
    void refresh(query);
  }
  /** The field itself is not "outside" the list: clicks and focus there keep it open. */
  function keepOpenInsideField(event: Event) {
    if (groupEl?.contains(event.target as Node)) event.preventDefault();
  }
  function choose(path: string) {
    suggestRequest++;
    listOpen = false;
    update(path);
    inputEl?.focus();
  }
  function move(step: 1 | -1) {
    if (!suggestions.length) return;
    const at = suggestions.findIndex((item) => item.value === highlighted);
    const next = (at + step + suggestions.length) % suggestions.length;
    highlighted = suggestions[next].value;
  }
  function onKeydown(event: KeyboardEvent) {
    if (!suggest) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!listOpen) openList("");
      else move(event.key === "ArrowDown" ? 1 : -1);
    } else if (event.key === "Enter" && listOpen && highlighted) {
      event.preventDefault();
      choose(highlighted);
    } else if (event.key === "Escape" && listOpen) {
      event.preventDefault();
      event.stopPropagation();
      listOpen = false;
    }
  }
  let pending = $state(false);
  let failed = $state(false);
  let generation = 0;
  $effect(() => {
    value;
    disabled;
    readonly;
    onBrowse;
    generation++;
    failed = false;
  });
  onDestroy(() => generation++);
  function update(path: string) {
    generation++;
    failed = false;
    value = path;
    onValueChange?.(path);
  }
  async function browse() {
    if (suggest) {
      if (listOpen) listOpen = false;
      else {
        inputEl?.focus();
        openList("");
      }
      return;
    }
    if (!onBrowse || disabled || readonly || pending) return;
    const request = ++generation;
    pending = true;
    failed = false;
    try {
      const path = await onBrowse();
      if (request === generation && !disabled && !readonly && path !== null)
        update(path);
    } catch (error) {
      if (request === generation) {
        if (onBrowseError) onBrowseError(error);
        else failed = true;
      }
    } finally {
      pending = false;
    }
  }
</script>

<div data-ui-component="file-path-input">
  <ButtonGroup.Root
    bind:ref={groupEl}
    class="ui-file-path-input__group"
    aria-label={label}
  >
    <Input
      {id}
      aria-label={label}
      {value}
      {disabled}
      {readonly}
      {placeholder}
      maxlength={maxLength}
      aria-invalid={invalid || undefined}
      autocomplete="off"
      spellcheck={false}
      bind:ref={inputEl}
      role={suggest ? "combobox" : undefined}
      aria-expanded={suggest ? listOpen : undefined}
      aria-controls={suggest ? listId : undefined}
      aria-autocomplete={suggest ? "list" : undefined}
      onkeydown={onKeydown}
      oninput={(event) => {
        // Open first: saving marks the field busy, which blocks opening.
        openList(event.currentTarget.value);
        update(event.currentTarget.value);
      }}
    />
    {#if onBrowse || suggest}<Button
        type="button"
        variant="outline"
        disabled={disabled || readonly || pending}
        aria-busy={pending}
        aria-label={`Browse ${label}`}
        aria-haspopup={suggest ? "listbox" : undefined}
        aria-expanded={suggest ? listOpen : undefined}
        onclick={browse}
        title={suggest ? chooserLabel : undefined}
        ><KindIcon
          data-icon={suggest ? undefined : "inline-start"}
          aria-hidden="true"
        />{#if !suggest}{pending ? "Choosing…" : chooserLabel}{/if}</Button
      >{/if}
  </ButtonGroup.Root>
  {#if suggest}
    <Popover.Root bind:open={listOpen}>
      <Popover.Content
        id={listId}
        align="start"
        sideOffset={4}
        class="ui-file-path-input__list"
        customAnchor={groupEl}
        trapFocus={false}
        onOpenAutoFocus={(event) => event.preventDefault()}
        onCloseAutoFocus={(event) => event.preventDefault()}
        onInteractOutside={keepOpenInsideField}
        onFocusOutside={keepOpenInsideField}
      >
        <Command.Root shouldFilter={false} bind:value={highlighted}>
          <Command.List aria-label={`${label} suggestions`}>
            <Command.Empty
              >No matching {kind === "folder"
                ? "folders"
                : "files"}.</Command.Empty
            >
            {#each suggestions as item (item.value)}
              <Command.Item
                value={item.value}
                onSelect={() => choose(item.value)}
              >
                <KindIcon aria-hidden="true" />
                <span class="ui-file-path-input__item-label"
                  >{item.label ?? item.value}</span
                >
                {#if item.description}<span
                    class="ui-file-path-input__item-description"
                    >{item.description}</span
                  >{/if}
              </Command.Item>
            {/each}
          </Command.List>
        </Command.Root>
      </Popover.Content>
    </Popover.Root>
  {/if}
  {#if failed}<p class="ui-file-path-input__error" role="alert">
      Unable to select a file. Try again.
    </p>{/if}
</div>
