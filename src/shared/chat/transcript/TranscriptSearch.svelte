<script lang="ts">
  import { SearchQuery, setSearchQuery } from "@codemirror/search";
  import { EditorView } from "@codemirror/view";
  import ArrowDown from "@lucide/svelte/icons/arrow-down";
  import ArrowUp from "@lucide/svelte/icons/arrow-up";
  import CaseSensitive from "@lucide/svelte/icons/case-sensitive";
  import ChevronDown from "@lucide/svelte/icons/chevron-down";
  import ChevronRight from "@lucide/svelte/icons/chevron-right";
  import Regex from "@lucide/svelte/icons/regex";
  import Replace from "@lucide/svelte/icons/replace";
  import ReplaceAll from "@lucide/svelte/icons/replace-all";
  import SearchIcon from "@lucide/svelte/icons/search";
  import WholeWord from "@lucide/svelte/icons/whole-word";
  import X from "@lucide/svelte/icons/x";
  import type { TranscriptProps } from "./model.js";
  import {
    searchReplacement,
    transcriptSearchMatches,
    type TranscriptSearchMatch,
  } from "./transcript-search.js";
  import "./transcript-search.css";

  let {
    searchRequest = 0,
    viewport = null,
    replaceBlockText,
    open = $bindable(false),
  }: {
    searchRequest?: number;
    viewport?: HTMLElement | null;
    replaceBlockText?: TranscriptProps["replaceBlockText"];
    open?: boolean;
  } = $props();

  type LiveMatch = TranscriptSearchMatch & { view: EditorView };

  let searchValue = $state("");
  let replaceValue = $state("");
  let caseSensitive = $state(false);
  let wholeWord = $state(false);
  let regexp = $state(false);
  let replaceOpen = $state(false);
  let active = $state(0);
  let matches = $state<LiveMatch[]>([]);
  let searchField = $state<HTMLInputElement | null>(null);

  function currentQuery(): SearchQuery {
    return new SearchQuery({
      search: searchValue,
      replace: replaceValue,
      caseSensitive,
      wholeWord,
      regexp,
    });
  }

  function readerViews(): EditorView[] {
    if (!viewport) return [];
    const seen = new Set<EditorView>();
    const found: EditorView[] = [];
    for (const node of viewport.querySelectorAll<HTMLElement>(
      "[data-chat-reader]",
    )) {
      const view = EditorView.findFromDOM(node);
      if (view && !seen.has(view)) {
        seen.add(view);
        found.push(view);
      }
    }
    return found;
  }

  function refresh(reveal: boolean) {
    const query = currentQuery();
    const readers = readerViews();
    for (const view of readers) {
      view.dispatch({ effects: setSearchQuery.of(query) });
    }
    const next: LiveMatch[] = [];
    for (const view of readers) {
      const blockId = view.contentDOM.dataset.chatReader;
      if (!blockId) continue;
      for (const match of transcriptSearchMatches(
        [{ id: blockId, text: view.state.doc.toString() }],
        query,
      )) {
        next.push({ ...match, view });
      }
    }
    matches = next;
    if (active >= next.length) active = 0;
    const match = next[active];
    if (reveal && match) {
      match.view.dispatch({
        selection: { anchor: match.from, head: match.to },
        scrollIntoView: true,
      });
    }
  }

  function show() {
    revealed = true;
    open = true;
    queueMicrotask(() => {
      searchField?.focus();
      searchField?.select();
    });
    refresh(false);
  }

  function clearHighlights() {
    const query = new SearchQuery({ search: "" });
    for (const view of readerViews()) {
      view.dispatch({ effects: setSearchQuery.of(query) });
    }
    matches = [];
    active = 0;
  }

  function close() {
    revealed = false;
    open = false;
    clearHighlights();
  }

  function move(delta: number) {
    if (matches.length === 0) return;
    active = (active + delta + matches.length) % matches.length;
    const match = matches[active];
    if (!match) return;
    match.view.dispatch({
      selection: { anchor: match.from, head: match.to },
      scrollIntoView: true,
    });
    match.view.focus();
  }

  function editsFor(list: readonly LiveMatch[]) {
    const query = currentQuery();
    return list.map((match) => ({
      blockId: match.blockId,
      from: match.from,
      to: match.to,
      insert: searchReplacement(
        query,
        match.view.state.sliceDoc(match.from, match.to),
      ),
    }));
  }

  function paint(list: readonly LiveMatch[]) {
    const query = currentQuery();
    const groups = new Map<EditorView, LiveMatch[]>();
    for (const match of list) {
      const group = groups.get(match.view) ?? [];
      group.push(match);
      groups.set(match.view, group);
    }
    for (const [view, group] of groups) {
      view.dispatch({
        changes: [...group]
          .sort((left, right) => right.from - left.from)
          .map((match) => ({
            from: match.from,
            to: match.to,
            insert: searchReplacement(
              query,
              view.state.sliceDoc(match.from, match.to),
            ),
          })),
        filter: false,
      });
    }
  }

  async function replaceMatches(list: readonly LiveMatch[]) {
    if (!replaceBlockText || list.length === 0) return;
    const edits = editsFor(list);
    paint(list);
    await replaceBlockText(edits);
    refresh(false);
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== "Enter") return;
    event.preventDefault();
    move(event.shiftKey ? -1 : 1);
  }

  let handledRequest = 0;
  let revealed = false;

  $effect(() => {
    if (searchRequest === 0 || searchRequest === handledRequest) return;
    handledRequest = searchRequest;
    show();
  });

  $effect(() => {
    if (open) {
      if (revealed) return;
      revealed = true;
      queueMicrotask(() => {
        searchField?.focus();
        searchField?.select();
      });
      refresh(false);
      return;
    }
    if (!revealed) return;
    revealed = false;
    clearHighlights();
  });

  const noMatches = $derived(
    Boolean(searchValue) && (!currentQuery().valid || matches.length === 0),
  );
  const status = $derived(
    !searchValue
      ? ""
      : noMatches
        ? "No matches"
        : `${active + 1} of ${matches.length}`,
  );
</script>

{#if open}
  <search class="ui-transcript-search" data-transcript-search>
    <div class="ui-transcript-search__body">
      {#if replaceBlockText}
        <button
          type="button"
          class="ui-transcript-search__button"
          aria-label="Toggle replace"
          aria-expanded={replaceOpen}
          title="Toggle replace"
          onclick={() => (replaceOpen = !replaceOpen)}
        >
          {#if replaceOpen}
            <ChevronDown size={16} aria-hidden="true" />
          {:else}
            <ChevronRight size={16} aria-hidden="true" />
          {/if}
        </button>
      {/if}
      <div class="ui-transcript-search__fields">
        <div class="ui-transcript-search__row">
          <div
            class={[
              "ui-transcript-search__field",
              { "ui-transcript-search__field--invalid": noMatches },
            ]}
          >
            <span class="ui-transcript-search__find-icon">
              <SearchIcon size={16} aria-hidden="true" />
            </span>
            <input
              bind:this={searchField}
              class="ui-transcript-search__input"
              type="text"
              placeholder="Find"
              aria-label="Find"
              aria-invalid={noMatches}
              value={searchValue}
              onkeydown={onKeydown}
              oninput={(event) => {
                searchValue = event.currentTarget.value;
                active = 0;
                refresh(true);
              }}
            />
            {#if status}
              <span class="ui-transcript-search__count">{status}</span>
            {/if}
            <div
              class="ui-transcript-search__options"
              role="group"
              aria-label="Search options"
            >
              <button
                type="button"
                class={[
                  "ui-transcript-search__button ui-transcript-search__toggle",
                  { "ui-transcript-search__button--active": caseSensitive },
                ]}
                aria-label="Case sensitive"
                aria-pressed={caseSensitive}
                title="Case sensitive"
                onclick={() => {
                  caseSensitive = !caseSensitive;
                  refresh(true);
                }}
              >
                <CaseSensitive size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                class={[
                  "ui-transcript-search__button ui-transcript-search__toggle",
                  { "ui-transcript-search__button--active": wholeWord },
                ]}
                aria-label="Match whole word"
                aria-pressed={wholeWord}
                title="Match whole word"
                onclick={() => {
                  wholeWord = !wholeWord;
                  refresh(true);
                }}
              >
                <WholeWord size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                class={[
                  "ui-transcript-search__button ui-transcript-search__toggle",
                  { "ui-transcript-search__button--active": regexp },
                ]}
                aria-label="Use regular expression"
                aria-pressed={regexp}
                title="Use regular expression"
                onclick={() => {
                  regexp = !regexp;
                  refresh(true);
                }}
              >
                <Regex size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
          <button
            type="button"
            class="ui-transcript-search__button"
            aria-label="Previous match"
            title="Previous match"
            onclick={() => move(-1)}
          >
            <ArrowUp size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            class="ui-transcript-search__button"
            aria-label="Next match"
            title="Next match"
            onclick={() => move(1)}
          >
            <ArrowDown size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            class="ui-transcript-search__button"
            aria-label="Close search"
            title="Close search"
            onclick={close}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        {#if replaceOpen && replaceBlockText}
          <div
            class="ui-transcript-search__row ui-transcript-search__replace-row"
          >
            <input
              class="ui-transcript-search__input ui-transcript-search__replace-input"
              type="text"
              placeholder="Replace"
              aria-label="Replace"
              value={replaceValue}
              onkeydown={onKeydown}
              oninput={(event) => (replaceValue = event.currentTarget.value)}
            />
            <button
              type="button"
              class="ui-transcript-search__button"
              aria-label="Replace match"
              title="Replace match"
              onclick={() => {
                const match = matches[active];
                if (match) void replaceMatches([match]);
              }}
            >
              <Replace size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              class="ui-transcript-search__button"
              aria-label="Replace all matches"
              title="Replace all"
              onclick={() => void replaceMatches(matches)}
            >
              <ReplaceAll size={16} aria-hidden="true" />
            </button>
          </div>
        {/if}
      </div>
    </div>
    <span class="ui-transcript-search__status" role="status">{status}</span>
  </search>
{/if}
