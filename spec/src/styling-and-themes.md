# Styling and themes

Radio Group paints through public `--ui-radio-group-*` tokens and imports its
family defaults from the shared stylesheet (DC-SHA-065).

Prompt Context uses logical inline body padding beyond the parent disclosure
label to make XML and nested Markdown hierarchy visible (DC-CHAT-010).

Transcript fenced code reuses captured-reader spacing: one shared code frame,
a padded language/copy header and the existing code-body inset, inline comment
cards and fold controls. The frame adds no second body inset.

Design Core styling is native CSS driven by semantic tokens. Themes and consumers may customize documented tokens without depending on private DOM selectors. Diff surfaces read `--ui-diff-*` defaults from `src/shared/diff/diff.tokens.css`.

Transcript plain custom blocks omit the wrapper border and inset through the
public block surface option (DC-CHAT-006); hosts own result rendering.

Composer Drawer uses native CSS to keep collapsed summaries compact while
retaining its overlap beneath the rounded Composer body (DC-AI-011).

File Listing exposes `--ui-diff-file-listing-row-gap` (default `2px`) for
separation between eager and virtualized rows.

Settings headings default to bold 700 in both workspace tokens and the Lapis
theme while retaining the shared sans family (DC-WS-069). Hosts supply full
window-control clearance through `--ui-workspace-window-controls-overlay-inline-start`
for maximized groups (DC-WS-070); ordinary chrome retains its ribbon-adjusted inset.

Panel Toggle exposes compact button/icon geometry and reversible motion through
`--ui-panel-toggle-*` tokens imported by the shared stylesheet. Its icon inherits
currentColor, reduced-motion preferences and Button focus semantics.

## Public surface coverage

| Surface               | Public boundary | Requirement |
| --------------------- | --------------- | ----------- |
| Native CSS            | Styling         | DC-CSS-001  |
| Design tokens         | Styling         | DC-CSS-002  |
| Theme surfaces        | Theme           | DC-CSS-003  |
| Accessibility styling | Styling         | DC-CSS-004  |
| No utility leakage    | Styling         | DC-CSS-005  |
| Visually hidden text  | Styling         | DC-CSS-006  |
| Lapis workspace sans  | Theme           | DC-CSS-007  |
| Prepared browser CSS  | npm artifact    | DC-CSS-008  |
| Grayscale smoothing   | Styling         | DC-CSS-009  |

## DC-CSS-001 — Native CSS

**Requirement.** The Native CSS family MUST use authored CSS and shared tokens as the production styling contract.

### Acceptance details

- Consumers may override documented semantic tokens without depending on private selectors.
- Workspace view tokens MUST expose resolved primary and secondary backgrounds so movable views can preserve contrast without placement selectors.
- Styling validation must distinguish source ownership from Storybook-only presentation.
- Expanded inline formatting MUST scroll inside its own action row without widening the page or displacing the send control.

## DC-CSS-002 — Design tokens

**Requirement.** The Design tokens family MUST provide semantic custom properties for color, spacing, typography, radius, focus, and component-specific extension points.

### Acceptance details

- Consumers may override documented semantic tokens without depending on private selectors.
- Styling validation must distinguish source ownership from Storybook-only presentation.
- `src/styles.css` MUST import each shadcn family's `*.tokens.css`, including project-authored families such as `command-view`.
- `src/styles.css` MUST import the shared workspace desktop drag-region stylesheet so `data-desktop-drag-region` maps to native `app-region` surfaces.

## DC-CSS-003 — Theme surfaces

**Requirement.** The Theme surfaces family MUST apply supported visual themes through documented attributes and shared style entry points.

### Acceptance details

- Consumers may override documented semantic tokens without depending on private selectors.
- Styling validation must distinguish source ownership from Storybook-only presentation.
- Compiled palette anchors `--color-white` and `--color-black` MUST be defined on `:root`, not only inside `@theme inline`.

## DC-CSS-004 — Accessibility styling

**Requirement.** The Accessibility styling family MUST retain visible focus, forced-colors, reduced-motion, disabled, invalid, and high-contrast behavior where relevant.

### Acceptance details

- Consumers may override documented semantic tokens without depending on private selectors.
- Styling validation must distinguish source ownership from Storybook-only presentation.
- Small warning-tag labels, tool-failure text, destructive alert titles, descriptions and inherited metadata (including tinted card surfaces), destructive menu actions and deletion counts MUST retain at least 4.5:1 contrast on Lapis light and dark surfaces, using existing destructive and foreground semantics that remain effective beside generic dependency slot styles.
- Transcript links and link Button labels MUST use foreground semantics and underlines so a primary fill colour cannot reduce text contrast on dark surfaces.

## DC-CSS-005 — No utility leakage

**Requirement.** The No utility leakage family MUST keep Tailwind utility syntax out of owned production Svelte, TypeScript, and CSS sources.

### Acceptance details

- Consumers may override documented semantic tokens without depending on private selectors.
- Source and conversion gates MUST inspect standalone stylesheets and Svelte style blocks, including nested compound selectors, before artifacts can be emitted.
- Conversion MUST replace every owned utility and marker in a selector together; unknown relationships MUST fail rather than leave unreachable rules.
- Grouped card, tab and toggle states, field/label disabled states, and section dividers MUST work through semantic attributes without utility marker classes.

## DC-CSS-006 — Visually hidden text

**Requirement.** The public runtime stylesheet MUST hide production `sr-only` content without requiring a consumer Tailwind source scan.

### Acceptance details

- Accessible names must remain available to assistive technology.
- Linked application builds must not display icon-button labels or hidden dialog headings.

## DC-CSS-007 — Lapis workspace sans

**Requirement.** The Lapis theme MUST bind `--ui-workspace-font-sans` through the brand `--font-sans` stack so AppShell, Settings, explorer, and other workspace chrome share the same sans family as forms.

### Acceptance details

- The token MUST start with `var(--font-sans)` and MAY keep system and emoji fallbacks after that family.
- Theme contract tests MUST reject a system-ui-only `--ui-workspace-font-sans` stack.

## DC-CSS-008 — Prepared browser CSS

**Requirement.** Published style entry points and component styles MUST work
without consumer Tailwind compilation or source scanning.

### Acceptance details

- Package preparation MUST resolve compiler directives and stylesheet dependencies, retain required theme defaults and keyframes, and package referenced font assets.
- Prepared CSS MUST contain no Tailwind directives, package stylesheet imports, or generated utility selectors; semantic selectors, native accessibility helpers, private generated variables, and standard CSS at-rules remain supported.
- Cold development and production consumers MUST verify fonts, component geometry, focus, and light/dark presentation using only the Svelte Vite plugin.
- Internal authoring and conversion tools MAY use Tailwind, but preparation MUST NOT scan consumer files or include Storybook utility classes in runtime output.

## DC-CSS-009 — Grayscale font smoothing

**Requirement.** The global stylesheet MUST render text with grayscale font smoothing on macOS, so application chrome and canvas-drawn text match native stroke weight.

### Acceptance details

- `src/styles.css` MUST set `-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale` on the document root.
- Components MUST inherit the setting rather than restating it.

## Styling implementation guide

Layer-specific contracts remain in
[`Forms and shared UI`](forms/guidance.md),
[`Shadcn guidance`](../../docs/agent/shadcn.md), and the Storybook Guidance
pages.

### Principles

1. **Theme first** — global look comes from `src/theme.css`: `--background`,
   `--primary`, `--border`, `--radius`, and related semantic values.
2. **Public tokens next** — layers expose overrideable `--ui-*` custom
   properties. Hosts restyle by setting variables, not by merging utility
   classes.
3. **Colocated CSS paints** — component layout and chrome live in sibling CSS,
   reading tokens through `var(--…)`.
4. **Semantic hosts** — mark roots with `data-ui-component`, `data-ui-part`,
   and shadcn `data-slot` or axis attributes. Prefer semantic class names over
   utility strings.
5. **Reuse primitives** — use `@lapismd/design-core/shadcn/<family>` for generic
   buttons, inputs, sheets, and popovers.
6. **No Tailwind in sources** — retained component sources must not contain
   utility-class strings, `cn("…")` layout merges, or `tailwind-variants`.

### Token layers

| Layer               | Prefix                         | Defaults                                          |
| ------------------- | ------------------------------ | ------------------------------------------------- |
| Theme               | `--background`, `--primary`, … | `src/theme.css`                                   |
| Shadcn family       | `--ui-<family>-*`              | `<family>.tokens.css`                             |
| Forms               | `--ui-form-*`                  | `src/shared/forms/form.tokens.css`                |
| Filter and AI       | `--ui-*` / `--ui-ai-*`         | colocated CSS and token maps                      |
| Diff                | `--ui-diff-*`                  | `src/shared/diff/diff.tokens.css`                 |
| Structural shell    | `--ui-shell-*`                 | `src/shared/shell/shell.tokens.css`               |
| Workspace framework | `--ui-workspace-*`             | `src/shared/workspace/workspace.tokens.css`       |
| Desktop drag        | `data-desktop-drag-region`     | `src/shared/workspace/workspace-desktop-drag.css` |

Set public tokens on `:root` or an appropriate shared ancestor such as
`.ui-structured-form`. Do not rebind a token on the same component host that
consumes it; that blocks ancestor overrides. Defaults belong on `:root` or the
layer ancestor, while paint rules read `var(--ui-…, fallback)`.

Shell geometry includes `--ui-shell-mobile-sidebar-width`; its
`min(22rem, 86cqw)` default follows the bounded shell container rather than the
global viewport. `--ui-shell-desktop-min-main-width` protects the center stage
before constrained desktop moves lower-priority sidebars into overlays.

Add a public token only when existing semantic tokens cannot express the
paint. Document the subset each component reads.

### Component layout

```text
src/shared/<layer>/<family>/
  Component.svelte
  Component.css
  Component.stories.svelte
  *.tokens.css / *.tokens.ts
```

- Drive variants with `data-variant`, `data-density`, and similar attributes.
- Preserve shadcn `data-ui-component` and `data-slot` attributes when composing
  families.
- Style nested primitives from the parent family CSS through semantic
  selectors.
- Form-specific chrome may use semantic elements painted with `--ui-form-*`.

Do not add per-call-site utility props such as `bodyClass="px-6 py-5"`. Prefer a
typed variant or density prop backed by native CSS. Do not copy upstream shadcn
files by hand to bypass `pnpm ui:add`.

### Stories and docs

Stories may use host Tailwind for demonstration layout; stories and
`examples/` are excluded from the source gate. Forms Docs pages include their
colocated CSS file and a token table generated by
`node scripts/generate-form-docs.mjs`. Shadcn families document
`--ui-<family>-*` customization in their docs.

### Enforcement

`pnpm check:no-tailwind` scans these retained source roots:

- `src/shared/ai`
- `src/shared/filter`
- `src/shared/forms`
- `src/shared/shadcn`
- `src/shared/shell`
- `src/shared/workspace`

The markup detector is `scripts/lib/no-tailwind-utilities.ts`; CSS selectors use
`scripts/lib/style-utilities.mjs`. `sr-only`,
`not-sr-only`, and marker `cn-*` classes are allowed.

`data-ui` pairing is covered by `src/lib/data-ui-contract.ts`, and `ui:add`
refuses leftover utilities after native-CSS conversion.

### Checklist

1. Classify the layer with `pnpm ui guide layers` and
   [`Component inventory`](component-inventory.md).
2. Prefer an existing shadcn control for generic UI.
3. Add or update colocated CSS using public tokens.
4. Stamp `data-ui-component` and `data-ui-part`.
5. Document the tokens the component reads.
6. Run `pnpm check:no-tailwind`, focused story checks, and the repository gate.

Dialog recipes consume runtime container and text tokens explicitly defined in the theme so packaged consumers retain geometry without generating Tailwind utilities.

Chat typography exposes `--ui-ai-chat-type-scale` (default 1) on a shared
ancestor. It scales chat text and text line heights without scaling geometry,
leaving browser zoom independent and retaining mobile composer minimum sizing.

Card Header/Footer and block-aligned Input Group Addon accept
`data-divided="true"` for a section divider with the corresponding inset.
Disabled label groups use `data-disabled="true"`; disabled native controls
before their label need no peer marker. Field relationships use `data-slot`.

Chat is included in the native-CSS source audit. MarkdownContent uses public
Mira embedded-preview tokens and its own typography, width and block-gap tokens.

MarkdownComposer, MessageActions and Reactions own their CSS and semantic tokens;
Mira root composition and public CodeMirror APIs supply editor presentation without
Tailwind tooling or private editor overrides.

MarkdownComposer exposes `--ui-markdown-composer-editor-padding` (0.5rem framed,
0 document) for its full-width editor inset, alongside min-height and max-height.
It composes Mira's public file-margin and line-width tokens on the CodeMirror
root, avoiding the document surface's centered readable-width default.
Document mode supports `--ui-markdown-composer-document-min-height`
(`max(16rem, 45vh)`), prose font-family/font-size/line-height tokens and
avatar-width/avatar-gap tokens. Document height grows naturally unless a host
sets max-height; its text, actions and hint share the avatar gutter.

CommentComposer owns its compact card and captured-source quote styles through
`--ui-comment-composer-*` tokens. It uses public MiraCodeEditor tokens and
CodeMirror APIs, and the shared ScrollArea for bounded source quotes.
Its source quote follows Mira's body size (default 14px) and its draft uses 1rem;
both inherit the host sans font, with separate quote/editor typography tokens.

Transcript retains the jj-store reference geometry using native family-owned CSS,
private `ui-transcript-*` classes and public `--ui-transcript-max-width` (62rem),
`--ui-transcript-font-size` (0.875rem) and `--ui-transcript-line-height` (1.65).
Avatars use a 24px column and an 8px content gap. Host fonts and semantic colors
remain inherited; captured code/patch typography stays separate from prose.
Rendered transcript Markdown, standalone comment queues and rootless inspectors
share `--ui-transcript-markdown-padding` (0),
`--ui-transcript-markdown-font-size` (1em),
`--ui-transcript-markdown-line-height` (1.55) and
`--ui-transcript-paragraph-spacing` (0.45rem). These compose the public Markdown
tokens without adding Mira's document inset or a second comment-editor card.
`--ui-transcript-foreground` binds the host palette before Mira reader scopes;
`--ui-transcript-comment-font-size` defaults to the surrounding transcript prose
size (`--ui-transcript-font-size`, 0.875rem) for rendered comments, quotes and
comment editors, and
`--ui-transcript-list-spacing` defaults to 0 for compact quoted lists.
`--ui-transcript-tool-row-gap` defaults to 0.25rem. Tool/group icons come from
explicit host components; errors and running states retain their status icons.
TranscriptFooter exposes `--ui-transcript-footer-gap` (0.75rem) and
`--ui-transcript-footer-padding` (0.5rem 0.75rem); MessageQueue exposes
`--ui-transcript-queue-opacity` (0.7). Optional author popovers use the shared
Popover and ScrollArea, retaining host-owned details/actions and focus restoration.

ComposerStatusBanner owns the existing attached curved status treatment for
Composer, transcript comments and the fixed footer. Error, warning, info and
success use semantic tokens. `--ui-composer-status-radius`,
`--ui-composer-status-padding`, `--ui-composer-status-background` and
`--ui-composer-status-foreground` allow host composition; defaults preserve
Composer's existing radius and padding tokens. PromptContext owns its escaped
XML tag/disclosure styling and delegates safe Markdown to Mira's public extension
API; tag syntax uses the public `--ui-code-syntax-*` colours and host fonts.
Root Markdown uses the same logical inset as top-level XML labels, while
expanded bodies retain their separate nested indentation.

Default code syntax colors ship as ordinary CSS with light root defaults and
readable dark defaults inside `.dark`. CodeBlock span/range highlights,
unchanged diff context and contextual syntax share these tokens. Explicit
syntax themes and host token overrides retain ownership of their palette;
changed diff rows keep their separate readable-foreground contract.

Dark Message Metadata error text mixes the existing destructive and foreground
semantics for readable small status labels on conversation and muted surfaces.
Its status label and icon remain the error indication; the light palette and
the theme's destructive background color retain their existing roles.

Community presentation additions use native component-owned CSS. Public tokens
use --ui-avatar-group-_, --ui-author-card-_, --ui-reference-chip-_,
--ui-link-preview-_, --ui-spoiler-_, --ui-relative-time-_, --ui-quantity-input-_, --ui-cron-editor-_, --ui-condition-editor-\_
and --ui-thread-\_ prefixes; defaults retain jj-store geometry and semantic
colours. Composer suggestions use the public CodeMirror completion surface.

AuthorCard's default md trigger uses `--ui-author-card-avatar-size` (2.25rem),
matching jj-store's 36px author identity; other sizes retain Avatar dimensions.
AvatarGroup defaults to 32px and its overflow count follows the chosen size,
unless `--ui-avatar-group-overflow-size` is supplied.

Workspace footer safe-area tokens (DC-WS-028) default to `0px`:
`--ui-workspace-safe-area-inline-start`, `--ui-workspace-safe-area-inline-end`
and `--ui-workspace-safe-area-block-end`. The larger inline inset protects both
edges without shifting the centre. The bottom inset adds to the footer track,
retaining the full-width background and ordinary content height. Hosts own
platform/window values; plugins need no clearance padding.

FileTypeIcon exposes `--ui-file-type-icon-size` (explicit override of the selected preset), named xs/s/md/lg preset tokens (12/14/16/24px, md default) and `--ui-file-type-icon-fallback-color` (`var(--muted-foreground)`). Material artwork retains its original colours; File Listing sets its existing 14px slot through the size token.

Canvas Table imports documented `--ui-canvas-table-*` defaults through the shared
stylesheet and resolves those tokens into its canvas paint theme (DC-SHA-066).

Structured Filter Builder uses native CSS and --ui-filter-builder-background, --ui-filter-builder-border, --ui-filter-builder-radius, --ui-filter-builder-gap and --ui-filter-builder-width tokens, inheriting existing control, focus and overlay tokens (DC-SHA-069–074).

The Filter Builder token defaults are popover background, border, radius, a 0.5rem condition gap and min(48rem, calc(100svw - 1rem)) suggested panel width. Table popovers apply viewport bounds and reuse the inherited nested portal contexts.
Hosts may also set `--ui-workspace-window-controls-overlay-inline-end` and
`--ui-workspace-window-controls-overlay-height` in viewport CSS pixels. Top
headers reserve their own intersection with those control regions; a zero
height disables overlay geometry.

Kanban Board ports the legacy Fizzy board stylesheet into colocated native CSS. The `--ui-kanban-*` theme layer defaults bind to host theme tokens with `.dark` overrides; per-lane accents flow through the local `--column-color` and `--card-color` variables. The default column swatch palette keeps the legacy hues darkened to their 700-level equivalents so white card-tab and count text retains WCAG AA contrast. The card meta grid adds an icon-matched strut so neighbouring cells share one line-box height and their bottom borders stay continuous, and applies the 0.5rem leading cell padding the legacy markup intended for its icon and priority cells — deliberate alignment and spacing fixes over the legacy reference, whose icon cell staggered the shared border and whose layered `pl-2` utilities never applied (DC-WS-085).
