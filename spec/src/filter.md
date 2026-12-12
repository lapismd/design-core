# Filter

Filter contracts separate query language, reusable search chrome, and consumer query execution.

Dynamic syntax examples provide field descriptions before and after refreshing
values, retaining the typed suggestion contract without changing focus or query
text.

## Public surface coverage

| Surface                  | Public boundary                            | Requirement   |
| ------------------------ | ------------------------------------------ | ------------- |
| Shared Filter invariants | Filter layer                               | DC-FILTER-001 |
| Filter query language    | `@lapismd/design-core/filter/filter-query` | DC-FILTER-002 |
| Search Filter Bar        | `@lapismd/design-core/filter`              | DC-FILTER-003 |
| Power Search             | Storybook composition                      | DC-FILTER-004 |
| Filter Guidance          | Documentation surface                      | DC-FILTER-005 |
| Custom query languages   | `@lapismd/design-core/filter`              | DC-FILTER-006 |

## DC-FILTER-001 — Shared Filter invariants

**Requirement.** The Shared Filter invariants family MUST keep query parsing, filter presentation, and consumer-owned execution separate while preserving accessible keyboard behavior.

### Acceptance details

- The public boundary is Filter layer.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract, and filter-edit controls MUST include visible field, operator and value text in their accessible names.

## DC-FILTER-002 — Filter query language

**Requirement.** The Filter query language family MUST parse, serialize, inspect, and edit the documented filter expression grammar without executing application queries.

### Acceptance details

- The public boundary is `@lapismd/design-core/filter/filter-query`.
- Slash-delimited hierarchical tags MUST remain one parsed value and one complete Search Filter Bar predicate chip.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-FILTER-003 — Search Filter Bar

Catalog pointer acceptance waits for CodeMirror's measured popup placement and
checks the live option rectangle against the owner document's topmost hit target.

**Requirement.** The Search Filter Bar family MUST compose text search, structured filters, commands, and controlled query changes from one reusable accessible query input.

### Acceptance details

- The public boundary is `@lapismd/design-core/filter`; its `SearchFilterInput` MUST expose the same plain and CodeMirror lifecycle in compact rows without bar chrome, and the focused `SearchFilterBar.svelte` source export MUST type-check for strict consumers that enable exact optional properties and unchecked indexed access, and CodeMirror placeholders MUST retain accessible text contrast against their themed form background, and default resting borders and focused transparent borders with a 3px neutral theme ring MUST match the shadcn Input tokens, including ancestor overrides.
- Search surfaces with small enumerated facets beneath the query MUST use forms `FilterCommandPicker` selectors by default; parallel button sets are reserved for true mode or action switching.
- Expandable search-syntax guidance MUST use a Lucide disclosure icon whose orientation reflects the native disclosure state.
- The catalog MUST prove filter-query completion tooltips portal into the owner document, escape search-surface clipping, remain hit-testable above adjacent content, use a compact 18rem viewport-bounded default width, and use the sans font with labels above wrapping descriptions in one column, matching composer command suggestions, while asynchronous syntax refresh during focused startup MUST restart eligible pending completion without changing query text or moving focus.

## DC-FILTER-004 — Power Search

**Requirement.** The Power Search family MUST demonstrate advanced shared filter syntax and interaction through public filter contracts.

### Acceptance details

- The public boundary is Storybook composition.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.
- Optional content-search callbacks MUST be omitted when unavailable so strict source consumers retain exact optional-property compatibility.

## DC-FILTER-005 — Filter Guidance

**Requirement.** The Filter Guidance family MUST explain when to use plain search, structured filters, command pickers, and the query-language helpers.

### Acceptance details

- The public boundary is Documentation surface.
- Guidance MUST route compact search-panel facets to forms `FilterCommandPicker` and explain the exception for true mode or action controls.
- Guidance MUST identify `filterSyntax` as the governed disclosure pattern for search-language help.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-FILTER-006 — Custom query languages

**Requirement.** Search Filter Input MUST support consumer-owned CodeMirror languages through `inputMode="custom"` and reactive `editorExtensions`.

### Acceptance details

- Custom mode MUST omit the filter grammar, predicate chips and filter field completion.
- Updating extensions MUST preserve the editor document, selection and undo history.
- Custom and filter modes MUST share controlled values, accessible errors, keyboard behavior and owner-document popup disposal; an optional `errorId` MUST identify the alert and describe the editor while it is invalid.
- CodeMirror queries MUST preserve multiple lines and expose multiline semantics; `focusAppearance="borderless"` MUST remove focused input chrome while retaining the caret, and invalid inputs MUST have a tinted error background with a spaced diagnostic.

## Standalone structured editing

Filter re-exports the Shadcn-owned FilterBuilder and structured types (DC-SHA-069–074). Use it for nested All/Any/None structured condition panels without query-language input. PowerSearch and SearchFilterBar retain their existing contracts. Domain query execution remains host-owned.

The implemented Filter Builder facade exports its type union as StructuredFilterType, preserving the existing FilterType query enum and the existing SearchFilterBar and PowerSearch contracts. Standalone examples demonstrate direct mounting without Canvas Table.
