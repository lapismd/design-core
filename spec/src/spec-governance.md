# Specification governance

Existing dependency version updates and lockfile refreshes MAY omit canonical
edits for every author on PRs and main. Complete before/after content determines
the exemption; implementation, scripts, identities and dependency scope changes
retain mapped requirements. Functional, audit, packaging and release gates remain
required. Manifests and lockfiles own current versions.

DC-TOOL-009 protects `.github/development-audit-policy.json` under Tooling.
Disabled proposal data cannot replace the required audit or explicit HIGH decision.

DC-TOOL-008 protects `.github/dependency-automation/canonical-intake.json`
alongside its independent functional checker. Its source mappings retain all
existing architecture, package and tooling owners; trusted bot specification
exemptions cannot skip the ordinary intake check or release tests.

The source-owned `.github/versioning-runtime.json` is protected alongside CI
workflows and maps to Architecture, Package exports and Tooling. DC-TOOL-006
retains the sole App credential and qualifies runtime inputs before minting.

The opt-in Shell layout additions extend DC-SHELL-004 and register
DC-SHELL-005 through DC-SHELL-007. The offline Shell guide is classified under
Tooling and agent guidance as well as pointing to its canonical Shell contract;
these documentation updates retain the existing authority and change map.

Radio Group family source, generated provenance and catalog artifacts map to
Shadcn Forms under DC-SHA-065. Its converter keeps root and descendant style
sites separate and maps external FieldLabel markers to semantic slots.

The `forms/file-path-input` family maps to Forms Inputs, and its public export/catalog mappings select DC-FORM-049; declarative Settings composition maps to DC-WS-082.

Panel visibility integration is governed by DC-SHA-053, DC-SHA-040 and DC-SHELL-003. The governed pointer examples cover the same native shared icon inside Workspace, AppShell, Sidebar and mobile controls; preview metadata stays visual-pending.

App component promotion batch registers Responsive Tabs (DC-SHA-055), Avatar
(DC-SHA-056), Avatar Picker (DC-FORM-047), Topbar (DC-SHELL-004), and Chat
MarkdownContent (DC-CHAT-001), with one verification row per requirement.
Chat additionally registers MarkdownComposer (DC-CHAT-002), MessageActions
(DC-CHAT-003) and Reactions (DC-CHAT-004) in the same public-surface matrix.
CommentComposer (DC-CHAT-005) adds captured-source comment presentation there.
Transcript/HistoryEdge (DC-CHAT-006), exact comments (DC-CHAT-007), and the
comment queue/navigation (DC-CHAT-008) extend that same host-neutral boundary.
Transcript footer/message queue/reactions (DC-CHAT-009) and safe XML prompt
context (DC-CHAT-010) use the same canonical Chat chapter and verification map.

Specification governance keeps requirements discoverable, mapped, validated, and changed before or with protected implementation, including same-change verification evidence for expanded public component families.

Controlled notification presentation shares DC-WS-037 with the existing plugin.
Its secondary catalog scenarios register in the public surface map; controlled
and workspace consumers retain the same severity and dismissal contract.

Panel Toggle registers as a controlled project-authored Layout family under
DC-SHA-053. Column Canvas composes its default icon under DC-SHA-036 while
retaining consumer overrides. Both surfaces keep separate verification evidence.

Emoji Picker registers as a project-authored Shadcn Forms family under
DC-SHA-054. DC-AI-017 retains compatibility exports and restricted-grid
regressions; both entries map to one shared implementation.

## Public surface coverage

| Surface                   | Public boundary | Requirement |
| ------------------------- | --------------- | ----------- |
| Requirement identifiers   | Governance      | DC-GOV-001  |
| Verification matrix       | Governance      | DC-GOV-002  |
| Specification validation  | Governance      | DC-GOV-003  |
| Spec-first classification | Governance      | DC-GOV-004  |
| QMD indexing              | Governance      | DC-GOV-005  |
| QMD discovery             | Governance      | DC-GOV-006  |
| Agent authority           | Governance      | DC-GOV-007  |
| Generated artifacts       | Governance      | DC-GOV-008  |
| Storybook source checks   | Governance      | DC-GOV-009  |
| Sibling resolution        | Governance      | DC-GOV-010  |

## DC-GOV-001 — Requirement identifiers

**Requirement.** The Requirement identifiers family MUST assign every normative behavior a unique `DC-<AREA>-NNN` identifier and a concise requirement statement.

### Acceptance details

- A diagnostic must identify its stable code, governing requirement, source path, line when available, affected identifier, and corrective action.
- Generated or discovery surfaces must point back to canonical Markdown rather than becoming a second source of truth.

## Change map

| Protected area                                                           | Owning canonical chapter                       |
| ------------------------------------------------------------------------ | ---------------------------------------------- |
| Root package manifests and exports                                       | `architecture.md`, `packages.md`               |
| Shared styles, themes, and tokens                                        | `styling-and-themes.md`                        |
| Shadcn families                                                          | Matching chapter under `shadcn/`               |
| Forms families                                                           | Matching chapter under `forms/`                |
| Dialog frame and confirmation form families                              | `forms/layout.md`                              |
| `password-input` form family                                             | `forms/inputs.md`                              |
| Filter layer                                                             | `filter.md`                                    |
| AI layer                                                                 | `ai.md`                                        |
| Diff layer (`FileListing`, `FileChangeStats`, `FileDiff`, `MergeEditor`) | `diff.md`                                      |
| Shell layer                                                              | `shell.md`                                     |
| Workspace framework                                                      | `workspace/framework.md`                       |
| Workspace components                                                     | `workspace/components.md`                      |
| Workspace panels                                                         | `workspace/panels.md`                          |
| Workspace plugins                                                        | `workspace/plugins.md`                         |
| Storybook host, reference fixtures, and specification mirrors            | `storybook-catalog.md`                         |
| UI generator and offline docs tooling                                    | `tooling.md`                                   |
| Root task graph, CI workflows, and cache environment example             | `architecture.md`, `packages.md`, `tooling.md` |
| Specification validators, book, map, QMD, and agent rules                | `spec-governance.md`                           |
| Component classification                                                 | `component-inventory.md`                       |
| Cross-family forms composition guidance                                  | `forms/guidance.md`                            |

## DC-GOV-002 — Verification matrix

**Requirement.** The Verification matrix family MUST map every requirement to exactly one verification row with an explicit status and source or test evidence.

### Acceptance details

- A diagnostic must identify its stable code, governing requirement, source path, line when available, affected identifier, and corrective action.
- Generated or discovery surfaces must point back to canonical Markdown rather than becoming a second source of truth.

## DC-GOV-003 — Specification validation

**Requirement.** The Specification validation family MUST validate summary coverage, local links, requirement structure, verification cardinality, public-surface mappings, mirrors, and ignored generated output.

### Acceptance details

- A diagnostic must identify its stable code, governing requirement, source path, line when available, affected identifier, and corrective action.
- Repository-owned configuration must map Design Core paths, statuses, and governing DC identifiers onto reusable shared validators.
- Mirror validation must reject missing, stale, misordered, retargeted, or prose-bearing Storybook pages.
- Public-surface validation must map every root export to exactly one owning requirement, including new AI subpath exports in the same change as their canonical AI requirement.

## DC-GOV-004 — Spec-first classification

**Requirement.** The Spec-first classification family MUST fail closed when a production or tooling change lacks the owning canonical chapter in the same local or CI diff.

New catalog controls MUST add one public-surface mapping and one owning chapter
coverage row, alongside their canonical requirement and verification row.

### Acceptance details

- A diagnostic must identify its stable code, governing requirement, source path, line when available, affected identifier, and corrective action.
- The repository configuration must carry the complete Design Core path-to-chapter map without moving ownership policy into the shared validator package.
- Forms core helpers MUST map to `forms/core-and-orchestrators.md` rather than fail as unclassified production source.
- Project-authored shadcn families such as `command-view` MUST appear in that family-to-chapter map; `tag-list` maps to `shadcn/data-and-feedback.md`.

## DC-GOV-005 — QMD indexing

**Requirement.** The QMD indexing family MUST index only canonical specification Markdown in a tracked Design Core collection and keep databases, embeddings, and models untracked.

### Acceptance details

- A diagnostic must identify its stable code, governing requirement, source path, line when available, affected identifier, and corrective action.
- Generated or discovery surfaces must point back to canonical Markdown rather than becoming a second source of truth.

## DC-GOV-006 — QMD discovery

**Requirement.** The QMD discovery family MUST refresh lexical search before discovery, support opt-in semantic search, report paths and line numbers, and provide actionable fallback diagnostics.

QMD installation is opt-in. The published validator's optional peer contract
keeps ordinary validation free of its native/model dependencies; unavailable QMD
continues to report the documented `rg` fallback.
Published CLI script arguments are passed directly through pnpm without an extra
`--` separator, which the current validator rejects as an unknown argument.

### Acceptance details

- A diagnostic must identify its stable code, governing requirement, source path, line when available, affected identifier, and corrective action.
- Generated or discovery surfaces must point back to canonical Markdown rather than becoming a second source of truth.

## DC-GOV-007 — Agent authority

**Requirement.** The Agent authority family MUST teach repository agents the specification authority order, authoring rules, path ownership map, search workflow, required validation, and a standing Jujutsu commit after each verified slice.

### Acceptance details

- A diagnostic must identify its stable code, governing requirement, source path, line when available, affected identifier, and corrective action.
- Generated or discovery surfaces must point back to canonical Markdown rather than becoming a second source of truth.
- Agent testing guidance must document nonvisual release gates.
- Agent release guidance must require workspace and Dependabot reconciliation before publication.

## DC-GOV-008 — Generated artifacts

**Requirement.** The Generated artifacts family MUST keep generated mdBook output, QMD caches, release artifacts, and local source-tree OS or Python caches ignored and out of package payloads.

### Acceptance details

- A diagnostic must identify its stable code, governing requirement, source path, line when available, affected identifier, and corrective action.
- Generated or discovery surfaces must point back to canonical Markdown rather than becoming a second source of truth.
- Supporting implementation records must live under `spec/records/`, and completed one-time plans must live under `spec/archive/`; neither location is normative or included in the canonical book.
- Release artifacts under `.release/`, Turbo output under `.turbo/`, local `.env` credentials, source-tree `Library/Caches`, `__pycache__`, and Python bytecode artifacts must remain ignored, and release packaging checks must reject cache artifacts if they appear in an npm tarball.

## DC-GOV-009 — Storybook documentation checks

**Requirement.** Specification validation MUST inspect Autodocs consumer source and authored documentation code examples.

### Acceptance details

- Validation must reject missing or incomplete explicit source metadata for demo, harness, fixture, and story-surface boundaries.
- Validation must reject example source that exposes story-only component names or inferred args as consumer usage.
- Validation must reject language values that the current Storybook highlighter renders without syntax tokens.

## DC-GOV-010 — Published dependency resolution

The October 31 user-authorized Bits UI 2.20.2 exception permits only the tracked
version-bound dependency patch under DC-PKG-009. Patch inputs map to the owning
Architecture and Package chapters. Qualification uses the normal frozen registry
graph with that explicit root patch and retains its provenance and checksums.
The released Mira 0.1.4 intake retires Core's former KaTeX audit exception;
packed production audits require zero findings under DC-PKG-009.

**Requirement.** Repository agent guidance MUST keep external LapisMD repositories outside this pnpm workspace and consume published dependencies through npm semver ranges.

### Acceptance details

- Publishable manifests must retain portable dependency ranges.
- Agents must not vendor dependency source, mutate dependency `node_modules`, or add checkout-specific paths.
- Dependency source fixes must be made in the owning repository and consumed through a released package version.
- Agent testing guidance MUST distinguish compiler warnings from fatal browser runtime diagnostics and require owning-source fixes or published dependency repairs.

## Community component boundaries

Community presentation families map to shadcn/data-and-feedback; QuantityInput, CronEditor, ConditionEditor and ConditionList map to forms/inputs and composer suggestions and ThreadPanel map to Chat.
InlineReference's codecs and editor lifecycle map to Chat; shared ReferenceChip
mention appearance, removal controls and host profile previews additionally map
to shadcn/data-and-feedback.

The FileTypeIcon family maps to DC-SHA-064 in the Shadcn data-and-feedback chapter, with a governed standalone catalog and native token metadata.

Canvas Table maps its family and catalog title to DC-SHA-066–068 in Shadcn Data
and feedback; the explicit package export and public surface map share that ownership.

Structured Filter Builder source maps to shadcn/structured-filters.md (DC-SHA-069–074); Canvas Table filtering extends that chapter and its existing data-and-feedback contract. Verification stays In progress through UI review and deferred full qualification.

The actual shadcn/filter-builder package export and Shadcn/Forms/Filter Builder catalog group map to DC-SHA-069. Canvas Table filter scenarios remain within its existing primary catalog title.

Composable CanvasTable additions map to DC-SHA-075–076 in Shadcn Data and Feedback; FilterBuilder custom validation maps to DC-SHA-077 in Structured filters. The focused-first UI approval gate remains active for this new slice.

Kanban Board maps its family, catalog title and `./workspace/kanban` export surface to DC-WS-085 in the Workspace components chapter; the explicit package export and public surface map share that ownership.
