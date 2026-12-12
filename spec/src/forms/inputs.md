# Forms / Inputs

Catalog acceptance awaits actual visibility after asynchronous popup opening
before inspecting or choosing suggestions. Existing focus, selection, value and
owner-sheet assertions remain exact; no animation is disabled for verification.

Quantity unit selectors retain Bits UI 2.20.2's native combobox role while
preserving unit labels, canonical values and edit-count assertions.

Picker option and preview types are exported from TypeScript modules so strict source consumers can use the Forms barrel without Svelte type synthesis.

Form inputs provide higher-level controlled editing patterns composed from shared primitives. Cross-family composition follows the canonical [`Forms guidance`](guidance.md). Strict source-consumer compatibility for shared input helpers follows the shared Forms invariants in [`Forms / Core and orchestrators`](core-and-orchestrators.md#dc-form-001--shared-forms-invariants).

## Public surface coverage

| Surface                 | Public boundary                                         | Requirement |
| ----------------------- | ------------------------------------------------------- | ----------- |
| Autocomplete Input      | `@lapismd/design-core/forms`                            | DC-FORM-007 |
| Chip Autocomplete       | `@lapismd/design-core/forms`                            | DC-FORM-008 |
| Color Picker            | `@lapismd/design-core/forms`                            | DC-FORM-009 |
| Cycle Picker            | `@lapismd/design-core/forms`                            | DC-FORM-010 |
| Date Picker             | `@lapismd/design-core/forms`                            | DC-FORM-011 |
| Filter Command Picker   | `@lapismd/design-core/forms`                            | DC-FORM-012 |
| Inline Option Picker    | `@lapismd/design-core/forms`                            | DC-FORM-013 |
| List Editor             | `@lapismd/design-core/forms`                            | DC-FORM-014 |
| Password Input          | `@lapismd/design-core/forms`                            | DC-FORM-043 |
| Reference Picker        | `@lapismd/design-core/forms`                            | DC-FORM-015 |
| Secret Field            | `@lapismd/design-core/forms`                            | DC-FORM-016 |
| Segmented Control       | `@lapismd/design-core/forms`                            | DC-FORM-017 |
| Task Due Calendar       | `@lapismd/design-core/forms`                            | DC-FORM-018 |
| Time Picker             | `@lapismd/design-core/forms`                            | DC-FORM-019 |
| Search Filter in a Form | Catalogued composition                                  | DC-FORM-020 |
| Avatar Picker           | `@lapismd/design-core/forms` and `/forms/avatar-picker` | DC-FORM-047 |

| File Path Input | `@lapismd/design-core/forms/file-path-input` | DC-FORM-049 |
| Quantity Input | `@lapismd/design-core/forms/quantity-input` | DC-FORM-048 |
| Cron Editor | `@lapismd/design-core/forms/cron-editor` | DC-FORM-050 |
| Condition Editor | `@lapismd/design-core/forms/condition-editor` | DC-CND-001 |
| Condition List | `@lapismd/design-core/forms/condition-editor` | DC-CND-002 |
| Condition completion | `@lapismd/design-core/forms/condition-editor` | DC-CND-003 |
| Condition validation | `@lapismd/design-core/forms/condition-editor` | DC-CND-004 |
| Condition test panel | `@lapismd/design-core/forms/condition-editor` | DC-CND-005 |

## DC-FORM-006 — Shared Forms invariants

**Requirement.** Forms families MUST preserve accessible labelling, controlled value ownership, exact update types, token-driven focus and invalid states, and consumer-composable layout.

### Acceptance details

- Display-only defaults must remain absent from authoritative values until the consumer edits the field.
- Array and disclosure metadata must remain outside consumer values unless explicitly part of the configured schema.
- Accessible trigger names MUST retain host context and the complete visible selected value, display unit or avatar fallback text.

## DC-FORM-007 — Autocomplete Input

**Requirement.** The Autocomplete Input family MUST combine text entry, suggestions, keyboard navigation, and controlled selection.

### Acceptance details

- The public boundaries are `@lapismd/design-core/forms` and the focused `@lapismd/design-core/forms/filter-command-picker` entry point.
- The catalog MUST demonstrate the family’s supported states and portal placement options without introducing a second runtime contract.
- Moving focus outside an open autocomplete MUST close its suggestion list without restoring focus to the input and reopening it; delayed popover teardown MUST preserve the explicitly chosen next focus target.
- Opening an autocomplete with an existing value MUST focus the input, select the committed text, and expose alternative suggestions before the user types; deferred opening selection MUST preserve subsequent typing and keyboard caret movement.

## DC-FORM-008 — Chip Autocomplete

**Requirement.** The Chip Autocomplete family MUST edit an ordered controlled set of token values with suggestions, keyboard removal, and accessible labels.

### Acceptance details

- The public boundary is `@lapismd/design-core/forms`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.
- A disabled group MUST disable each segment, suppress value changes, and keep the selected value readable.
- The family MUST forward suggestion popover portal configuration to its internal Autocomplete Input so sheet, dialog, and popover consumers can keep nested suggestion clicks inside the owning workflow.

## DC-FORM-009 — Color Picker

**Requirement.** The Color Picker family MUST edit a controlled color value through text and visual affordances with circular swatches and accessible naming.

### Acceptance details

- The public boundary is `@lapismd/design-core/forms`.
- Popover presentation MUST keep its icon-only trigger and editable palette adjacent through owner-document collision-aware positioning.
- Popover presentation MUST render supplied presets alongside a native any-color swatch and editable text value.
- Inline presentation MUST retain the existing native swatch and text editor contract.

## DC-FORM-010 — Cycle Picker

**Requirement.** The Cycle Picker family MUST cycle a controlled option through previous, current, and next controls with overflow-safe current text.

### Acceptance details

- The public boundary is `@lapismd/design-core/forms`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-FORM-011 — Date Picker

**Requirement.** The Date Picker family MUST edit a controlled date using typed input and calendar selection with locale-aware accessible labels.

### Acceptance details

- The public boundary is `@lapismd/design-core/forms`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-FORM-012 — Filter Command Picker

**Requirement.** The Filter Command Picker family MUST select filter commands through searchable keyboard-accessible options without owning query persistence.

### Acceptance details

- The public boundary is `@lapismd/design-core/forms`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.
- Selection acceptance MUST confirm that the option popup has closed before auditing the settled accessible state.
- Selected labels MUST retain at least 4.5:1 text contrast on Lapis light and dark surfaces, with accent colour retained in their border and background.

## DC-FORM-013 — Inline Option Picker

**Requirement.** The Inline Option Picker family MUST render a compact controlled option choice with accessible selected state.

### Acceptance details

- The public boundary is `@lapismd/design-core/forms`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-FORM-014 — List Editor

**Requirement.** The List Editor family MUST add, edit, reorder, and remove controlled ordered values with configurable markers and actions.

### Acceptance details

- The public boundary is `@lapismd/design-core/forms`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.
- Editable list values MUST wrap and autosize without horizontal or vertical clipping.

## DC-FORM-043 — Password Input

**Requirement.** The Password Input family MUST mask a controlled secret by default and reveal it only while an overlay toggle inside a single Input is active.

### Acceptance details

- The public boundary is `@lapismd/design-core/forms`.
- The control MUST compose one Input with a borderless overlay reveal and MUST NOT add Input Group or a second input chrome.
- Reveal hover and focus-visible MUST use a circular wash and MUST NOT paint a button border.
- Focus-visible on the Input MUST keep a single ring and MUST NOT keep a second border.

## DC-FORM-015 — Reference Picker

**Requirement.** The Reference Picker family MUST select a controlled reference from searchable options with clear empty and unresolved states.

### Acceptance details

- The public boundary is `@lapismd/design-core/forms`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.
- The add-reference search surface MUST compose `@lapismd/design-core/shadcn/command-view` and MUST NOT own overlay chrome.

## DC-FORM-016 — Secret Field

**Requirement.** The Secret Field family MUST edit sensitive text with explicit reveal controls and accessible state without persisting the value.

### Acceptance details

- The public boundary is `@lapismd/design-core/forms`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-FORM-017 — Segmented Control

**Requirement.** The Segmented Control family MUST select one controlled option from a labelled keyboard-accessible segment group.

Selected labels MUST use the semantic form foreground so selection text retains
readable contrast on both light and dark selection backgrounds.

### Acceptance details

- The public boundary is `@lapismd/design-core/forms`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-FORM-018 — Task Due Calendar

**Requirement.** The Task Due Calendar family MUST edit task due dates through calendar semantics and controlled updates.

### Acceptance details

- The public boundary is `@lapismd/design-core/forms`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-FORM-019 — Time Picker

**Requirement.** The Time Picker family MUST edit a controlled time value with keyboard-accessible hour and minute controls.

### Acceptance details

- The public boundary is `@lapismd/design-core/forms`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-FORM-020 — Search Filter in a Form

**Requirement.** The Search Filter in a Form family MUST demonstrate the shared filter-query picker inside form chrome using public components.

### Acceptance details

- The public boundary is Catalogued composition.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-FORM-047 — Avatar Picker

Catalog emoji selection waits for the expected selectable emoji after the lazy
library mounts, rather than treating its search input as grid readiness.
The initials-only trigger uses Avatar's decorative image semantics while its
host-supplied label and visible initials name the button (DC-SHA-056); upload, selection
and persistence behavior are unchanged.

**Requirement.** Avatar Picker MUST edit host-owned avatar values through image selection/drop, pasted URLs and emoji on a chosen background, using host-provided initials or name as the empty-image fallback.

### Acceptance details

- The avatar trigger MUST include an edit-icon cut-out and hover/focus feedback with host-configured circle/rounded shape and size, supporting both popover and inline editors with Done and removal actions rather than end-user shape or initials options.
- The editor MUST compose Avatar and inline EmojiPicker with image selection/drop, pasted URLs, emoji and background colour for every type including transparent images, host-provided initials/name fallback, shared styled ScrollArea popover overflow, disabled/pending/failed-upload presentation and local previews without an uploader.
- A newer choice, external value change, disabling or disposal MUST invalidate stale asynchronous uploads without replacing the retained value, while hosts own uploading and persistence.
- Public boundaries MUST include Forms and its focused `forms/avatar-picker` entry point, with custom emoji records using the shared neutral EmojiPicker model.

## DC-FORM-048 — Quantity Input

**Requirement.** QuantityInput MUST compose exact canonical integer values with supplied display units, optional reset and slider controls.

### Acceptance details

- Switching display units MUST never emit a canonical edit or silently round the retained value.
- Empty, fractional, unsafe and out-of-range drafts MUST remain distinguishable and retain their input text with accessible validation.
- Reset and optional sliders MUST retain bounds, keyboard focus and disabled or read-only behaviour without allocating unbounded step arrays.

- Control-only composition MUST retain its accessible name and validation when a host supplies row labels.

## DC-FORM-049 — File Path Input

**Requirement.** FilePathInput MUST provide manual path entry and an optional host-owned native chooser without owning filesystem access or performing imports.

### Acceptance details

- Browse MUST run only on explicit activation, expose pending state and accept a path or cancellation without altering a retained path on cancellation.
- New typing, external values, disabling, read-only state and disposal MUST fence stale chooser results; failure MUST preserve the value and report through a host callback or accessible fallback.
- Without a chooser the path MUST remain manually editable, a host suggestion provider MUST open a keyboard-operable command list from typing and the icon-only chooser, and disabled or read-only fields MUST not launch selection or emit edits.
- Focus in either the path or Browse action MUST surround the complete control with one shared ring, retaining invalid-state indication and visible focus in forced colors.

## DC-FORM-050 — Cron Editor

**Requirement.** CronEditor MUST edit a five-field cron expression through Simple and Raw modes, keep the expression as the only authoritative value, render its header only when a label or description is supplied while staying named by `ariaLabel`, and show a summary and upcoming runs in the selected IANA timezone.

### Acceptance details

- Simple mode MUST cover every-N-minutes, hourly, daily, weekly and monthly schedules, opening weekday ranges, lists, names and 7 as weekly; Raw MUST accept any valid expression.
- An expression Simple cannot represent MUST open in Raw with a notice and MUST NOT be rewritten; invalid cron or timezone MUST show an alert and `aria-invalid`.
- Next runs MUST use standard day-of-month and day-of-week OR semantics, render as a wrapping ordered grid, and weekday toggles MUST wrap without overlap and collapse to labelled single letters in narrow containers; disabled or read-only editors MUST NOT emit edits.
- Timezone MUST be a keyboard-accessible searchable command list of IANA zones plus UTC showing the offset, and MUST retain an incoming value absent from the list, with a search input drawing no focus indicator beyond its frame.

## DC-CND-001 — Condition Editor

**Requirement.** ConditionEditor MUST edit one boolean expression string in the workflow condition language as a domain-free control built on Search Filter Input custom mode, with cheap client-side highlighting and conservative diagnostics.

### Acceptance details

- Strings, numbers, `true`, `false`, `null`, `in`, operators, roots, members and functions MUST be highlighted through public `--ui-condition-editor-*` tokens.
- Unbalanced parentheses, brackets or quotes, unexpected characters, unknown roots or functions, wrong function arity, a trailing operator and source over 4096 bytes MUST be reported as inline diagnostics.
- A construct the conservative grammar cannot disprove MUST NOT be rejected.
- Diagnostics MUST set `aria-invalid` and appear in an alert that describes the editor through `aria-describedby`.

## DC-CND-002 — Condition List

**Requirement.** ConditionList MUST edit workflow `when` conditions as a Filter Builder style tree of rows and nested groups, each group matching All, Any or None, and write the result to a flat string array.
The array MUST round-trip: an All root keeps one entry per row, and Any, None and nested groups are written as parenthesised `&&`, `||` and `!` expressions.

### Acceptance details

- Each row MUST be named by position, keep its editor state when siblings move, and emit the complete updated array through one callback, skipping empty rows, while a disabled list MUST NOT emit edits.
- Move up and move down MUST be disabled at the list ends, remove MUST name its row, and add MUST append and focus an empty condition or group.
- The layout MUST follow the Filter Builder: bordered, padded container, counted header, `if`, `and`, `or` and `nor` join labels, borderless bold group match select and a muted add action.
- An icon-only reset action in the header MUST clear every condition and group.

## DC-CND-003 — Condition completion and hover

**Requirement.** ConditionEditor MUST offer keyboard-accepted completion and hover help from a host-supplied scope tree of readable names.

### Acceptance details

- Completion MUST offer roots, scope members for the dotted path before the cursor, functions, `in`, `true`, `false` and `null`.
- Scope members MUST rank above functions and keywords and show their type and description.
- Completion MUST NOT open inside a string and MUST open without a prefix only on explicit request.
- Hover over a path found in the scope MUST show its name, type and description.

## DC-CND-004 — Condition host validation

**Requirement.** ConditionEditor MUST run an optional host-owned `validate` check, debounced and fenced against stale results, and report its state accessibly.

### Acceptance details

- Without `validate` the state MUST read Unchecked; with it the state MUST read Checking, Valid or Invalid.
- A host failure MUST mark its range, set `aria-invalid` and appear in the described alert.
- A result for a superseded source MUST be ignored.
- The host check MUST NOT run while client diagnostics report an error, an empty source or a disabled editor.

## DC-CND-005 — Condition test panel

**Requirement.** ConditionEditor MUST show a sample panel when the host supplies `test`, evaluating the condition only through that callback.

### Acceptance details

- The editable sample JSON MUST default from `sampleSchema` or `sample`, and invalid JSON MUST be rejected locally with `aria-invalid`.
- The result MUST read True, False or Error with the host message, and any other value MUST read as an error.
- A stale run MUST be ignored and editing the condition or sample MUST clear the result.
- A disabled editor, an empty source or a client diagnostic MUST disable running.
