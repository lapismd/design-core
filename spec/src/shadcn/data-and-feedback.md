# Shadcn / Data and feedback

Keyboard-group acceptance preserves immediate focus transfer and observes the
previous closed tooltip's actual teardown before asserting one current tooltip.

Data and feedback primitives communicate state without taking ownership of consumer data or application workflows.

## Public surface coverage

| Surface      | Public boundary                            | Requirement |
| ------------ | ------------------------------------------ | ----------- |
| Badge        | `@lapismd/design-core/shadcn/badge`        | DC-SHA-010  |
| Table        | `@lapismd/design-core/shadcn/table`        | DC-SHA-011  |
| Alert        | `@lapismd/design-core/shadcn/alert`        | DC-SHA-012  |
| Empty        | `@lapismd/design-core/shadcn/empty`        | DC-SHA-013  |
| Progress     | `@lapismd/design-core/shadcn/progress`     | DC-SHA-014  |
| Skeleton     | `@lapismd/design-core/shadcn/skeleton`     | DC-SHA-015  |
| Spinner      | `@lapismd/design-core/shadcn/spinner`      | DC-SHA-016  |
| Avatar       | `@lapismd/design-core/shadcn/avatar`       | DC-SHA-056  |
| Canvas Table | `@lapismd/design-core/shadcn/canvas-table` | DC-SHA-066  |
| Tag List     | `@lapismd/design-core/shadcn/tag-list`     | DC-SHA-057  |

| Author Card | `@lapismd/design-core/shadcn/author-card` | DC-SHA-058 |
| Reference Chip | `@lapismd/design-core/shadcn/reference-chip` | DC-SHA-059 |
| Link Preview | `@lapismd/design-core/shadcn/link-preview` | DC-SHA-060 |
| Spoiler | `@lapismd/design-core/shadcn/spoiler` | DC-SHA-061 |
| File Type Icon | `@lapismd/design-core/shadcn/file-type-icon` | DC-SHA-064 |
| Relative Time | `@lapismd/design-core/shadcn/relative-time` | DC-SHA-062 |

## DC-SHA-057 — Tag List

**Requirement.** Tag List MUST present ordered, host-owned tags in one compact responsive row, composing existing Badge/Button, Tooltip, Popover and ScrollArea primitives.

Warning-tag labels MUST retain at least 4.5:1 contrast on Lapis light and dark surfaces; warning colour remains on the border and background.

### Acceptance details

- Tags MUST retain stable IDs, labels, optional component icons, variants, semantic tones, descriptions, disabled state, controlled active state and host callbacks; passive tags MUST remain text and disabled actions MUST never fire.
- Actual tag, gap and overflow-indicator measurements MUST determine the visible prefix without wrapping or reordering; long labels MUST truncate, the first tag MAY shrink to retain priority, and every tag MUST remain available in the count-labelled overflow popover.
- Keyboard tooltips, activation, dismissal and resize-related focus recovery MUST retain full labels and descriptions; the viewport-bounded popover MUST use the shared ScrollArea and inherited overlay portal context.
- Native CSS and documented tokens MUST preserve compact chip styling across sizes and themes; observers, font listeners and scheduled measurements MUST be released on disposal, and inert measuring content MUST stay out of accessibility and tab order.

## DC-SHA-009 — Shared Shadcn invariants

**Requirement.** Shadcn families MUST retain upstream semantic composition while using Design Core tokens, provenance metadata, and accessible focus behavior.

### Acceptance details

- Multipart primitives must remain importable as one family.
- Owned source must preserve `data-slot` and Design Core provenance metadata where generated.

## DC-SHA-010 — Badge

**Requirement.** The Badge family MUST present compact status or category metadata with documented variants.

### Acceptance details

- The public boundary is `@lapismd/design-core/shadcn/badge`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-SHA-011 — Table

**Requirement.** The Table family MUST compose semantic tabular structure with responsive overflow and consumer-owned data.

### Acceptance details

- The public boundary is `@lapismd/design-core/shadcn/table`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-SHA-012 — Alert

**Requirement.** The Alert family MUST announce contextual feedback with semantic title, description, and visual variants.

#Destructive callout titles, descriptions and inherited metadata retain readable contrast in the Lapis dark theme as well as the default theme, including lightly tinted card backgrounds.

## Acceptance details

- The public boundary is `@lapismd/design-core/shadcn/alert`.
- An alert with a leading SVG MUST align its title in the second grid column without group marker classes.
- Normal-size destructive descriptions MUST retain the full semantic foreground tone and at least 4.5:1 contrast on supported light and dark surfaces.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-SHA-013 — Empty

**Requirement.** The Empty family MUST compose empty-state media, title, description, and actions in a readable layout.

### Acceptance details

- The public boundary is `@lapismd/design-core/shadcn/empty`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-SHA-014 — Progress

**Requirement.** The Progress family MUST represent bounded progress with accessible value semantics and controlled state.

### Acceptance details

- The public boundary is `@lapismd/design-core/shadcn/progress`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-SHA-015 — Skeleton

**Requirement.** The Skeleton family MUST provide non-interactive loading placeholders without obscuring accessible status text.

### Acceptance details

- The public boundary is `@lapismd/design-core/shadcn/skeleton`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-SHA-016 — Spinner

**Requirement.** The Spinner family MUST provide an accessible busy indicator whose size and color follow current context.

### Acceptance details

- The public boundary is `@lapismd/design-core/shadcn/spinner`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.
- The indicator MUST rotate continuously unless the user prefers reduced motion.
- Optional icon-library compatibility attributes MUST be omitted when unavailable so strict consumers do not receive explicit `undefined` values.

## DC-SHA-056 — Avatar

**Requirement.** Avatar MUST present host-owned images, emoji or initials with optional presence and circle or rounded shapes. Initials on an opaque three- or six-digit hex background MUST choose black or white with at least 4.5:1 contrast unless the host supplies `--ui-avatar-foreground`; other backgrounds retain theme foreground semantics.

### Acceptance details

- The public family MUST provide named and decorative image presentations with image-failure fallback and token-driven sizing, including larger `2xl` and `3xl` presentations for editable profile avatars; decorative images retain `role="img"` and `aria-hidden="true"` so their initials are not mistaken for a surrounding control's visible text label.
- Presence MUST remain available through an accessible label rather than color alone.
- AvatarGroup MUST default to 32px avatars and preserve supplied identity order, overlapping circle or rounded shapes, full accessible names including visible initials or emoji fallbacks and optional host-selected overflow limits, with hovered or focused participants raised above their neighbours.
- Groups MUST support every Avatar size, size overflow indicators consistently and accept optional custom member content for shared AuthorCard triggers without nested buttons or tooltips.

## DC-SHA-058 — Author Card

**Requirement.** AuthorCard MUST present host-owned identity details and actions through shared accessible hover or popover surfaces.

Mention trigger names retain visible fallback initials before the author name,
matching visible text order when avatar images are unavailable.

### Acceptance details

- Avatar and mention triggers MUST retain supplied labels, shape, presence, details and disabled actions without resolving profiles or executing application routes.
- Popover dismissal MUST restore trigger focus and viewport-bounded content MUST use shared ScrollArea with inherited semantic tokens.
- Compact trigger sizing MUST NOT shrink the identity avatar inside the author details surface; accessible trigger names MUST include visible initials or emoji fallbacks alongside the supplied author label.

- The participant story MUST retain the unchanged name `About Alex Morgan, AM` for `Alex Morgan` with its visible `AM` fallback, including after switching custom participant rendering.

## DC-SHA-059 — Reference Chip

**Requirement.** ReferenceChip MUST compose compact icon or avatar references with Badge presentation and host-owned navigation or actions.

### Acceptance details

- Full labels and descriptions MUST remain available through accessible tooltips or optional host profile previews while long inline labels truncate without changing supplied text, and trigger names MUST include visible avatar fallbacks before the label.
- Optional removal MUST be a separate labelled button and disabled references MUST never navigate or invoke callbacks.
- Mention appearance MUST preserve filled jj-store inline author geometry and semantic foreground color in Markdown; default reference appearance and native link semantics MUST remain intact.

## DC-SHA-060 — Link Preview

**Requirement.** LinkPreview MUST present supplied link data in inline, compact and rich layouts without fetching metadata.

### Acceptance details

- Unsafe protocols MUST remain noninteractive while safe links retain their destination, accessible name and keyboard focus.
- Labels, descriptions, optional media and semantic tokens MUST support narrow containers without application-specific URL classification, and link names MUST include all rendered text in reading order.

## DC-SHA-061 — Spoiler

**Requirement.** Spoiler MUST provide keyboard-accessible controlled conceal and reveal presentation for inline noninteractive content.

### Acceptance details

- Concealed content MUST be hidden from assistive technology and revealed content MUST retain its original text.
- The optional Chat spoilerExtension MUST compose safe post-parse Mira rendering for inline delimiters while leaving code and captured source text intact.
- Particle presentation MUST respect reduced motion and clean up animation frames, observers and listeners on teardown.

## DC-SHA-062 — Relative Time

**Requirement.** RelativeTime MUST present valid dates with relative text and an exact localized date tooltip using an optional supplied clock.

### Acceptance details

- Invalid dates MUST retain a readable fallback and never throw during rendering.
- Live updates MUST stop on disposal while supplied clocks, locale and absolute-date thresholds remain deterministic.
- Interactive accessible names MUST contain the visible date text together with the exact date or host-supplied context label.

## DC-SHA-063 — Avatar image request lifetime

**Requirement.** Avatar image failures MUST remain bound to their originating image request rather than live parent identity state.

### Acceptance details

- Late resource events during owner teardown MUST NOT read destroyed reactive state.
- Failure of a replaced image MUST NOT hide a newer image or select its fallback.
- Current-image failure MUST retain the existing accessible initials fallback.

## DC-SHA-064 — File Type Icon

**Requirement.** FileTypeIcon MUST render the shared Material file icon for a host-supplied filename or path without accessing file contents, filesystem or network.

The reviewed implementation MUST ship a reproducible curated artwork subset,
with the full pinned catalogue confined to development tooling. Canonical spec
checks MUST reject stale generated assets; focused bundle acceptance MUST cap
the standalone resolver at 48 KiB gzip and reject a full-catalogue runtime import.
Developer categories and personal notes, PDF/EPUB, office, media, archives,
calendars and diagrams MUST resolve without filesystem or MIME inspection.

### Acceptance details

- POSIX and Windows basenames MUST match case-insensitively, preferring special filenames and the longest supported extension; unknown or empty names MUST retain the generic file icon.
- SVG markup MUST come only from the installed icon library; icons MUST be decorative by default and expose a named image only when a title is supplied.
- The family MUST export typed props with xs/s/md/lg sizes (12/14/16/24px, md default) and audited native size/fallback-colour tokens, retain original Material colours, and document all supported variations with public-import examples.
- Default File Listing rows MUST compose this primitive at their existing 14px size in eager/virtual list, tree and package views without changing folder disclosure, selection, paging, drag or keyboard behavior.

## DC-SHA-066 — Canvas Table

**Requirement.** CanvasTable MUST provide host-controlled string-cell spreadsheet presentation through `@lapismd/design-core/shadcn/canvas-table`, without application or CSV dependencies.

### Acceptance details

- Stable host row IDs, controlled column widths and optional filtered row order MUST drive fixed headers, column letters, sheet row numbers (including the fixed header as 1 and retaining source positions after filtering), bounded canvas painting and virtualized grid semantics.
- Cell editing, range selection, address navigation, resize/autofit, wrapping, column colours, sorting, menus, and toolbar commands MUST retain the reference sheet behavior; all data mutations and undo/redo MUST remain host callbacks, and unavailable actions MUST be disabled or omitted.
- Independent numbered and checkbox gutters, cell editors and sort overlays MUST share one geometry model, keep body editors below fixed headers and track scrolling and resizing in the next rendering frame without positional transition lag, with an opaque fixed gutter paint layer above rich content even before scroll handlers execute.
- Native CSS and documented `--ui-canvas-table-*` tokens MUST support both themes, keyboard focus and multiple independent instances; new stories MUST remain `visual-pending` without baseline changes.

## DC-SHA-067 — Canvas Table row selection

**Requirement.** Optional controlled checkbox selection MUST remain independent of spreadsheet cell and range selection.

### Acceptance details

- Selection MUST use stable row IDs, survive sorting, edits and filtering, exclude a fixed first header, and prune IDs absent from the dataset.
- The header checkbox MUST toggle all filtered data rows, including offscreen rows, preserve hidden selections and derive checked/mixed state only from the filtered result; an empty result MUST disable it.
- Real Checkbox controls MUST provide accessible row names and Space activation without triggering cell edits or row commands, exclude offscreen controls from sequential focus and recover grid focus when a focused control leaves the viewport.
- A toolbar snippet MUST receive selected IDs for host actions; the component MUST NOT add built-in bulk mutations.

## DC-SHA-068 — Canvas Table module and viewport lifetime

**Requirement.** Canvas Table MUST keep its implementation modular and release every owned viewport resource on teardown.

### Acceptance details

- Every newly authored JavaScript, TypeScript and Svelte file for this family, including stories and tests, MUST contain at most 300 physical lines after formatting; a focused automated audit MUST enforce the limit.
- Geometry, painting, theme resolution, state, pointer handling, keyboard editing and visual controls MUST have distinct ownership without moving application policy into shared code.
- Canvas painting, accessible cells and row controls MUST remain bounded by the visible row/column window, with at most one additional active row for accessibility.
- Scroll and theme listeners, observers and pointer state MUST be disposed on unmount; cold browser runs MUST verify remount and independent-instance behavior.

## Structured filter extension

Canvas Table optional structured filtering and bounded type inference are specified in [Structured filters](structured-filters.md), DC-SHA-072–074. This additive UI-first slice preserves DC-SHA-066–068 and defers broad qualification until explicit user UI approval.

The review slice connects the controlled filtering configuration to the existing Canvas Table layout and accessible row controls; it preserves the existing source-row numbering and next-frame sort overlay tests.

## DC-SHA-075 — Composable data tables

**Requirement.** CanvasTable MUST support host-authored column headers, rich cells and expanded details through public snippets while retaining one geometry and accessible grid.

Its only scrolling viewport MUST compose the public ScrollArea in both axes; styled and native strategies MUST preserve grid semantics, scrollbar interaction, virtualized alignment, editing, keyboard operation and teardown.

### Acceptance details

- Optional stable-ID column descriptors MUST supply labels and header/cell snippets that replace letters/painted text, while omitted descriptors MUST preserve spreadsheet behavior.
- Controlled expanded row IDs and detail snippets MUST use measured heights shared by layout, painting, hit testing and navigation with CSS-owned horizontal anchoring and default sans UI typography; observers MUST disconnect on recycling and teardown.
- Rich content MUST be bounded by visible rows and columns, with at most one active accessibility row; native interactive descendants MUST remain operable without triggering spreadsheet commands.
- Host row/header heights, optional viewport width filling, toolbar replacement or omission and context-menu disabling MUST support read-only use without synthetic data headers or mutation commands.

## DC-SHA-076 — Scoped row selection

**Requirement.** CanvasTable MUST support controlled single/multiple, required and disabled row selection with a selectable scope independent of the displayed page.

### Acceptance details

- Existing boolean rowSelection MUST preserve its checkbox-control behavior, while single selection MUST use real radio controls; optional single selection MUST permit clearing while required selection MUST reject clearing the final row.
- A supplied selectionRowIds scope MUST cover filtered loaded rows across pages; select-all MUST preserve selections outside that scope and derive checked/mixed state from that scope.
- Disabled selection MUST suppress all selection callbacks without disabling scrolling, filtering or cell navigation; deleted IDs MUST still be pruned.
- Source row numbering and stable identity MUST survive page changes, sort, filter and column reorder, with no duplicate accessible representation.

## Composable-table implementation evidence

DC-SHA-075–076 review implementation includes bounded rich overlays, measured detail rows, native radio keyboard callbacks and explicit focus return before closing an active detail. Focused evidence remains separate from UI approval and full qualification.

Composable table stories use decorative Lucide right/down disclosure chevrons with matching Expand/Collapse labels; the fixed gutter layer reuses existing gutter paint, remains hidden from assistive technology, and leaves row controls and scrollbars operable (DC-SHA-066, DC-SHA-075).

The disclosure fixture uses the compact 24px icon-xs control and a realistic account-review detail with owner, renewal value, review date, reference and activity; expanded content stays mounted with stable height and horizontal position during scrolling (DC-SHA-075).

CanvasTable display settings MAY be host-controlled through `wrapText` and `columnColours`, with matching change callbacks; omitted flags retain the sheet toolbar's local state. Custom cell content MUST inherit the chosen column colour and wrapping, while the central row geometry accounts for up to four wrapped text lines. Explicit child control colours remain authoritative. Hosts omitting the default toolbar MAY compose their own display toggles.

Custom header snippets replacing the letter band MUST receive the same column text colour and eight-percent background tint as fixed sheet headers when column colours are enabled, restoring the normal header surface when disabled.

The approved Notebook composition is now in full qualification. Verification fixtures supply measured detail state alongside existing viewport state, and optional single-selection stories match the complete row name so row 2 cannot match row 20.

DC-SHA-075 rich-cell backgrounds, row/range selection and active/search outlines MUST share the cells' native scrolling coordinate system. Delayed viewport scroll notifications MUST NOT detach the selection paint from its content or expose stale selected rows. Default canvas-only painting remains unchanged, and custom/fallback rich cells retain the same tokens, borders and accessible grid.

DC-SHA-075–076: omitting onCellChange defines read-only row navigation. Data-cell
clicks and vertical keyboard navigation MUST select whole data rows, never cells,
column ranges or fixed header rows. Plain click selects one row; Ctrl/Meta-click
toggles additional rows, and Shift-click selects the visible-order anchor range.
Single/required/disabled rules MUST apply. Repeated unchanged selections MUST NOT
emit callbacks. Interactive descendants retain their own actions.

With row controls enabled, read-only row actions MUST update controlled selectedRowIds.
Without row controls, the component MUST retain local stable-ID row selection.
Sorting/filtering MUST preserve selected identities; deleted IDs MUST be pruned.
Ctrl/Meta+A MUST cover the filtered selection scope and preserve hidden selections.
Keyboard focus MUST identify the row, Tab MUST leave the grid normally, and editable
tables MUST retain cell editing, cell/range selection and independent checkboxes.

Read-only rich-cell row identity MUST come from its owned DOM grid cell, including coordinate-free synthetic/assistive pointers; canvas-only rows use central hit testing. Nested grids and interactive descendants MUST keep their actions isolated. Browser assertions MUST wait for the story render boundary before checking viewport attributes.
