# Destructive Alert contrast

DC-SHA-012 and DC-CSS-004: the Maintenance repository Overview banner exposed
3.07:1 text contrast on its tinted dark card; the owning Alert regression on
an ordinary Lapis dark card reproduced 3.21:1 (required 4.5:1).

`pnpm exec vitest run --project storybook
src/shared/shadcn/alert/Alert.stories.svelte`: 1 accessibility failure before
implementation, 4 other stories passing. The source combines existing destructive
and foreground semantics for the title, description and inherited metadata.
No consumer selector override or new public API is introduced. Visual review is
pending and no visual baselines are changed.

Focused after result: 5 stories pass with zero functional or accessibility failures in a cold process. Hosted CI pending. Spec Validator 0.2.2 is current;
doctor reports the existing global QMD ABI mismatch and search uses its rg fallback.

## Release scope

Fetched `main@release-https` at 0.17.0 before this repair. No open Dependabot pull requests before the push. Existing workspaces remain untouched and excluded; this patch changes only Alert and its evidence.

| Workspace                      | Disposition                                                                      |
| ------------------------------ | -------------------------------------------------------------------------------- |
| activity-regression            | Checkout absent; retained and excluded.                                          |
| alert-contrast-20261212        | Current Alert repair and release workspace; included.                            |
| catalog-package                | Checkout absent; retained and excluded.                                          |
| column-fit-contents-20261025   | Checkout absent; retained and excluded.                                          |
| composer-lifetime              | Checkout absent; retained and excluded.                                          |
| composer-package-20261025      | Checkout absent; retained and excluded.                                          |
| default                        | clean; 0 nonempty commits outside fetched main; unrelated to Alert and excluded. |
| dependency-automation-20261101 | Checkout absent; retained and excluded.                                          |
| design-core-audit-20261204     | clean; 0 nonempty commits outside fetched main; unrelated to Alert and excluded. |
| design-core-sv-bump            | Checkout absent; retained and excluded.                                          |
| design-core-wide-settings      | Checkout absent; retained and excluded.                                          |
| desktop-composer               | Checkout absent; retained and excluded.                                          |
| docker-validation              | Checkout absent; retained and excluded.                                          |
| kanban-alignment               | Checkout absent; retained and excluded.                                          |
| kanban-virtualization          | Checkout absent; retained and excluded.                                          |
| linux-release-ro-20261031      | Checkout absent; retained and excluded.                                          |
| linux-ro-20261031              | Checkout absent; retained and excluded.                                          |
| maintenance-kanban             | Checkout absent; retained and excluded.                                          |
| mira-012                       | Checkout absent; retained and excluded.                                          |
| mira-activation                | Checkout absent; retained and excluded.                                          |
| notebook-tables                | Checkout absent; retained and excluded.                                          |
| picker-contrast-20261026       | Checkout absent; retained and excluded.                                          |
| plugin-file-icons              | Checkout absent; retained and excluded.                                          |
| pwa-cloudflare-20261101        | Checkout absent; retained and excluded.                                          |
| release-verify-20261030        | Checkout absent; retained and excluded.                                          |
| reply-baseline-20261030        | Checkout absent; retained and excluded.                                          |
| required-release-20261031      | Checkout absent; retained and excluded.                                          |
| swipe-lifetime-20261025        | Checkout absent; retained and excluded.                                          |
| swipe-package-20261025         | Checkout absent; retained and excluded.                                          |

## Qualification

Source repair PR #118 merged as `2eca4ecdcb75f9b678ae8ff85c843f0f9d1d9a7e`. All eleven hosted CI jobs passed on exact head `bd7a0f47f51b7bd1e6e019c114a69a2ee6c9dcbe`, including full interaction/accessibility and Chromium/WebKit pointer acceptance. Version PR #119 advances only the patch release and this receipt. Publication, provenance and Maintenance registry-consumer acceptance remain subsequent gates.
