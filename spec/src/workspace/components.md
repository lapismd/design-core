# Workspace / Components

Catalog verification awaits opened severity menus, mobile Settings navigation
and status overflow controls before inspecting or activating their contents.
Opening transitions do not change existing lifecycle, identity or state checks.
The status-overflow closing shell removes its label when its popup role ends;
custom controls retain their original instance, focus and disposal accounting.

Overlay title-bar intersections, including trailing controls and live height,
follow [DC-WS-083](./framework.md#dc-ws-083).
The lower divider continues through reserved header clearances under
[DC-WS-084](./framework.md#dc-ws-084), including collapsed sidebars.

Settings quantity-unit acceptance uses the dependency's native combobox role
and retains the same field labels, selected units and canonical-value checks.

Sidebar and bottom-panel visibility controls compose PanelToggle under DC-SHA-053
with its default button styling and a fixed standard icon. Mobile/settings
visibility icons compose PanelToggleIcon. Controller actions, hints and drag
exclusions remain Workspace-owned.

Workspace-tab formatting retains DC-WS-030 unchanged; see
[the formatting record](../../records/workspace-tabs-formatting.md).

Workspace components compose reusable visual surfaces on top of framework and shell contracts.

## Public surface coverage

| Surface                              | Public boundary                                  | Requirement |
| ------------------------------------ | ------------------------------------------------ | ----------- |
| About Dialog                         | `@lapismd/design-core/workspace/about-dialog`    | DC-WS-008   |
| Bottom Panel                         | `@lapismd/design-core/workspace/bottom-panel`    | DC-WS-009   |
| Bottom Panel status clearance        | `@lapismd/design-core/workspace/bottom-panel`    | DC-WS-045   |
| Bottom Panel tab strip               | `@lapismd/design-core/workspace/bottom-panel`    | DC-WS-096   |
| Command Palette                      | `@lapismd/design-core/workspace/command-palette` | DC-WS-010   |
| Command Palette tabs                 | `@lapismd/design-core/workspace/command-palette` | DC-WS-053   |
| Command Palette groups               | `@lapismd/design-core/workspace/command-palette` | DC-WS-054   |
| Command Palette open tab             | `@lapismd/design-core/workspace/command-palette` | DC-WS-055   |
| Command Palette remembered tab       | `@lapismd/design-core/workspace/command-palette` | DC-WS-057   |
| Settings dialog reveal               | `@lapismd/design-core/workspace/settings`        | DC-WS-056   |
| Drop Overlay                         | `@lapismd/design-core/workspace/drop-overlay`    | DC-WS-011   |
| Empty View                           | `@lapismd/design-core/workspace/empty`           | DC-WS-012   |
| Floating Layer                       | `@lapismd/design-core/workspace/floating-layer`  | DC-WS-013   |
| Floating Window                      | `@lapismd/design-core/workspace/floating-window` | DC-WS-014   |
| Workspace Icon                       | `@lapismd/design-core/workspace/icon`            | DC-WS-015   |
| Kanban Board                         | `@lapismd/design-core/workspace/kanban`          | DC-WS-085   |
| Workspace Menu                       | `@lapismd/design-core/workspace/menu`            | DC-WS-016   |
| Mobile Shell                         | `@lapismd/design-core/workspace/mobile`          | DC-WS-017   |
| Popout Surface                       | `@lapismd/design-core/workspace/popout`          | DC-WS-018   |
| Ribbon                               | `@lapismd/design-core/workspace/ribbon`          | DC-WS-019   |
| Declarative quantity and file inputs | `@lapismd/design-core/workspace/settings`        | DC-WS-082   |
| Settings                             | `@lapismd/design-core/workspace/settings`        | DC-WS-020   |
| Settings multi-enum                  | `@lapismd/design-core/workspace/settings`        | DC-WS-044   |
| Settings text-field focus            | `@lapismd/design-core/workspace/settings`        | DC-WS-049   |
| Sidebar                              | `@lapismd/design-core/workspace/sidebar`         | DC-WS-021   |
| Empty Sidebar                        | `@lapismd/design-core/workspace/sidebar-empty`   | DC-WS-022   |
| Sidebar Group                        | `@lapismd/design-core/workspace/sidebar-group`   | DC-WS-023   |
| Sidebar Toggle                       | `@lapismd/design-core/workspace/sidebar-toggle`  | DC-WS-024   |
| Workspace Split                      | `@lapismd/design-core/workspace/split`           | DC-WS-025   |
| Stacked Tabs                         | `@lapismd/design-core/workspace/stacked-tabs`    | DC-WS-026   |
| Startup                              | `@lapismd/design-core/workspace/startup`         | DC-WS-027   |
| Status Bar                           | `@lapismd/design-core/workspace/status-bar`      | DC-WS-028   |
| Status Item                          | `@lapismd/design-core/workspace/status-item`     | DC-WS-029   |
| Workspace Tabs                       | `@lapismd/design-core/workspace/tabs`            | DC-WS-030   |
| Workspace Tree                       | `@lapismd/design-core/workspace/tree`            | DC-WS-031   |
| View Header                          | `@lapismd/design-core/workspace/view-header`     | DC-WS-032   |
| Managed plugins                      | `@lapismd/design-core/workspace`                 | DC-WS-039   |
| Desktop drag                         | Workspace chrome                                 | DC-WS-042   |
| Workspace dock commands              | `@lapismd/design-core/workspace`                 | DC-WS-060   |
| Tab title-bar default                | `@lapismd/design-core/workspace/settings`        | DC-WS-061   |
| Window-controls safe area            | Workspace chrome                                 | DC-WS-062   |
| Workspace tab cursors                | Workspace tabs                                   | DC-WS-063   |
| Narrow settings navigation           | `@lapismd/design-core/workspace/settings`        | DC-WS-064   |
| Controlled settings sources          | `@lapismd/design-core/workspace/settings`        | DC-WS-065   |
| Custom field adapters                | `@lapismd/design-core/workspace/settings`        | DC-WS-066   |
| Settings copyable output             | `@lapismd/design-core/workspace/settings`        | DC-WS-067   |
| Settings object-row actions          | `@lapismd/design-core/workspace/settings`        | DC-WS-068   |

## DC-WS-008 — About Dialog

**Requirement.** The About Dialog family MUST present application identity and metadata through a controlled accessible dialog.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/about-dialog`.
- Dialog scenarios must expose application identity through an accessible title and description relationship.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-WS-009 — Bottom Panel

**Requirement.** The Bottom Panel family MUST compose controlled docked panel tabs, content, resizing, and visibility.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/bottom-panel`.
- The top resize rail and nested panel dividers MUST expose row and column resize cursors respectively.
- The visibility toggle MUST use PanelToggle's default ghost button styling and fixed standard icon, including hover/focus preview, without growing when expanded; the legacy size prop remains accepted.
- The family MUST NOT host the dock visibility toggle in the right sidebar header; see DC-WS-048.

## DC-WS-045 — Bottom Panel status clearance

**Requirement.** The Bottom Panel MUST fit above the App Shell status footer without status-specific padding or spacer rows in hosted views.

### Acceptance details

- The public boundary remains `@lapismd/design-core/workspace/bottom-panel`.
- The shell MUST reserve footer space across every bottom-panel alignment.
- The catalog MUST assert non-overlapping bounds and last-row reachability without status-specific hosted-view padding.

## DC-WS-096 — Bottom Panel tab strip

**Requirement.** The Bottom Panel tab strip MUST draw the active tab's indicator on the strip's bottom divider and MUST let each closable tab close from a hover-revealed control.

### Acceptance details

- The active indicator MUST overlap the divider's bottom edge; hovering a tab MUST NOT paint over the divider, and the first tab MUST start at the strip's left edge.
- On hover or focus, a closable tab MUST reveal a close control that closes through its context-menu Close or Close group path, without covering its label.
- The close control MUST stay outside the accessibility tree; the focused tab MUST close with Delete and advertise it through `aria-keyshortcuts`.

## DC-WS-010 — Command Palette

**Requirement.** The Command Palette family MUST present searchable registered commands with keyboard navigation and consumer execution.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/command-palette`.
- The palette MUST compose `@lapismd/design-core/shadcn/command-view`, retain overlay, controller, and dismiss ownership, and label the search combobox through Command View's root label.
- Overflowing result lists MUST scroll through the Command View list viewport, which uses the public `@lapismd/design-core/shadcn/scroll-area`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-WS-053 — Command Palette tabs

**Requirement.** The Command Palette MUST show filter tabs under the search field for All, Actions, Settings, and each registered provider tab. A missing provider MUST hide its tab.

### Acceptance details

- The public boundary remains `@lapismd/design-core/workspace/command-palette`.
- Tabs MUST compose Command View Filters, and Command View Root MUST NOT own tab state.
- Arrow Right or Shift+Arrow Right MUST cycle tabs while the search input is focused.
- The catalog MUST demonstrate tab filtering and hide a tab whose provider is absent.

## DC-WS-054 — Command Palette groups

**Requirement.** The Command Palette MUST render results as Command View groups. Each tab MUST apply its own grouping. Empty-query Actions MUST group by `sourcePlugin`, then `category`.

### Acceptance details

- The All tab with an empty query MUST show a limited slice per kind and MUST NOT dump every command when other kinds exist.
- The Actions tab MUST list every available command in those plugin or category groups.
- Settings empty-query results MUST list section and group pages; a query MUST list matching fields.
- The catalog MUST assert at least two group headings on the Actions tab.

## DC-WS-055 — Command Palette open tab

**Requirement.** `openPalette` MUST accept an optional tab id and open that filter. An unknown id MUST fall back to All. Close MUST reset the query and MUST NOT force All.

### Acceptance details

- The public command-manager API MUST accept `openPalette({ tab })`.
- Opening Files or another registered provider tab MUST select that filter immediately.
- Close MUST clear the search query and keep the selected tab.
- The catalog MUST open the palette on Actions and assert that tab is selected.

## DC-WS-057 — Command Palette remembered tab

**Requirement.** The command manager MUST persist the last selected palette tab in `localStorage`. `openPalette()` without a tab MUST restore that tab when it is still listed, otherwise All.

### Acceptance details

- Selecting Actions, closing, and opening without a tab MUST return to Actions.
- A remembered provider tab MUST fall back to All when that provider is absent.
- An explicit `openPalette({ tab })` MUST override and persist that tab.
- Unit tests MUST cover restore through injected storage.

## DC-WS-058 — Canonical Command Palette launch

**Requirement.** The App Shell's built-in generic Command Palette launch surfaces MUST open the All tab explicitly, without changing `openPalette()`'s remembered-tab behavior for other callers. The App Shell root MUST capture its hotkey at document scope and synchronously prevent the host browser default, including while the document body owns focus.

### Acceptance details

- The built-in Command Palette command and its hotkey MUST open All.
- The built-in ribbon and empty-workspace actions MUST open All.
- A consumer call to `openPalette()` without a tab MUST continue to restore the remembered tab.
- Go-to-file and other explicitly targeted callers MAY continue to open a provider tab.

## DC-WS-060 — Workspace dock commands

**Requirement.** The App Shell MUST register idempotent commands that open the left sidebar, right sidebar, and bottom panel with matching panel icons. Each command MUST exit focus mode before revealing its dock.

### Acceptance details

- Command ids MUST be `app-shell:open-left-sidebar`, `app-shell:open-right-sidebar`, and `app-shell:open-bottom-panel`.
- Titles MUST be `Open Left Sidebar`, `Open Right Sidebar`, and `Open Bottom Sidebar`.
- Icons MUST be `panel-left`, `panel-right`, and `panel-bottom` respectively.
- Re-running an open command MUST leave the target dock open.

## DC-WS-061 — Tab title-bar default

**Requirement.** `appearence.interface.showTabTitleBar` MUST default to `true` across the registered setting, appearance fallback, and unsynchronized workspace renderer. An explicitly persisted `false` MUST continue to hide tab title bars.

### Acceptance details

- The Appearance Settings field MUST expose a Boolean default of `true`.
- `AppShellAppearanceSettings.showTabTitleBar` MUST fall back to `true`.
- `WorkspaceShellController.showTabTitleBar` MUST initialize to `true` before App Shell synchronization.

## DC-WS-062 — Window-controls safe area

**Requirement.** Leading top and stacked main-pane chrome MUST consume the host-supplied `--ui-workspace-window-controls-inline-start` inset when the left-sidebar reopen control is present.

### Acceptance details

- The token MUST default to `0px` when a host does not supply it.
- Top tabs MUST add the inset to their existing header-main start padding.
- Stacked tabs MUST apply the inset to the complete leading chrome row.
- Non-maximized chrome without a left-sidebar reopen control MUST remain unshifted.

## DC-WS-063 — Workspace tab cursors

**Requirement.** Selectable top and stacked workspace tab triggers MUST expose the `pointer` cursor while preserving their existing pointer and HTML drag behavior.

### Acceptance details

- Top-tab triggers MUST compute `cursor: pointer` at rest and while active.
- Stacked-tab triggers MUST compute `cursor: pointer` at rest and while active.
- Cursor presentation MUST NOT remove or replace either drag input path.
- Compact top tabs MUST hide their label independently of the selectable, draggable title button, retaining its hit area beneath separate menu/close controls; hover MUST NOT move that title hit target under the pointer or turn a tab press into a close action.

## DC-WS-056 — Settings dialog reveal

**Requirement.** The settings controller MUST open the settings dialog and reveal a section, schema field, or custom-page search entry. Palette Settings items MUST call that API.

### Acceptance details

- `open({ sectionId, fieldId })` MUST set dialog open state, select the section, and highlight the field when `fieldId` is present.
- Ribbon and sidebar Open Settings MUST use the same controller open path.
- A Settings palette row MUST close the palette, open the dialog, and land on that section or field.
- The catalog MUST cover a Settings row that reveals a named field; custom settings pages MAY contribute dynamic search entries and MUST receive the selected entry before the shell scrolls to and highlights its `data-setting-id` target.

## DC-WS-011 — Drop Overlay

**Requirement.** The Drop Overlay family MUST present workspace drop targets and feedback without owning imported data.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/drop-overlay`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-WS-012 — Empty View

**Requirement.** The Empty View family MUST present a reusable empty workspace view with optional consumer actions. A missing-view empty state MUST use the Lucide `ghost` icon.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/empty`.
- Missing-view empty states MUST render `ghost`; ordinary empty leaves MUST keep `file-plus`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-WS-013 — Floating Layer

**Requirement.** The Floating Layer family MUST host floating workspace surfaces with stable stacking and focus relationships.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/floating-layer`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-WS-014 — Floating Window

**Requirement.** The Floating Window family MUST compose movable or resizable controlled windows with accessible title and actions.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/floating-window`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-WS-015 — Workspace Icon

**Requirement.** The Workspace Icon family MUST resolve registered icon data through a consistent accessible presentation boundary.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/icon`.
- Registered and fallback SVG icons MUST inherit the colour and sizing resolved by the shared icon host.
- The family MUST expose a searchable icon picker that writes a serializable workspace icon name, and Settings `presentation: "icon"` MUST use that picker instead of a text field.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-WS-016 — Workspace Menu

**Requirement.** The Workspace Menu family MUST compose registered workspace actions into accessible menu structures.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/menu`.
- Menu selection MUST retain the selected menu instance before invoking an action so callbacks that destroy their owning workspace view cannot read disposed reactive state during close handling.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-WS-017 — Mobile Shell

**Requirement.** The Mobile Shell family MUST adapt workspace navigation and panels to compact viewports without losing actions.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/mobile`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.
- The tab-count action MUST include its visible count as a separate readable token in its accessible name.
- Sidebar toggles MUST compose the shared PanelToggle and expose their current expanded state; consumer Search actions retain their own label and behavior.

## DC-WS-093 — Mobile sidebar selection

**Requirement.** Mobile sidebar selection MUST compose the shared shadcn Select instead of a native select control.

### Acceptance details

- The trigger MUST retain its side-specific accessible name and current panel label.
- Keyboard selection, Escape dismissal, portal containment and focus return MUST use the shared Select behavior.
- Selection MUST activate the chosen controller tab and retain grouped sidebar content.

## DC-WS-094 — Scroll-aware mobile chrome

**Requirement.** The mobile editor MUST hide its floating navigation chrome while scrolling down and reveal it when scrolling up or returning to the top.

### Acceptance details

- Scroll state MUST come from the rendered view's actual descendant scroll events without editor-specific selectors.
- Sidebar panning, opening navigation and changing editor MUST restore chrome and prevent stale hidden state.
- Hidden controls MUST leave the keyboard tab order; reduced-motion preferences MUST be respected.

## DC-WS-095 — Narrow Settings dismissal

**Requirement.** App Shell Settings MUST expose a reachable close action at every supported container width.

### Acceptance details

- Compact Settings MUST place its close action beside the navigation trigger in the mobile toolbar without overlapping either control.
- Desktop and compact presentations MUST expose exactly one accessible close action and return focus after dismissal.
- Container resizing and nested navigation overlays MUST preserve dismissal behavior without closing Settings when a nested overlay consumes Escape.

## DC-WS-018 — Popout Surface

**Requirement.** The Popout Surface family MUST host a controlled detached view surface, propagate the App Shell scrollbar visibility preference into its detached document, and leave browser-window policy to the consumer.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/popout`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

- Popup transfers, close admission, document ownership and native-control clearance MUST follow [the popup contracts](framework.md#dc-ws-076).

## DC-WS-019 — Ribbon

**Requirement.** The Ribbon family MUST present registered workspace destinations and actions in a compact navigation rail.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/ribbon`.
- The default left App Shell ribbon MUST offer Settings in its bottom actions, opening the existing settings dialog while retaining the sidebar Settings action.
- The catalog MUST demonstrate settings access while the left sidebar is collapsed.

## DC-WS-020 — Settings

**Requirement.** The Settings family MUST compose registered settings sections and controlled values without owning persistence while the built-in Appearance section MUST expose the governed scrollbar visibility enum through that same configuration boundary.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/settings`, and its option-source registry MUST let a host resolve source ids it does not hold through a single disposable fallback.
- The catalog MUST use the same runtime contract to demonstrate supported states, including search highlights that fill grouped rows or extend 1rem horizontally and 0.5rem vertically around custom targets without moving their content.
- `Workspace/Components/Settings` All supported controls MUST render every default field kind in one selected section, with `object-array`, `object-grid`, and `object-map` as editable property tables: boolean, string presentations including the workspace icon picker and password input, enum, multi-enum, combobox, shadcn Slider ranges and unbounded numbers, labeled list item types, key-value, section and toggle-table groups, action, custom, and unsupported.
- Restore, list-remove, association-remove, object-row-remove, and settings-search open actions MUST use contrasting panel-action hover tokens, and list plus structured-collection add actions MUST use trailing muted-foreground text that stays WCAG AA on panel paint and brightens on hover.

## DC-WS-069 — Settings heading typography

**Requirement.** Settings schema, custom-page, and search-result headings MUST consume the public workspace settings heading-size and heading-weight tokens, retaining the shared sans font.

### Acceptance details

- Default headings MUST use the existing 1rem size and bold weight; Lapis resolves them to 16px and 700.
- Ancestor overrides of `--ui-workspace-settings-heading-size` and `--ui-workspace-settings-heading-weight` MUST control these headings without private selectors.
- Settings catalog acceptance MUST verify the rendered heading size, weight, and brand sans family.

## DC-WS-049 — Settings text-field focus chrome

**Requirement.** Settings string and textarea fields MUST keep the Input or Textarea focus-visible ring and MUST NOT keep a second border while focused.

### Acceptance details

- Settings CSS MUST set those controls' focus-visible border-color to transparent.
- All supported controls MUST assert a focused string field has a transparent border and a non-none box-shadow.
- Password presentation MUST share that Input focus chrome.

## DC-WS-064 — Narrow settings navigation

**Requirement.** The Settings surface MUST replace its persistent navigation rail with an inline navigation trigger when its own container is narrow. The trigger MUST open the same settings search and section navigation in a left Sheet.

### Acceptance details

- Responsiveness MUST follow the Settings surface width rather than the browser viewport.
- The narrow trigger MUST identify the currently selected settings section.
- The Sheet MUST provide an accessible title, search, close action, and complete navigation.
- Selecting a section in the Sheet MUST update the shared controller and close the Sheet.

## DC-WS-065 — Controlled settings sources

**Requirement.** A settings section MAY bind its values to one controlled source. Source-backed values MUST use the normal validation and rendering flow, remain outside controller persistence snapshots, and reconcile asynchronous writes without creating a second state path.

### Acceptance details

- A source MUST expose `get`, asynchronous `set`, and disposable change subscription operations.
- A validated write MUST update optimistically and reconcile failures to the current authoritative source value with an inline error, retaining the previous value if the source cannot be read.
- Source notifications MUST update every renderer of the section without requesting controller persistence.
- Section disposal MUST release its source subscription.

## DC-WS-066 — Custom settings field adapters

**Requirement.** Custom settings fields MUST be controlled field adapters that receive their current value and setter through the same controller path as built-in fields. Adapter identity MUST be stable and renderer-independent.

### Acceptance details

- Adapter props MUST include value, setter, disabled, read-only, busy, error, and field metadata.
- Adapter values MUST participate in validation, search, reveal, dirty state, and source reconciliation.
- Existing component-backed custom fields MUST remain source compatible through an internal adapter.
- Full-width adapters MUST inherit host-owned settings spacing and responsive geometry.

## DC-WS-067 — Settings copyable output

**Requirement.** Settings MUST provide a read-only output field and reusable `CopyableValue` presentation. A shortened visible value MUST copy the complete value and expose the complete value through its accessible name.

### Acceptance details

- Output presentations MUST include text, code, status, and copyable values.
- Copy feedback MUST not replace the underlying complete value.
- The accessible name MUST contain the shortened visible value as well as the complete copy payload.
- The component MUST use public Workspace tokens and support narrow widths, with optional full-width layout and full-value wrapping.

## DC-WS-068 — Settings object-row actions

**Requirement.** Object collections MUST support stable row identity, editable and read-only presentations, accessible reordering, and source-controlled row actions without persisting derived row state.

### Acceptance details

- String properties MAY render as URL, code, copyable, status, or hidden identity cells.
- Row actions MUST expose disabled, busy, confirmation, and result state.
- Add, remove, move-up, and move-down controls MUST remain keyboard accessible.
- Derived cells and action state MUST be omitted from controller persistence.

## DC-WS-044 — Settings searchable multi-enum

**Requirement.** Settings `multi-enum` fields MUST open a searchable Command View list so long option catalogs stay filterable. Choosing an option MUST toggle membership without dismissing the picker.

### Acceptance details

- The picker MUST compose `@lapismd/design-core/shadcn/command-view` inside a Popover host and MUST NOT add a settings-local command list.
- Search MUST filter options by value, label, and description, and selected matches MUST appear before unselected matches.
- The trigger MUST remain a labelled combobox that shows option ids: one id, two as `id, id`, and more as `id, id + N more`, with ellipsis overflow.
- `Workspace/Components/Settings` All supported controls MUST search Enabled surfaces, toggle a filtered option, and show the selected-id summary.

## DC-WS-021 — Sidebar

**Requirement.** The Sidebar family MUST compose controlled workspace sidebar views, tabs, resizing, and visibility.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/sidebar`, whose resize rail MUST expose a column resize cursor while yielding paint and pointer priority to a visible edge-aligned Explorer scrollbar; sidebar Scroll Areas MUST retain the shared component's track geometry instead of overriding its width locally.
- A direct sidebar `WorkspaceViewHost` MUST stretch through the available sidebar body height so content-sized or empty imperative views receive a definite full-height containing block, and its secondary view background MUST resolve to the workspace surface against the panel-painted primary view.
- App Shell footer actions MUST use the Sidebar family’s native workspace-menu tokens for interactive, disabled, descriptive, and focus states.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-WS-022 — Empty Sidebar

**Requirement.** The Empty Sidebar family MUST present a reusable empty sidebar state with context-appropriate actions.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/sidebar-empty`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-WS-023 — Sidebar Group

**Requirement.** The Sidebar Group family MUST group sidebar content under accessible collapsible headings and actions.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/sidebar-group`; heading names MUST retain complete resolved view titles and visible badge values with their expansion action.
- Sidebar groups MUST restore nested views to workspace primary and secondary backgrounds while preserving panel-painted group chrome.
- Stacked panel dividers MUST expose a row resize cursor.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-WS-024 — Sidebar Toggle

**Requirement.** The Sidebar Toggle family MUST provide an accessible controlled sidebar visibility action.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/sidebar-toggle`.
- Left and right toggles MUST use PanelToggle's default ghost button styling and fixed standard icon, including hover/focus preview, without growing when expanded; hint identity, drag exclusions, controlled callbacks and the legacy size prop remain available.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-WS-025 — Workspace Split

**Requirement.** The Workspace Split family MUST compose responsive resizable workspace panes with keyboard-accessible handles.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/split`.
- Split handles MUST expose column or row resize cursors matching their orientation.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-WS-026 — Stacked Tabs

**Requirement.** The Stacked Tabs family MUST compose more than one registered tab strip with controlled active values.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/stacked-tabs`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-WS-027 — Startup

**Requirement.** The Startup family MUST present deterministic workspace loading, recovery, and empty startup states. An active task MAY supply `detail`; the live status MUST show that detail when present and MUST otherwise show the task label. A consumer MAY replace the visible loading title with an application-owned visual while `title` remains the startup region's accessible name.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/startup`; its loading-visual callback MUST remain assignable across source-linked consumer Svelte instances.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.
- The task list MUST keep the stable `label` when `detail` is set.
- The catalog MUST demonstrate an active task whose status message shows `detail`.

## DC-WS-028 — Status Bar

**Requirement.** The Status Bar MUST provide a full-width, fixed-height footer with left, centered and right contribution regions. Activity text MUST NOT change footer geometry or displace side contributions. Host-supplied safe-area insets MUST protect edge controls while keeping the background full width.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/status-bar`; the default height MUST remain 1.5rem and centered width MUST default to 24rem through public tokens.
- The centre MUST retain its width while idle and truncate long text; its midpoint MUST match the application midpoint, including with unequal inline safe-area insets.
- Side overflow MUST preserve registry order, retain higher-priority items first and keep hidden contributions accessible through keyboard-operable popovers before reducing the centre.
- Resizing and overflow MUST retain custom control identity and mount lifetime; the desktop footer MUST NOT introduce mobile chrome.

## DC-WS-029 — Status Item

**Requirement.** The Status Item family MUST present compact labelled status, command, or progress content.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/status-item`; accessible names MUST retain complete visible segments as readable words even when a tooltip embeds a numeric label inside parentheses.
- A custom `mount(host)` MAY own accessible controls and CSS instead of built-in chrome, MUST preserve mount/control identity across metadata changes with an unchanged callback, and MUST dispose owned resources when its callback is replaced or the item is removed, including while overflowed.
- An action's accessible name MUST contain its visible label or segments together with its tooltip context.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-WS-030 — Workspace Tabs

**Requirement.** The Workspace Tabs family MUST compose controlled workspace tabs with selection, close, overflow, and reorder actions.

The family presents the shared controller pane menu, including Move to
main-body and sidebar destinations marked with the `move` icon.

### Acceptance details

- The catalog MUST demonstrate supported states through the public `@lapismd/design-core/workspace/tabs` boundary without introducing a second runtime contract.
- Registered leaf labels MUST resolve live titles and optional badges from view chrome across tab, dock, grouped-panel, and mobile surfaces.
- `WorkspaceTab.title` MUST remain the serialized fallback; live badges MUST remain ephemeral and MUST NOT change workspace layout persistence.
- User-created tabs MUST honor the controller's activation policy across top, stacked, bottom-panel, empty-state, and mobile creation actions.

## DC-WS-031 — Workspace Tree

**Requirement.** The Workspace Tree family MUST render hierarchical controlled items with disclosure, selection, keyboard navigation, and actions.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/tree`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-WS-032 — View Header

**Requirement.** The View Header family MUST compose a workspace view title, context, and actions with consistent alignment.

### Acceptance details

- The public boundary is `@lapismd/design-core/workspace/view-header`.
- `WorkspaceViewChrome` MAY contribute a structured badge value and accessible label without templating presentation into its title string.
- Workspace leaf labels MUST render contributed badges through the shared Badge component while retaining the plain title as their stable identity.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract.

## DC-WS-039 — Managed plugin settings

**Requirement.** The managed plugin settings family MUST merge presentation state from independently owned lifecycle sources without owning application plugin policy.

### Acceptance details

- Sources must supply stable identities, distribution, lifecycle status, errors, and enable or disable callbacks.
- Included and first-party plugins must render in separate groups with required and busy states.
- Source lifecycle notifications must refresh the settings presentation without polling.
- Plugin rows that have a registered settings section MUST expose an options action that opens that section.

## DC-WS-042 — Desktop window-drag regions

**Requirement.** Non-interactive top-tab, stacked-tab, sidebar-spacer, view-header, and startup chrome MUST set `data-desktop-drag-region`, and shared CSS MUST map that attribute to native `app-region` drag surfaces.

### Acceptance details

- Shared CSS MUST set `app-region` and `-webkit-app-region: drag` on `[data-desktop-drag-region]` except when the value is `false`.
- Interactive descendants MUST set `data-desktop-drag-region="false"` so they compute `no-drag`.
- Startup failure disclosures and actions MUST retain pointer and keyboard activation inside the surrounding drag region.
- Sidebar tab rows MUST remain unmarked while the unused tab-strip spacer MUST be a drag region, so native window drag does not capture pane-to-pane tab moves.

## DC-WS-070 — Maximized window-controls safe area

**Requirement.** Maximized top and stacked groups MUST consume the full-window host inset `--ui-workspace-window-controls-overlay-inline-start`, independent of sidebar reopen controls.

### Acceptance details

- The overlay token MUST default to `0px` and replace the ordinary ribbon-adjusted inset during focus mode.
- Top tabs MUST add the overlay inset to existing start padding; stacked tabs MUST inset their complete chrome row.
- Restore MUST return to ordinary header geometry without changing sidebar state.

## DC-WS-071 — Settings action feedback rows

**Requirement.** Settings action results MUST occupy a complete row below their label and action controls, without increasing the controls column width.

### Acceptance details

- Success and warning results retain status semantics; errors retain alert semantics.
- Feedback spans the complete setting width in desktop and narrow layouts.
- Action enablement, busy state and result ownership remain controller-owned.

## DC-WS-072 — Settings label space

**Requirement.** Desktop Settings MUST reserve at least half of each ordinary row for its label and description. Long outputs and action feedback MUST NOT squeeze that column; controls MUST stay within the remaining space.

### Acceptance details

- Control columns are bounded by the available content width.
- Long action labels wrap without clipping or horizontal overflow.
- Narrow settings retain their existing single-column layout.

## DC-WS-073 — Custom field header controls

**Requirement.** A full-width custom field adapter MAY provide a controlled header component beside its label while its body spans the complete row.

### Acceptance details

- The header MUST receive the same current value, setter and state props as its body.
- Desktop header controls MUST align to the trailing edge beside the label; narrow layouts MUST wrap without overflow.
- Adapters without a header MUST preserve their existing layout and behavior.

## DC-WS-074 — Settings file input geometry

**Requirement.** Settings file inputs MUST fit their native file-selection button and text within the shared control height without clipping.

### Acceptance details

- The outer control MUST retain the standard horizontal padding and Settings height.
- File-button height plus vertical padding and borders MUST fit inside that outer height.
- File selection, disabled state and accessible labeling MUST retain the public Input behavior.

## DC-WS-082 — Declarative unit and file inputs

**Requirement.** Settings MUST provide first-party quantity and file-path inputs through their existing controlled sources.

### Acceptance details

- Numeric fields MAY declare `quantity` units, preferred unit and bounded slider metadata while retaining canonical safe-integer numeric persistence.
- String fields MAY declare `filePicker` metadata with a file or folder kind, an optional host suggestion provider and host-owned browse and error callbacks, without transferring filesystem or import authority.
- Unit selection and cancelled browsing MUST not write, while invalid numeric drafts remain editable without replacing the retained value.
- Settings MUST compose the generic Forms QuantityInput, FilePathInput and PasswordInput with shared validation, reset and disabled/read-only semantics, rendering a quantity's number, unit and reset as one bordered split control at the settings control height.

## DC-WS-085 — Kanban Board

**Requirement.** The Kanban Board family MUST render consumer-owned columns and cards as a horizontally scrolling board with collapsible lanes, pointer and keyboard drag & drop, a pinned-card corner, and full-screen card detail and column view dialogs.

### Acceptance details

- The public `@lapismd/design-core/workspace/kanban` boundary MUST use plain `KanbanColumnData`/`KanbanCardData`, route mutations through consumer callbacks, expose a labelled widget group embeddable within a host main, replace built-in detail opening with `onCardOpen` for card/Enter/pin/column activations, allow consumers to append accessible actions to the existing column options menu with an explicit close callback, and honour `--kanban-board-height` (default full viewport) with filled horizontal content and bounded vertical lane Scroll Areas keeping headers and selection rings inside the host.
- Drag & drop MUST compose the published `@dnd-kit/svelte` draggable/droppable primitives with a drag overlay and keyboard-sensor lift, matching the legacy Fizzy board behaviour; with `movesEnabled` false the board MUST disable card lifts, drop targets, move pills and the Shift+arrow move shortcut while staying navigable and retaining read-only state after host data replacement so Enter opens the card instead of lifting it, without marking card activation itself disabled.
- Lanes above 40 cards MUST render a measured viewport window with bounded overscan while retaining selected, focused and dragged cards, full counts, scroll extent, keyboard reachability and refresh anchoring; the detail dialog MUST keep consumer-owned body content behind its `body` snippet and expose shared body editing through Edit and `E`.
- The catalog MUST demonstrate the family’s supported states without introducing a second runtime contract, including portable role, task and arbitrary Markdown reference records without a required status property, with repeated Board and Activity instances retaining unique DOM IDs and own their label/control references even when column identities match and nested widget, column, pin, day and lane containers using labelled group semantics rather than duplicate document landmarks.

## DC-WS-086 — Generic Kanban card presentation

**Requirement.** Kanban cards MUST support consumer-formatted summaries, labelled metadata, generic badges and typed body, tag, metadata and badge snippets without requiring task-specific fields.

### Acceptance details

- Board, maximized-column, detail and activity surfaces MUST share supplied presentation regions, with detail-body paint exposed through `--ui-kanban-detail-surface`.
- An explicit empty metadata array MUST suppress legacy placeholders.
- Badge values MUST remain display text independent of completion stamps and date parsing while retaining rotated stamp paint and existing card compatibility.
- Unsupported detail actions MUST be omitted when their callbacks are absent.

## DC-WS-087 — Kanban Activity

**Requirement.** Kanban Activity MUST present consumer-owned dated card entries by descending calendar day, with configurable columns and a reachable Undated section.

### Acceptance details

- Literal calendar dates MUST retain their day while timestamps use the local calendar and absent or invalid dates remain visible as undated.
- Lane headings MUST remain sticky within each day while its cards scroll, include the date beside the lane name and count, and release at the day boundary, with the centered date label straddling the top border and individual themed heading top borders remaining visible while stuck without doubling the day border at rest.
- Equal timestamps MUST preserve input order and gaps between dated sections MUST use calendar-day arithmetic.
- Card activation MUST pass card and column identity to the consumer without inferring workflow events or mutating date fields.

## DC-WS-088 — Optional Kanban anchor

**Requirement.** A Kanban board MUST accept an optional anchor column override and allow anchoring to be disabled.

### Acceptance details

- Omitted `anchorColumnId` MUST preserve the legacy primary/first-column default; an explicit identifier MUST keep that column expanded; `null` MUST disable anchoring.
- A missing explicitly selected anchor MUST NOT fall back to another column.
- Selection, moves, collapse and reordering MUST respect the resolved override.
- An anchor MUST prevent its own collapse without restricting card moves, while disabling anchoring MUST permit every ordinary column to collapse.

## DC-WS-089 — Guarded Kanban detail transitions

**Requirement.** Kanban detail MUST permit the consumer to reject asynchronous close and move requests until owned editing persistence succeeds.

### Acceptance details

- Back, Escape, outside dismissal and stage moves MUST consult the same optional guard.
- A rejected guard MUST retain the detail and its editor; writable titles MUST use a wrapping contenteditable surface.
- A failed guard, title save or move MUST expose an accessible error, retain editing state and permit retry while closing awaits an in-flight title save.
- Read-only moves MUST remain disabled in detail navigation as well as on the board, while `closeOnMove={false}` MUST retain the detail after a successful stage change.

## DC-WS-090 — Reversible column colour previews

**Requirement.** Column editing MUST preview draft colours without mutating persisted column data until Save.

### Acceptance details

- Hover and keyboard focus on a swatch MUST preview its colour on the column and its cards; leaving restores the selected draft.
- Clicking a swatch MUST select and preview the draft without persisting it.
- Save MUST notify the host with the chosen colour; Back, Escape and outside dismissal MUST restore the saved colour.
