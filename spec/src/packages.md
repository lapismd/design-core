# Package exports

DC-TOOL-009 retains zero production findings and the independent packed public
consumer audit; development admission never changes package exports or peers.

<!-- dependency-intake:framework-registry:start -->

Current registry dependency coordinates; qualification remains separate.

<!-- prettier-ignore -->
| Manifest | Dependency | Range | Locked version |
| --- | --- | --- | --- |
| `package.json` (dependencies) | `@lapismd/mira` | `~0.2.0` | `0.2.0` |
| `package.json` (devDependencies) | `@lapismd/spec-validator` | `^0.2.1` | `0.2.1` |
| `package.json` (devDependencies) | `@lapismd/storybook-addon-visual-delta` | `0.1.5` | `0.1.5` |

Manifest, peer and integrity facts SHA256: `82c9f9b74449becf9e82ce2650ff0d25c89c68edaade1385a092ece5833af819`.

<!-- dependency-intake:framework-registry:end -->

Source package version: `0.16.0` (`@lapismd/design-core`).

The DC-TOOL-006 runtime guard binds the source-owned root version/changelog
command, canonical-version helper, pnpm and formatter policy. Native version
preparation refreshes only the declared current-version fact in this chapter
and Architecture after Changesets, so the generated PR satisfies strict main
spec-first coverage. Package graphs, exports and historical evidence are retained.

DC-TOOL-007 completion wake-ups retain those package gates and publication
notifications; a hint prompts authoritative discovery rather than admission.

The activation cohort consumes published Mira `~0.2.0` through a normal registry
range and lockfile. This keeps Code Editor, YAML Editor and Chat on the same
renderer line used by the deferred-plugin consumers. Existing public exports,
CodeMirror ownership and host-controlled preview hooks remain unchanged.

<!-- dependency-automation-policy -->

Dependency update PRs from the trusted LapisMD App, Dependabot or Renovate MAY skip specification checks using the PR author rather than the rerun actor. Functional checks remain required. The shared `lapismd/dependency-automation` coordinator proposes published first-party npm updates with Changeset release intent where required; it does not merge, publish, sign or deploy. This CI policy changes no runtime or public contract in this chapter.

The Notebook support patch retains all public exports. Stable custom status
mounts, Explorer reveal-focus ownership, themed Button foreground and visible
column fitting are included together from the independently verified Notebook
source candidate. Publication requires the combined source and packed-consumer
gates; unrelated unfinished feature and release candidates remain preserved.
The editor-association matcher consumes registry `minimatch@^11.0.3`, excluding
the globparts-amplification advisory affecting older majors. Matching,
validation and specificity retain the existing public behavior; the packed
production audit keeps its existing fail-closed policy.

Version 0.6.0 consumes the consolidated transcript, footer and presentation
Changesets through the normal release-version command. Existing public import
paths remain available; package publication still requires the verified archive.
Every runtime dependency uses a valid semver version or range, including the
exact qualified Vaul Svelte prerelease rather than a floating distribution tag.

Root development tooling consumes `@lapismd/spec-validator` at `^0.2.1` from
npm. That pin stays outside the published package graph. The release test
script also covers the packed npm environment helper; that helper is not part
of the published package graph.

The additive `./forms/file-path-input` export and Forms barrel expose FilePathInput and its props; Workspace Settings exports quantity and filePicker metadata without changing existing persisted field kinds.

The clean archive consumer exercises reconciled ToolCalls disclosure names and
bundled light/dark CodeBlock syntax colors through their public family exports.

The Chat barrel additionally exports TranscriptFooter, MessageQueue, PromptContext
and promptElementsExtension. ComposerStatusBanner remains owned by the existing
AI Composer family and is re-exported through Chat. XML syntax highlighting uses
the declared registry dependency `@codemirror/lang-xml`; recorded-session data,
adapters and avatar assets use `.stories.fixture.*` names and MUST be omitted
from published archives. Packed acceptance exercises the new public footer,
queue and XML context exports in cold development and production consumers.
The same public archive acceptance covers versioned sent-comment edits, valid
timestamp metadata and docked MarkdownComposer toolbar teardown/remount.

The additive `./shadcn/canvas-table` family exports CanvasTable, its host-neutral
row, command and props types, and documented token names. Canvas Table authoring
fixtures remain excluded from the published package; consumer adoption is separate.

The focused `shadcn/tag-list` family exports TagList and its item/props types.
Strict source consumers cover the same existing wildcard export boundary.

The app-component promotion batch adds the Chat entry point and qualifies
published Mira `~0.1.1`, including its public TableReader contract and `lineNumbers` opt-out.
The Chat entry point also exports MarkdownComposer, MessageActions and the
shared ReactionBar while retaining existing AI compatibility imports. CommentComposer
and its neutral source, props and focus/selection handle are also exported from Chat.
Transcript, HistoryEdge, CommentQueue, TranscriptController and their neutral
models join this entry point. Rootless TranscriptContent and TranscriptToolContent
allow hosts to render captured details in an inspector without replacing the
main conversation viewport or introducing a shell dependency.
Responsive Tabs and Avatar use family exports; Avatar
Picker uses Forms and Topbar uses Shell. Consumer adoption remains deferred.

Avatar Picker also offers `./forms/avatar-picker` for focused source consumers,
matching the existing focused Forms entry-point pattern. The built Forms barrel
remains its standard import and is verified through the packed consumer.

The root package manifest defines the supported import boundaries. Family barrels may expose compound parts, controllers, tokens, and types.

`./shadcn/emoji-picker` exports the generic picker, custom/Unicode option types,
default suggestions and tokens. AI experimental imports remain aliases to that
same component. Published Emoji Mart runtime and data dependencies load only
for the full picker; restricted and suggested-only selections stay lightweight.

## Public surface coverage

| Surface                 | Public boundary  | Requirement |
| ----------------------- | ---------------- | ----------- |
| Root styles and themes  | Package exports  | DC-PKG-001  |
| Shadcn exports          | Package exports  | DC-PKG-002  |
| Forms exports           | Package exports  | DC-PKG-003  |
| AI exports              | Package exports  | DC-PKG-004  |
| Filter exports          | Package exports  | DC-PKG-005  |
| Shell exports           | Package exports  | DC-PKG-006  |
| Workspace exports       | Package exports  | DC-PKG-007  |
| Private workspace tools | Package boundary | DC-PKG-008  |
| Versioned package       | npm artifact     | DC-PKG-009  |
| Diff exports            | Package exports  | DC-PKG-010  |
| Validation pipeline     | Repository CI    | DC-PKG-011  |

## DC-PKG-001 — Root styles and themes

**Requirement.** The Root styles and themes family MUST expose shared styles, Storybook styles, theme assets, catalog-layout helpers, and canonical Storybook reference fixtures at their documented subpaths.

### Acceptance details

- Each export, including the canonical Storybook App Shell reference fixture, must resolve to tracked source or the documented workspace build output; the fixture MUST render the same Design Core-owned composition used by the two-expanded-sidebars scenario and expose bounded content extension points, including an optional right-sidebar toggle, so consumer catalogs do not copy shell markup or styling.
- Reusable form families MAY expose focused public subpaths that avoid loading unrelated forms from the barrel.
- Package checks must fail when the mapped entry point is stale or missing.
- Tool-only dependencies, including declarations for test-only DOM fixtures, must remain outside runtime exports and be pinned where reproducibility requires it.

## DC-PKG-002 — Shadcn exports

**Requirement.** The Shadcn exports family MUST resolve each `./shadcn/*` family and the documented token subpaths.

### Acceptance details

- The export must resolve to tracked source or the documented workspace build output.
- Package checks must fail when the mapped entry point is stale or missing.
- Strict clean consumers must type-check composed Shadcn source exports without relaxing optional-property checks.

## DC-PKG-003 — Forms exports

**Requirement.** The Forms exports family MUST resolve the forms barrel, core API, tokens, styles, and compatibility component subpaths.

### Acceptance details

- DialogFrame, ConfirmDialog, and ConfirmButton MUST expose focused source subpaths verified with strict consumer compiler settings.

- The export must resolve to tracked source or the documented workspace build output.
- Package checks must fail when the mapped entry point is stale or missing.
- Strict clean consumers must type-check stable and experimental AI source exports without relaxing optional-property or indexed-access checks.

## DC-PKG-004 — AI exports

**Requirement.** The AI exports family MUST resolve stable chat, token, and explicitly experimental entry points without mixing their stability promises.

### Acceptance details

- Opt-in message virtualization MUST declare `@tanstack/svelte-virtual` as a normal runtime dependency and export its consumer-facing position contract through the stable chat entry point without requiring a consumer migration.

- The export must resolve to tracked source or the documented workspace build output.
- Package checks must fail when the mapped entry point is stale or missing.

## DC-PKG-005 — Filter exports

**Requirement.** The Filter exports family MUST resolve filter chrome, query-language helpers, and the compatibility SearchFilterBar entry point.

### Acceptance details

- The export must resolve to tracked source or the documented workspace build output.
- The focused Search Filter Bar source export must carry the runtime and type dependencies needed by a clean strict consumer.
- Composed filter source exports must omit unavailable optional callbacks instead of forwarding explicit `undefined` values.
- Package checks must fail when the mapped entry point is stale or missing.

## DC-PKG-006 — Shell exports

**Requirement.** The Shell exports family MUST resolve the App Shell family and shell token entry points.

### Acceptance details

- The export must resolve to tracked source or the documented workspace build output.
- Package checks must fail when the mapped entry point is stale or missing.

## DC-PKG-007 — Workspace exports

**Requirement.** The Workspace exports family MUST resolve the workspace barrel, tokens, and each documented framework, component, panel, and plugin subpath.

### Acceptance details

- The export must resolve to tracked source or the documented workspace build output.
- Package checks must fail when the mapped entry point is stale or missing.

## DC-PKG-008 — Private workspace tools

**Requirement.** Design Core MUST NOT include private workspace packages in its root workspace, runtime manifest, release manifest, Storybook host configuration, or public package artifact.

### Acceptance details

- Private documentation or automation packages must live in their own repository or package release boundary.
- Root package checks must fail when the removed private Docs MCP package is reintroduced into release configuration.
- The package artifact must stay focused on Design Core source, styles, docs, and metadata.

## DC-PKG-009 — Versioned package artifact

Prepared CSS follows DC-CSS-008 in both archive profiles. Public import names
remain stable, and referenced fonts ship with their licenses. CSS authoring
dependencies belong to development tooling rather than the installed runtime.

Release inputs retain only changesets not already represented in the published
changelog. Historical workspace integration must not reintroduce consumed
changesets or repeat their version bumps and release notes.

The cold public-archive consumer MUST inherit the owner's exact pnpm
package-manager binding and verify its actual executable version before
installation. Running outside the source workspace MUST NOT select Corepack's
global default or change the retained dependency-patch contract.
The public consumer MUST also exercise the destructive alert description in its
existing light/dark development and production acceptance, preserving the full
semantic foreground qualified by DC-SHA-012 and DC-CSS-004.

Current published release: npm Core **0.7.3** contains the captured JSON, Swipe
teardown and Problems Escape repairs plus the authorized tracked Bits patch.
Source PR #42 and version PR #45 are merged. The version head and merged release
source each pass all 11 protected CI checks; clean packed-consumer validation,
trusted publication, registry-byte/integrity verification, npm signatures and
source-bound SLSA provenance pass. The package tag and GitHub release point to
`1ff36f37c165a3496be4826be48b048fc812e38e`. Its corrected Shell acceptance uses
the documented immediate cleanup action after selection, preserving the separate
cancellable scheduled-dismissal contract and its assertions. Exact identities
and retained failure history are in
[the publication evidence](../records/2026-10-31-shell-preview-readiness.md#verified-073-publication).

Remaining acceptance belongs to the final registry cohorts in the consuming
repositories. Core's remaining dependency backlog is removal of the temporary
patch after the upstream registry and complete acceptance gates below pass.

[Bits UI PR #2264](https://github.com/huntabyte/bits-ui/pull/2264) has
passing primary checks and awaits maintainer merge and an actual npm release.
The user authorizes a temporary tracked pnpm patch against released Bits UI
2.20.2 while that upstream release is unavailable. The shared patch MUST retain
the existing Link Preview timer/listener and Slider teardown corrections and add
the exact identical-container FocusScope guard from owner commit `692fbdf5`.
Every application or package-test root MUST explicitly configure the same
version-bound patch and freeze its lockfile; Core's published pnpm metadata does
not propagate into downstream installations. Core's published Bits UI dependency
MUST pin the exact qualified version, and archive intake MUST reject wider or
different requirements before installing the consumer. Both retained-source release and
prepared local archive profiles MUST ship the checksum-bound patch and
installation/removal provenance with their public artifacts. Remove the
patch only after a released dependency contains all retained fixes and complete
source/public-consumer acceptance passes without it. Qualification with the
explicit temporary patch MUST rerun the exact
32-case Linux family boundary, complete nonvisual/package qualification and
protected source/version PR checks before publication. Prepared owner archives
MUST NOT satisfy the registry gate. Commands, counts and retained cross-browser
limits are in [the original repair record](../records/2026-10-31-required-reader-swipe-release.md).
Historical preparation archives preserve source evidence; they do not satisfy
the separate final registry-consumer gate.
The [temporary patch record](../records/2026-10-31-temporary-bits-patch.md)
retains exact registry identities, source snapshots and before/after receipts.

**Requirement.** Design Core MUST be packable as a public versioned source artifact whose manifest uses semver for runtime dependencies, and release automation MUST stop for manual bootstrap until the npm package exists.

The clean packed production graph MUST contain zero audit findings. The
published Mira 0.1.4 private math repair removes the former KaTeX dependency
path, so the October 11 advisory exception is retired. The gate MUST reject
that former finding and every other advisory, invalid responses, inconsistent
counts and command failures. Complete audit JSON MUST remain under `.release/`.
Mira's separate Mermaid cohort acceptance MUST NOT apply to Design Core.

### Acceptance details

- Mira must resolve through the published npm range `~0.2.0`, which admits compatible pre-1.0 patch releases and requires its private patched math runtime; the authorized temporary Bits UI patch MUST bind released `2.20.2`, retaining its Scroll Area and text-selection teardown fixes; optional search tooling remains outside the normal validation dependency graph.
- Published development tooling dependencies must use npm semver ranges; pull requests and pushes to `main` must run the complete nonvisual check suite before the full and production-only dependency audits, using GitHub Actions that do not depend on the deprecated Node.js 20 action runtime.
- The tarball must omit repository-only files and tolerate bounded npm metadata and released-tarball visibility delays during post-publication verification; each tarball retry must use a clean consumer, and unrelated install failures, integrity failures and signature/provenance failures must remain fatal.
- Package checks must pack source even when its version is already published; registry and local archives must prepare rune modules and declarations, preserve public import names, and pass cold Svelte dependency prebundling plus bound Composer Input handle teardown with declared dependencies and zero Svelte diagnostics; the clean packed production graph must pass its independent audit with zero findings.

## DC-PKG-010 — Diff exports

**Requirement.** The Diff exports family MUST resolve the Diff barrel and documented token subpaths.

### Acceptance details

- The export must resolve to tracked source or the documented workspace build output.
- Package checks must fail when the mapped entry point is stale or missing.

## DC-PKG-011 — Parallel validation pipeline

**Requirement.** Pull requests and pushes to `main` MUST fan out the complete nonvisual validation suite into independent blocking lanes before one stable aggregate result.

### Acceptance details

- Governance, quality, unit, static Storybook, Storybook interaction, Workspace pointer, Shell pointer, Shadcn pointer, and AI browser lanes must run independently.
- Cacheable lanes must use the signed Turbo cache contract and publish cache summaries.
- Full and production dependency audits must run after every nonvisual lane succeeds.
- CI must not run screenshot comparison; explicit local visual scripts remain available, and maintained Node.js 24-compatible actions must be used.

## Community component boundaries

AvatarGroup extends the Avatar wildcard family; AuthorCard, ReferenceChip, LinkPreview, Spoiler and RelativeTime use their Shadcn family exports. Forms exports QuantityInput through its barrel and forms/quantity-input, while Chat exports ThreadPanel and neutral composer suggestion models.
Compact AvatarGroup composition is covered by strict source consumers and the
clean packed fixture, including aligned member/overflow sizing and activation of
a separate reply control without nested buttons.
Workspace sidebar and bottom-panel imports are also exercised with both states,
retaining the default PanelToggle button and fixed standard icon without Tailwind.

The FileTypeIcon wildcard family uses the framework-neutral MIT `material-file-icons` development-only asset source pinned to 2.4.0; it adds no React dependency or consumer source scan.

Structured filters add the focused shadcn/filter-builder export and Filter compatibility re-export; Canvas Table adds inference and filtering types. Public additions remain source-consumer compatible and require packed verification after UI approval (DC-SHA-069–074).

The implemented focused Filter Builder source entry point and Filter re-export share one implementation and a strict source-consumer check. Package version and registry dependency ranges remain unchanged during UI review; packed qualification is explicitly deferred.

Composable table public column/context/selection types extend the existing CanvasTable export under DC-SHA-075–076. FilterOperator custom validation extends the existing FilterBuilder entry point under DC-SHA-077. Existing defaults and entry points remain compatible.

The additive `./workspace/kanban` family exports KanbanBoard, KanbanColumn, KanbanCard, KanbanCardDetail, KanbanColumnView, their data types and the shared swatch palette. It is deliberately not re-exported from the workspace barrel: `@dnd-kit/dom` reads `ResizeObserver` at module scope, which node and jsdom barrel consumers do not provide. The family consumes the published `@dnd-kit/svelte` and `@dnd-kit/dom` packages for drag & drop. Stories, docs fixtures and example sources remain excluded from the published package; consumer adoption is separate (DC-WS-085).

The Kanban subpath additionally exports generic card metadata, badge and snippet
contracts, `KanbanActivityView`, timeline projection and explicit anchor
resolution; the workspace barrel remains excluded (DC-WS-086, DC-WS-087,
DC-WS-088, DC-WS-089).

## Compatible dependency refresh

The dependency lock MUST resolve patched `minimatch` and `ws` versions within
the existing registry ranges. The production and development audit gates
continue to apply to the resolved graphs.

## Version preparation

Version PR authentication follows DC-TOOL-006 while preserving the existing
Changesets version recipe, release guards and downstream publication approvals.
No package version or release intent is manufactured to test authentication.

The root-only validator patch preserves DC-PKG-008 and every public import,
component, renderer, package version and publication gate. Its normal registry
range and lock resolve 0.2.1, with no production dependency or release intent.
The [validator intake record](../records/2026-11-16-validator021-main-handoff.md)
retains the actual two-finding main-range regression and owner validation;
trusted-bot PR exemptions do not substitute for main canonical coverage.
