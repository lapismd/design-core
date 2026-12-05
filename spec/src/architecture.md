# Architecture

DC-TOOL-009 makes full and production dependency audits a required shared-checker
boundary; only exact explicit-user development approvals may admit matching
findings, and they grant no runtime or release authority.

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

Source package version: `0.13.9` (`@lapismd/design-core`).

The dependency lock uses in-range patches for minimatch and ws. Package
exports, browser targets, and the published dependency ranges are unchanged.

DC-TOOL-006 places the pinned shared version-runtime guard before App minting
on the existing canonical-main version path. Its source-owned qualification
data preserves Node24 and CLI3. The source-owned root-package recipe carries
its current version fact into both mapped canonical release chapters without
changing historical evidence or product contracts.

DC-TOOL-007 delegates successful workflow completion hints to the pinned shared
coordinator. The caller executes no candidate code and changes no activation.

<!-- dependency-automation-policy -->

Dependency update PRs from the trusted LapisMD App, Dependabot or Renovate MAY skip specification checks using the PR author rather than the rerun actor. Functional checks remain required. The shared `lapismd/dependency-automation` coordinator proposes published first-party npm updates with Changeset release intent where required; it does not merge, publish, sign or deploy. This CI policy changes no runtime or public contract in this chapter.

Release 0.7.0 qualification consumed registry Mira `~0.1.1` and Visual Delta `0.0.9`,
without temporary archive resolution. The source manifest requires published Mira
`~0.2.0`, retaining the renderer cohort required for deferred file embeds.
Catalog tooling uses patched Storybook
10.6.3 and Vite 6.4.5 ranges. CI remains nonvisual; screenshot comparison is an
explicit local command only. Release tests cover the helper that drops
pnpm-only `npm_config_*` values before packed npm commands.
The Drawer runtime pins the already qualified `vaul-svelte@1.0.0-next.7` preview
instead of its floating `next` tag; its resolved runtime graph is unchanged.

Settings composes the generic Forms QuantityInput, FilePathInput and PasswordInput through an explicit internal boundary; native file selection, import policy and authoritative values stay in the consuming host.

The Chat layer composes host-owned transcript snapshots, footer/queue/reaction
presentation and optional author details. PromptContext adds inert XML-style
preview syntax through Mira's public extension API and a declared CodeMirror XML
language dependency. Runtime/session state, authorization, durable delivery and
profile routes stay in consumer adapters; reference recordings are catalog-only.

Chat is a host-neutral presentation layer composing Mira public preview APIs.
Generic responsive navigation and avatar presentation remain in Shadcn; avatar
editing remains in Forms. AppShell.Topbar is above the bounded Root and receives
its main element explicitly rather than reading a global controller.

Packed validation and registry releases use prepared modules and declarations
through the same public import names. Components remain consumer compiled;
TypeScript rune modules become `.svelte.js` before dependency prebundling. Local
development exports remain source based. Release archives retain source alongside
prepared output, while the local archive profile does not publish releases.
Both archive profiles prepare browser CSS before packing. Tailwind remains an
internal authoring tool; published styles require no consumer compiler or scan.

Release 0.7.3 retains the qualified public runtime/export surface
and frozen registry graph. Its Shell acceptance uses the existing immediate
preview API for consumer-forced cleanup, while pointer/focus retention keeps the
separate scheduled-dismissal contract cancellable. This private catalog
correction adds no runtime adapter, dependency or public API.

Design Core is a shared presentation and controller library. Consumer applications retain domain policy, persistence, transport, routing, and environment adapters. Component ownership and public-layer classification are maintained in the canonical [`component inventory`](component-inventory.md).

Bits UI resolves from the published `^2.20.2` range, including upstream Scroll
Area resize and text-selection teardown fixes. The authorized temporary pnpm
patch binds 2.20.2 explicitly at each installation root and retains the three
qualified lifecycle/focus repairs. Runtime diagnostics remain fatal in Storybook
browser tests, including dependency-originated diagnostics.

The development catalog and Storybook test host share one dependency-preparation
inventory, including the exact Lucide imports discovered in catalog sources.
Browser acceptance waits for client compilation and pending import requests to
settle through the fail-closed catalog readiness endpoint. Workspace pointer
acceptance uses one worker against that shared development host.

The generic Emoji Picker owns Unicode and custom-image selection under Shadcn;
AI experimental entry points re-export that implementation. Hosts retain emoji
identity and asset policy. Emoji Mart and its dataset are lazy dependencies,
with the runtime prebundled by catalog hosts to avoid first-open reloads.

Release preparation uses the published Spec Validator 0.2.1 range and Changesets 3. Optional QMD search remains available when installed by the developer; normal
validation does not install its model/native dependency graph. The supported Node
range follows Changesets 3. Declared renderer and tooling overrides retain patched
workspace graphs, while packed consumers audit their own dependency resolution.
Mira resolves from the released `~0.1.5` minimum, which privately bundles its
math adapters and retains patched KaTeX 0.18.10. Core's packed runtime requires
zero findings; its former KaTeX advisory exception is removed. Mira's separate
Mermaid cohort acceptance does not transfer to Core or its consumers.
The temporary Bits UI patch binds one qualified registry version. Core's
published dependency declaration pins that exact version so a clean installer
cannot select a later unpatched release through a compatible range.

## Public surface coverage

| Surface                  | Public boundary | Requirement |
| ------------------------ | --------------- | ----------- |
| Layer boundaries         | Architecture    | DC-ARCH-002 |
| Controlled state         | Architecture    | DC-ARCH-003 |
| Compatibility            | Architecture    | DC-ARCH-004 |
| Local source ownership   | Architecture    | DC-ARCH-005 |
| External consumption     | Architecture    | DC-ARCH-006 |
| Component classification | Architecture    | DC-ARCH-007 |
| Validation execution     | Architecture    | DC-ARCH-008 |

## DC-ARCH-002 — Layer boundaries

**Requirement.** Production code MUST preserve the Shadcn, Forms, Filter, AI, Diff, Shell, and Workspace ownership boundaries documented by their public package entry points.

### Acceptance details

- Shared Forms compositions own dialog geometry and asynchronous confirmation, while applications provide content snippets.

- A lower-level layer must not acquire consumer routing, persistence, vault, or application-domain policy.
- A cross-layer composition may depend only on public contracts or an explicitly documented internal boundary.

## DC-ARCH-003 — Controlled state

**Requirement.** Reusable stateful components MUST expose controlled values or explicit controllers while leaving persistence and authoritative application state to consumers.

### Acceptance details

- Internal state may own transient presentation metadata such as disclosure, focus, or generated item identities.
- External value replacement must remain a supported operation wherever a controlled API is documented.

## DC-ARCH-004 — Compatibility

**Requirement.** Public additions MUST be additive unless a migration is explicitly specified, compatibility entry points MUST continue to resolve to their owning implementation, engine-specific compatibility behavior MUST preserve the same public component and reference contracts behind an explicit internal strategy marker, and inherited appearance policy MUST cross separately mounted surfaces through owned DOM attributes rather than consumer wrappers.

### Acceptance details

- Direct compatibility exports may delegate to family barrels but must not fork behavior, and source exports plus their declared dependencies must remain type-compatible with strict consumers, including exact optional-property and unchecked-index semantics across composed Shadcn, AI, Filter, Shell, and Forms surfaces.
- Focused public subpaths MAY isolate one reusable family or a Design Core-owned Storybook reference composition, provided consumers do not load unrelated barrel dependencies and reference components do not require story-local CSS.
- Existing AI snippet composition, manual history loading and streaming scroll defaults MUST remain available while virtualization and anchored history opt in through configuration, and a breaking removal or semantic change requires a new or revised canonical requirement.
- Root manifest changes must update the owning architecture and package chapters in the same protected diff.

## DC-ARCH-005 — Local source ownership

**Requirement.** Linked LapisMD packages MUST be fixed in their owning repository and rebuilt before Design Core validates the consumer integration.

The October 31 user-authorized Bits UI exception uses a tracked reproducible
pnpm patch over released 2.20.2, with retained owner provenance and explicit
consumer-root configuration under DC-PKG-009. The public component contract
remains unchanged.

### Acceptance details

- Design Core must not vendor or patch a sibling package to conceal an upstream defect.
- Consumer-specific adapters may remain local when they do not redefine the upstream public contract.
- Shared development tooling may use published npm packages and narrow patched dependency resolutions or overrides, but browser validation dependencies must resolve deterministically before a cold suite starts rather than changing the active module graph during execution, and repository workflows must use maintained action runtimes.
- Lifecycle-sensitive Shell and Shadcn browser lanes may serialize their workers when concurrent first loads would race one shared development catalog, and comprehensive Storybook interactions plus heavy Workspace fixture imports may use explicit bounded cold-run budgets.

## DC-ARCH-006 — External consumption

Public archive acceptance audits the installed production graph independently
of local overrides and requires zero findings under DC-PKG-009. The published
Mira 0.1.4 math repair retires the former KaTeX exception. Every advisory and
failed audit remains blocking, with complete evidence retained.

**Requirement.** Independent first-party plugins MUST consume Design Core through its public versioned package boundary without repository source aliases or sibling workspace membership.

### Acceptance details

- Root package installation must not require sibling repositories or private workspace tooling packages.
- The published boundary must omit repository-local caches and catalog-only examples.
- Colocated workspace linking must not change the published dependency range.
- Public metadata must identify `lapismd/design-core` as the canonical source.

## DC-ARCH-008 — Validation execution

**Requirement.** Repository validation MUST execute cacheable work through a bounded Turbo runner with signed remote caching that fails open to normal local execution.

### Acceptance details

- Default concurrency must be half the available processors capped at four, with a validated `TURBO_CONCURRENCY` override.
- CI and non-CI executions must not share cache keys.
- VCS-dependent governance and registry-dependent dependency audits must remain uncached, while post-publication registry checks may use bounded visibility retries for eventual npm propagation.
- Remote cache credentials must come from ignored local environment files or CI secrets and must never be logged.

## Community component boundaries

Community presentation additions remain source-owned generic families with no runtime or consumer imports; the focused Forms quantity entry point shares the existing Forms implementation.

FileTypeIcon is a generic Shadcn-layer primitive. Diff composes its public family; application-specific state and file access remain host-owned.

Canvas Table is a project-authored Shadcn Data Display family. Its viewport,
geometry and interactions own no application state: CSV parsing, storage, data
mutations and history remain host responsibilities (DC-SHA-066–068).

Structured filters (DC-SHA-069–074) place the standalone builder in Shadcn, with Filter re-exporting it and Canvas Table owning generic matching of supplied cells. The builder imports neither higher layers nor application contracts. UI-first focused verification is explicitly authorized; broad qualification waits for user UI approval.

The structured filter UI review slice preserves the Filter query-language FilterType enum by exporting the standalone union as StructuredFilterType through that higher-layer facade. Matching remains exclusively in Canvas Table; the standalone public entry point has no table import.

Composable CanvasTable snippets retain host data/evaluation ownership and share the canvas geometry and virtualized grid; no Notebook dependency enters Design Core (DC-SHA-075–077).

CanvasTable composes the shared ScrollArea viewport directly, using its public viewportProps and bound viewport ref rather than a second scrolling wrapper; both strategies retain one accessible grid and one geometry owner (DC-SHA-038, DC-SHA-075).

The fixed CanvasTable gutter paint is a bounded decorative copy of its existing canvas; rich DOM snippets retain one accessible grid and the same geometry owner, with no duplicate semantic rows (DC-SHA-066, DC-SHA-075).

Expanded CanvasTable details use native sticky horizontal positioning and shared measured row geometry, without a host adapter or a per-scroll JavaScript translation; rich detail typography defaults to the UI sans font (DC-SHA-075).

Kanban Board is a generic Workspace-layer surface ported from the legacy Fizzy task board. Its columns, cards, pins and dialogs own no application state: grouping, item identity, data mutation and drag persistence remain host responsibilities, and drag & drop composes the published `@dnd-kit/svelte` primitives (DC-WS-085).

## Release workflow authority

Version PR automation follows DC-TOOL-006: only canonical main pushes mint the
existing App's disposable token, with one repository and contents/PR writes.
The version job's workflow token remains read-only and checkout persists no credentials.

The development-only validator 0.2.1 patch retains DC-ARCH-008 and the existing
Node-only CLI/library contract. Doctor now discovers the configured verification
matrix rather than assuming a fixed filename; intentional wrapper-alias warnings
remain visible. This changes neither component/runtime dependency ownership nor
the qualified version command. Main's mapped spec-first range must include this
architecture confirmation alongside the package floor change.
