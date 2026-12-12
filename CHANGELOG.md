# @lapismd/design-core

## 0.18.0

### Minor Changes

- [#120](https://github.com/lapismd/design-core/pull/120) [`337b809`](https://github.com/lapismd/design-core/commit/337b809c0d1783b692c5607f4c4184cd42879848) Thanks [@stevejuma](https://github.com/stevejuma)! - Add `ConditionEditor` and `ConditionList` (`@lapismd/design-core/forms/condition-editor`): a domain-free editor for workflow condition expressions built on Search Filter Input custom mode, with token highlighting, conservative diagnostics, scope-driven completion and hover, debounced host validation and a sample test panel. Search Filter Input gains an optional `errorId` that describes the editor while it is invalid.

## 0.17.1

### Patch Changes

- [#118](https://github.com/lapismd/design-core/pull/118) [`188ea04`](https://github.com/lapismd/design-core/commit/188ea04beedc65f40151dbbdd7199abccf94caa3) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep destructive Alert titles, descriptions and inherited metadata readable in Lapis dark mode by combining destructive and foreground semantics.

## 0.17.0

### Minor Changes

- [#116](https://github.com/lapismd/design-core/pull/116) [`c008196`](https://github.com/lapismd/design-core/commit/c008196f2c61124c717bd72446f725d405e05b30) Thanks [@stevejuma](https://github.com/stevejuma)! - Add the `CronEditor` form family (`@lapismd/design-core/forms/cron-editor`) with Simple and Raw modes, headless cron parsing and next-run helpers, and add `sql`/`sqlite` language aliases to the Code Editor.

## 0.16.0

### Minor Changes

- [#111](https://github.com/lapismd/design-core/pull/111) [`b56aebb`](https://github.com/lapismd/design-core/commit/b56aebb54e5e18db35663fbdace09062cfb0dc2a) Thanks [@stevejuma](https://github.com/stevejuma)! - Bottom Panel tabs gain a circular close button that appears on hover or focus and closes through the same path as the context menu (Close, or Close group for panel groups); the focused tab also closes with Delete. The active tab's indicator now sits on the tab strip's bottom divider, hover no longer paints over the divider, and the first tab starts at the panel's left edge. The global stylesheet now renders text with grayscale font smoothing (`-webkit-font-smoothing: antialiased`, `-moz-osx-font-smoothing: grayscale`), so chrome and canvas-drawn text match native macOS stroke weight.

## 0.15.1

### Patch Changes

- [#109](https://github.com/lapismd/design-core/pull/109) [`3136dd3`](https://github.com/lapismd/design-core/commit/3136dd3d9b50c89d821799bb8fb40e29c4213799) Thanks [@stevejuma](https://github.com/stevejuma)! - FilterBuilder starts a new condition on the field's `is` operator when it offers one, otherwise its first operator, and no longer renders an empty value row in the narrow layout before an operator is chosen.

## 0.15.0

### Minor Changes

- [#107](https://github.com/lapismd/design-core/pull/107) [`8d903f9`](https://github.com/lapismd/design-core/commit/8d903f977c934c86609ed86b8b6c967b87c693fc) Thanks [@stevejuma](https://github.com/stevejuma)! - Transcript gains a find bar (Mod-f / Ctrl-f) with case, whole-word and regular-expression matching, match highlighting and previous/next navigation. Hosts can bind the new `searchOpen` prop and supply the optional `replaceBlockText` callback to enable replace; without it the replace toggle and row are hidden.

## 0.14.0

### Minor Changes

- [#105](https://github.com/lapismd/design-core/pull/105) [`0e76e3d`](https://github.com/lapismd/design-core/commit/0e76e3d56d21a37ff4cd764b0b0e14d6e4199108) Thanks [@stevejuma](https://github.com/stevejuma)! - AddSectionChooser options accept an optional decorative `icon` shown before the label.

- [#105](https://github.com/lapismd/design-core/pull/105) [`0e76e3d`](https://github.com/lapismd/design-core/commit/0e76e3d56d21a37ff4cd764b0b0e14d6e4199108) Thanks [@stevejuma](https://github.com/stevejuma)! - FilePathInput and Settings `filePicker` accept a `suggest` provider and a `kind`, opening a command list of suggestions as you type or choose, and the settings chooser button now matches the input height.

- [#105](https://github.com/lapismd/design-core/pull/105) [`0e76e3d`](https://github.com/lapismd/design-core/commit/0e76e3d56d21a37ff4cd764b0b0e14d6e4199108) Thanks [@stevejuma](https://github.com/stevejuma)! - ConfigurationOptionSourceRegistry gains `setFallback`, letting a host resolve option sources registered outside the shell, such as plugin sources held by an application.

### Patch Changes

- [#105](https://github.com/lapismd/design-core/pull/105) [`0e76e3d`](https://github.com/lapismd/design-core/commit/0e76e3d56d21a37ff4cd764b0b0e14d6e4199108) Thanks [@stevejuma](https://github.com/stevejuma)! - Render a Settings quantity field as a single split control at the settings control height instead of nested bordered inputs.

## 0.13.9

### Patch Changes

- [#103](https://github.com/lapismd/design-core/pull/103) [`a91862d`](https://github.com/lapismd/design-core/commit/a91862d68e1254bbec944c8b1bb7c620018a29dc) Thanks [@stevejuma](https://github.com/stevejuma)! - Give Settings search highlights the full width of grouped rows and add space on all four sides of custom settings without shifting their content.

## 0.13.8

### Patch Changes

- [#98](https://github.com/lapismd/design-core/pull/98) [`4325a94`](https://github.com/lapismd/design-core/commit/4325a94ec16a5fad00840c418a5695bfc6bce124) Thanks [@stevejuma](https://github.com/stevejuma)! - Allow settings to show a full-width copyable output that wraps long values, such as server addresses.

## 0.13.7

### Patch Changes

- [#96](https://github.com/lapismd/design-core/pull/96) [`c6afc40`](https://github.com/lapismd/design-core/commit/c6afc408cbb8a853db73b17af760a86c308e0dd1) Thanks [@stevejuma](https://github.com/stevejuma)! - Allow consumers to add icon-bearing actions to the Kanban column options menu.

## 0.13.6

### Patch Changes

- [#93](https://github.com/lapismd/design-core/pull/93) [`afda8ed`](https://github.com/lapismd/design-core/commit/afda8edbf346d86fc886774968207ea7822db703) Thanks [@stevejuma](https://github.com/stevejuma)! - Dispose the emoji selection panel immediately when its popover closes so rapid
  reopening starts with fresh search state and cannot retain a closing session.
  Keep emoji and status-overflow closing shells free of labels after their popup
  role is removed, preserving valid accessibility through exit animations.

## 0.13.5

### Patch Changes

- [#89](https://github.com/lapismd/design-core/pull/89) [`5fa9157`](https://github.com/lapismd/design-core/commit/5fa91575e67829dca6b84f277e5f3a96782a10ba) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep visible textual reaction fallbacks and their counts in accessible names,
  including when a host supplies actor or context labels. Preserve ordinary
  Unicode-only names, custom-image presentation and reaction callbacks.

- [#89](https://github.com/lapismd/design-core/pull/89) [`3305736`](https://github.com/lapismd/design-core/commit/330573685ca448e9d0cffbbeee08ebdc903c4015) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep destructive alert descriptions at the full semantic foreground tone so
  normal-size error text meets contrast requirements in light and dark modes.

## 0.13.4

### Patch Changes

- [#83](https://github.com/lapismd/design-core/pull/83) [`1c5692b`](https://github.com/lapismd/design-core/commit/1c5692bb840cce4e0541a29e5876838f483b6000) Thanks [@stevejuma](https://github.com/stevejuma)! - Preserve editor and portalled dialog focus when responsive shell mode changes, while retaining focus handoff from panels that leave their mobile presentation.

## 0.13.3

### Patch Changes

- [#81](https://github.com/lapismd/design-core/pull/81) [`9ce0f6e`](https://github.com/lapismd/design-core/commit/9ce0f6eabb8e00fdc680db9bbe1eb58538c3f600) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep notification-center headers fixed while long progress and history lists scroll inside the bounded panel.

## 0.13.2

### Patch Changes

- [#78](https://github.com/lapismd/design-core/pull/78) [`55201a1`](https://github.com/lapismd/design-core/commit/55201a16f3e8adec08d1c9be220dfe8587df72db) Thanks [@lapismd-dependency-bot](https://github.com/apps/lapismd-dependency-bot)! - Refresh first-party Lapis dependencies to the published versions recorded in this pull request.

## 0.13.1

### Patch Changes

- [#76](https://github.com/lapismd/design-core/pull/76) [`1fa3286`](https://github.com/lapismd/design-core/commit/1fa32864c754b0eb4ecc1d4a856d3524a95ffcae) Thanks [@stevejuma](https://github.com/stevejuma)! - Bound long Kanban lanes to a measured viewport window while preserving selection, keyboard navigation, drag behaviour and refresh position.

## 0.13.0

### Minor Changes

- [#74](https://github.com/lapismd/design-core/pull/74) [`969a507`](https://github.com/lapismd/design-core/commit/969a50705ed05fe9fb21214bdb4653e956adc051) Thanks [@stevejuma](https://github.com/stevejuma)! - Restore live workspace Auto layout detection, replace mobile sidebar selectors with shadcn Select, expose transient mobile navigation and consumer search/creation actions, connect the mobile command palette, and restore scroll-aware mobile chrome. Use shared sidebar toggles and keep the Settings close action reachable in compact containers.

### Patch Changes

- [#73](https://github.com/lapismd/design-core/pull/73) [`a287001`](https://github.com/lapismd/design-core/commit/a287001d3d70519f1f63e1d838430936211c6f34) Thanks [@lapismd-dependency-bot](https://github.com/apps/lapismd-dependency-bot)! - Refresh first-party Lapis dependencies to the published versions recorded in this pull request.

## 0.12.4

### Patch Changes

- [#71](https://github.com/lapismd/design-core/pull/71) [`b4ca5f2`](https://github.com/lapismd/design-core/commit/b4ca5f2b36357cc0a856b627a09ee766d1a1ffac) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep read-only Kanban cards clickable and keyboard-accessible after host data
  refreshes, without allowing drag lifts or drop targets.

## 0.12.3

### Patch Changes

- [#69](https://github.com/lapismd/design-core/pull/69) [`1cb85ac`](https://github.com/lapismd/design-core/commit/1cb85ac4e2dec3d59f5bca9e6ed6f20a0338981f) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep repeated Kanban and Activity embeds accessible using labelled widget groups and per-instance column IDs. Preserve column names and data identity while avoiding duplicate document landmarks and title/control IDs.

## 0.12.2

### Patch Changes

- [#67](https://github.com/lapismd/design-core/pull/67) [`0dffb67`](https://github.com/lapismd/design-core/commit/0dffb673466ef3122951d7242bec382b7987c22f) Thanks [@stevejuma](https://github.com/stevejuma)! - Render Kanban as a labelled region so it can embed within a workspace without nested or duplicate main landmarks.

## 0.12.1

### Patch Changes

- [#65](https://github.com/lapismd/design-core/pull/65) [`a313b58`](https://github.com/lapismd/design-core/commit/a313b58d00a4e8f892b6012cb76a895d1d210d4c) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep a visible themed top border on sticky Kanban Activity column headings while their day content scrolls. Overlap the resting heading edge with the day border to retain a single separator.

## 0.12.0

### Minor Changes

- [#63](https://github.com/lapismd/design-core/pull/63) [`3e37174`](https://github.com/lapismd/design-core/commit/3e3717428fe76f1273993e6037f5ca2ff58a9bea) Thanks [@stevejuma](https://github.com/stevejuma)! - Add an optional `onCardOpen` activation override and a `movesEnabled` gate to the Kanban Board. `onCardOpen` receives `(cardId, columnId)` from card clicks, the board-level Enter fallback, pinned-card clicks, and column-view opens instead of the built-in detail dialog opening. `movesEnabled={false}` disables drag lifts, drop targets, move pills, and the Shift+arrow move shortcut for read-only boards while keeping navigation and dialogs intact. The in-flow board surfaces now follow a `--kanban-board-height` custom property (default `100dvh`), letting embedded hosts bound the board to a shorter container without clipping lane borders. The family is also removed from the workspace barrel (it stays on its dedicated `./workspace/kanban` subpath) because `@dnd-kit/dom` reads `ResizeObserver` at module scope, which node and jsdom barrel consumers do not provide.

- [#63](https://github.com/lapismd/design-core/pull/63) [`3e37174`](https://github.com/lapismd/design-core/commit/3e3717428fe76f1273993e6037f5ca2ff58a9bea) Thanks [@stevejuma](https://github.com/stevejuma)! - Add generic card summaries, metadata grids, stamp badges and presentation snippets, an Activity timeline, configurable column anchoring, guarded detail transitions and reversible column-colour previews. Keep bounded column headers visible while card stacks scroll. Activity lane headings retain their date and count while scrolling within each day, with the centered date label on the day boundary.

### Patch Changes

- [#63](https://github.com/lapismd/design-core/pull/63) [`3e37174`](https://github.com/lapismd/design-core/commit/3e3717428fe76f1273993e6037f5ca2ff58a9bea) Thanks [@stevejuma](https://github.com/stevejuma)! - Pin the reviewed Bits UI runtime version while its version-bound patch is required, and reject incompatible package declarations before packed-consumer installation.

## 0.11.0

### Minor Changes

- [#61](https://github.com/lapismd/design-core/pull/61) [`dfacfa5`](https://github.com/lapismd/design-core/commit/dfacfa5c1a5a90053fb00ad7a3b0d23d73d79dfd) Thanks [@stevejuma](https://github.com/stevejuma)! - Add a generic Kanban Board workspace family (`@lapismd/design-core/workspace/kanban`) ported from the legacy Fizzy task board: collapsible columns with options menus and colour swatches, `@dnd-kit/svelte` pointer and keyboard drag & drop with a drag overlay, the sticky pinned-card corner, golden tickets and stamps, the full-screen card detail dialog with a consumer `body` snippet, and the full-screen column view. Grouping, persistence and card body content remain consumer responsibilities.

## 0.10.1

### Patch Changes

- [#59](https://github.com/lapismd/design-core/pull/59) [`e75c980`](https://github.com/lapismd/design-core/commit/e75c98083bbd87accfb7ad04447e066ad4214fb0) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep the top tab-header divider continuous through native-control clearances when sidebars close, preserving active-tab contours and pointer behaviour.

## 0.10.0

### Minor Changes

- [#57](https://github.com/lapismd/design-core/pull/57) [`a95cf23`](https://github.com/lapismd/design-core/commit/a95cf238b9593147d754e2a595c84f6619848a84) Thanks [@stevejuma](https://github.com/stevejuma)! - Support host-supplied leading and trailing native window controls in workspace headers, including live title-bar height, layout changes and zoom.

## 0.9.1

### Patch Changes

- [#53](https://github.com/lapismd/design-core/pull/53) [`085f802`](https://github.com/lapismd/design-core/commit/085f8027668da6851208d810ff14781f256a3fb5) Thanks [@stevejuma](https://github.com/stevejuma)! - Use foreground semantics and a persistent underline for link Buttons so primary fill colours do not produce unreadable text on dark surfaces.

- [#53](https://github.com/lapismd/design-core/pull/53) [`085f802`](https://github.com/lapismd/design-core/commit/085f8027668da6851208d810ff14781f256a3fb5) Thanks [@stevejuma](https://github.com/stevejuma)! - Reconcile rejected controlled settings writes to their authoritative source value.
  Keep a saved change visible after a lost acknowledgement while retaining its
  inline error; fall back to the previous value if the source cannot be read.

## 0.9.0

### Minor Changes

- [#51](https://github.com/lapismd/design-core/pull/51) [`293bfea`](https://github.com/lapismd/design-core/commit/293bfeab6efd4c99142933d2b21e87a36c53216b) Thanks [@stevejuma](https://github.com/stevejuma)! - Allow hosts replacing the CanvasTable toolbar to control text wrapping and column colours, including rich cell content and matching custom header tints.

- [#51](https://github.com/lapismd/design-core/pull/51) [`daa3d13`](https://github.com/lapismd/design-core/commit/daa3d137e4699de0bad1032e7a45e563706ef1ab) Thanks [@stevejuma](https://github.com/stevejuma)! - Add composable CanvasTable columns, measured expanded rows, configurable table chrome and scoped single/multiple row selection. Allow authoritative custom FilterBuilder validation with effective types and accessible editor errors.

- [#51](https://github.com/lapismd/design-core/pull/51) [`7045760`](https://github.com/lapismd/design-core/commit/7045760617b39fbd7d1d886c181e389a1d42a239) Thanks [@stevejuma](https://github.com/stevejuma)! - Use whole-row selection in read-only CanvasTables, with ordinary, modifier and range clicks, row keyboard navigation and stable selection across filtering and sorting. Editable tables retain independent cell selection and row checkboxes.

- [#51](https://github.com/lapismd/design-core/pull/51) [`0158a4f`](https://github.com/lapismd/design-core/commit/0158a4fe8f50e2e39f70a7c464cbb555baa58590) Thanks [@stevejuma](https://github.com/stevejuma)! - Compose CanvasTable with the shared two-axis ScrollArea. Add typed viewportProps
  to preserve custom viewport semantics and handlers in styled and native modes.

### Patch Changes

- [#51](https://github.com/lapismd/design-core/pull/51) [`108ab51`](https://github.com/lapismd/design-core/commit/108ab5146b628086d8da076ca88fb5d663d60e76) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep rich table text below the fixed gutter during rapid compositor scrolling,
  and use Lucide expansion/collapse icons in the composable table stories.

- [#51](https://github.com/lapismd/design-core/pull/51) [`293bfea`](https://github.com/lapismd/design-core/commit/293bfeab6efd4c99142933d2b21e87a36c53216b) Thanks [@stevejuma](https://github.com/stevejuma)! - Preserve nested control indicator colours inside Command items.

- [#51](https://github.com/lapismd/design-core/pull/51) [`7045760`](https://github.com/lapismd/design-core/commit/7045760617b39fbd7d1d886c181e389a1d42a239) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep rich table row highlights and cell outlines attached to their content during native scrolling, including delayed scroll notifications.

- [#51](https://github.com/lapismd/design-core/pull/51) [`dc01f27`](https://github.com/lapismd/design-core/commit/dc01f27ba7363b496bf99aa3403366e6c3656b60) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep expanded row details horizontally anchored during scrolling, default their
  typography to the UI sans font, and demonstrate compact disclosure buttons with
  a realistic account-review detail.

## 0.8.0

### Minor Changes

- [#49](https://github.com/lapismd/design-core/pull/49) [`3fe4519`](https://github.com/lapismd/design-core/commit/3fe4519fb15a05ea4462c58dd59e93d6b686fc75) Thanks [@stevejuma](https://github.com/stevejuma)! - Add a host-controlled CanvasTable with spreadsheet editing, toolbar and menus,
  optional sheet row numbers and independent checkbox row selection. Keep CSV
  integration and data persistence in consumers.

- [#49](https://github.com/lapismd/design-core/pull/49) [`a31f9ff`](https://github.com/lapismd/design-core/commit/a31f9ff7ca959ff23ae8aa242575780b753ae922) Thanks [@stevejuma](https://github.com/stevejuma)! - Add a standalone structured FilterBuilder with nested groups and typed condition
  editors. Add opt-in controlled Canvas Table filtering, conservative column-type
  inference and user type overrides.

### Patch Changes

- Keep outline and ghost Button labels aligned with the active theme foreground.
- Include visible overflowing content when fitting Column Canvas widths, while
  excluding hidden and inert descendants.

## 0.7.4

### Patch Changes

- [#47](https://github.com/lapismd/design-core/pull/47) [`16cda14`](https://github.com/lapismd/design-core/commit/16cda1401c8cbae58fa9cc6bc93d82b592395662) Thanks [@stevejuma](https://github.com/stevejuma)! - Require the released Mira 0.1.4 private math repair and patched KaTeX runtime.
  Retire the obsolete packed KaTeX audit exception so public Core consumers must
  pass production dependency audits with zero findings. Preserve public imports,
  Markdown behavior and the independently qualified Bits UI lifecycle patch.

## 0.7.3

### Patch Changes

- [#42](https://github.com/lapismd/design-core/pull/42) [`7d4091d`](https://github.com/lapismd/design-core/commit/7d4091d81f18a1e402c079f78034abeb169918af) Thanks [@stevejuma](https://github.com/stevejuma)! - Use the supported JSON grammar for captured transcript code, preserving property
  highlighting and exact source coordinates without parser diagnostics. Retain
  Swipe Item action policy before consumer callbacks and stop automatic closing
  after synchronous owner disposal.

  Allow Escape from the Problems quick-fix trigger to reach its portalled menu
  while retaining row-activation isolation for the other keys.

  Ship the authorized temporary Bits UI 2.20.2 lifecycle/focus patch with exact
  consumer-root installation and removal provenance. Every consumer must apply
  the same root pnpm patch; dependency metadata does not propagate it.

## 0.7.2

### Patch Changes

- [#43](https://github.com/lapismd/design-core/pull/43) [`48f9820`](https://github.com/lapismd/design-core/commit/48f9820f5216f6a4b65b0dd6f9e37bc80994328c) Thanks [@stevejuma](https://github.com/stevejuma)! - Preserve mounted status controls during metadata updates and keep Explorer
  reveal flashes from stealing later input focus. Use theme foreground on outline
  and ghost buttons, and fit nested or transparent column content while excluding
  hidden subtrees.

  Consume the patched Minimatch release for editor associations while preserving
  matching and specificity behavior.

## 0.7.1

### Patch Changes

- [#38](https://github.com/lapismd/design-core/pull/38) [`e03b677`](https://github.com/lapismd/design-core/commit/e03b6776d20e7506eacb6e048c9726a0bc77d64c) Thanks [@stevejuma](https://github.com/stevejuma)! - Fence composer completion callbacks after their owning editor is destroyed so
  conversation switching and comment teardown do not read retired reactive state.

- [#40](https://github.com/lapismd/design-core/pull/40) [`86f0182`](https://github.com/lapismd/design-core/commit/86f01828f129eae21536b1ea94a01897c3081649) Thanks [@stevejuma](https://github.com/stevejuma)! - Restore the latest focus target without reading destroyed surface-owner props,
  and retain accessible selected Filter Command Picker text in Lapis dark mode.

- [#40](https://github.com/lapismd/design-core/pull/40) [`3b0392c`](https://github.com/lapismd/design-core/commit/3b0392ca4a15a2e88cc7ce43a3bf4f0ea58e99fa) Thanks [@stevejuma](https://github.com/stevejuma)! - Retain the transcript's bottom lock when a delayed scroll event arrives after
  captured output grows, while preserving deliberate upward reading.

## 0.7.0

### Minor Changes

- [#33](https://github.com/lapismd/design-core/pull/33) [`1ec9aec`](https://github.com/lapismd/design-core/commit/1ec9aecb9127770fe20c42f1614b742712575c7b) Thanks [@stevejuma](https://github.com/stevejuma)! - Add the themed Radio Group foundation for single-choice forms, with native CSS,
  public styling tokens and accessible keyboard interaction. Retain compound style
  ownership and semantic FieldLabel relationships during registry conversion.

- [#33](https://github.com/lapismd/design-core/pull/33) [`7e19dba`](https://github.com/lapismd/design-core/commit/7e19dbac457068094af452634575ffa3c7380260) Thanks [@stevejuma](https://github.com/stevejuma)! - Support custom statusContent in Composer and MarkdownComposer so hosts can compose shared message metadata inside the attached footer. Custom content owns its accessible announcement, and error banners use semantic red text and icons on a tinted background. Dark themes use a lighter semantic red for readable error contrast; shared MessageMetadata inherits the attached footer typography so it matches ordinary composer status feedback.

- [#33](https://github.com/lapismd/design-core/pull/33) [`acf9a53`](https://github.com/lapismd/design-core/commit/acf9a53c935d91233893f29b78da135557100019) Thanks [@stevejuma](https://github.com/stevejuma)! - Add shared source-preserving chat reference rendering and host codecs, inline comment suggestions, and configurable transcript actions using MessageActions. Keep icon-only comment actions clear of tool controls and omit wholly unavailable hover bars.

  Retain jj-store's filled author chip in preview and composer, optional host
  profile hover cards, and source-preserving composer removal.

- [#33](https://github.com/lapismd/design-core/pull/33) [`ce47a52`](https://github.com/lapismd/design-core/commit/ce47a523ab90bf83e1aa74bb2239d3526095b835) Thanks [@stevejuma](https://github.com/stevejuma)! - Add a CommentComposer actions slot and keep transcript hover controls in the same row before the formatting toggle. Hidden controls reserve no width, and visible controls stay within the comment without covering its text.

- [#33](https://github.com/lapismd/design-core/pull/33) [`19bd7f8`](https://github.com/lapismd/design-core/commit/19bd7f8ded14d6eade213f97c417ebd69b79c5a5) Thanks [@stevejuma](https://github.com/stevejuma)! - Add a right-aligned formatting toggle to CommentComposer using shared Markdown actions and public Mira commands. Support semantic destructive disclosure tones and compact trailing tool/disclosure spacing in Transcript.

- [#33](https://github.com/lapismd/design-core/pull/33) [`b70c26f`](https://github.com/lapismd/design-core/commit/b70c26fcc7a393040a86cce9143f5f43466ad46d) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep comment formatting controls at the far right without hidden hover-action width, align toolbar glyphs with the text, and include the shared emoji picker with optional host palettes and custom emoji serialization.

- [#33](https://github.com/lapismd/design-core/pull/33) [`0620055`](https://github.com/lapismd/design-core/commit/0620055347d8c6aa3efc7a35b1163976d5f0f407) Thanks [@stevejuma](https://github.com/stevejuma)! - Extend diff collections with host content, intrinsic sizing, continuous sections, complete header disclosure, unchanged-context folding, conflict indicators and aggregate directory statistics. Preserve selected frames and opaque sticky headers.

  Isolate nested AppShell responsive styles, support Column Canvas fit/default-width toggling, honor document composer host minima, retain retry after rejected Explorer opens, and improve warning-tag and themed search-placeholder contrast.

- [#33](https://github.com/lapismd/design-core/pull/33) [`625f2da`](https://github.com/lapismd/design-core/commit/625f2da80084a76e51625846a1c4cfe1088bd185) Thanks [@stevejuma](https://github.com/stevejuma)! - Add a filename-based FileTypeIcon with xs, s, md and lg sizes, native styling tokens and a curated Material artwork subset covering developer and personal-vault files. Use it in default file listings, diff and merge headers, captured chat files, normalized tool read/edit/search results and default Explorer file rows while preserving host icon overrides, status indicators and exact navigation targets.

- [#33](https://github.com/lapismd/design-core/pull/33) [`4bca9ab`](https://github.com/lapismd/design-core/commit/4bca9ab6e4d06d05fcd1a9bdc9bcc517d5945230) Thanks [@stevejuma](https://github.com/stevejuma)! - Add opt-in responsive topbar placement, attached sidebar surfaces and shared rail
  sections, plus overlay-page footer and close controls with child-owned scrolling
  and responsive inset tokens. Retain existing shell defaults and persistence.
  Coalesce shell geometry measurements to prevent ResizeObserver loop diagnostics.

### Patch Changes

- [#33](https://github.com/lapismd/design-core/pull/33) [`6fe8ef0`](https://github.com/lapismd/design-core/commit/6fe8ef0c5ca5650c86320261fd5beacc2460ced3) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep Avatar image failures scoped to their original image request. Late failures no longer read destroyed parent state or replace a newer image with initials.

- [#33](https://github.com/lapismd/design-core/pull/33) [`525b4bb`](https://github.com/lapismd/design-core/commit/525b4bb98aa1f29db98c13ed52e3496688933d2f) Thanks [@stevejuma](https://github.com/stevejuma)! - Retain the captured comment thread while its Markdown quote is being removed.

- [#33](https://github.com/lapismd/design-core/pull/33) [`1c49b33`](https://github.com/lapismd/design-core/commit/1c49b33cf81a008b30b3cdcd0ff5d174d9d1ec4e) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep the Document MarkdownComposer input framed while an attached status is present, so warning/error banners join the same opaque body as Classic view. Restore the prose surface when feedback clears without remounting the editor or losing drafts.

- [#33](https://github.com/lapismd/design-core/pull/33) [`36110ae`](https://github.com/lapismd/design-core/commit/36110ae43a965ed590dba8e795c15e06149060eb) Thanks [@stevejuma](https://github.com/stevejuma)! - Make expanded transcript comment quotes share their enclosing context background.
  Request host removal on plain Backspace in an already empty editable comment,
  retaining the editor when deleting its final character and protecting blocked or
  composing editors.

## 0.6.0

### Minor Changes

- [`c7c042f`](https://github.com/lapismd/design-core/commit/c7c042f24e54ca8af7b03da938cbd00cba33b218) Thanks [@stevejuma](https://github.com/stevejuma)! - Add avatar groups, author cards, reference chips, link previews, spoilers, relative timestamps, exact unit-aware numeric inputs, Markdown composer suggestions and nested thread presentation using host-owned data and callbacks.

- [`b7473b0`](https://github.com/lapismd/design-core/commit/b7473b04c29eb4d9102c3eda1b79917ef0882ac3) Thanks [@stevejuma](https://github.com/stevejuma)! - Add shared Transcript, HistoryEdge, exact-anchor comment coordination and comment
  queue/reply navigation with jj-store presentation and host-owned delivery.

- [`a007abd`](https://github.com/lapismd/design-core/commit/a007abd0fd8c50957cb868f7872c45246a753df3) Thanks [@stevejuma](https://github.com/stevejuma)! - Add host-owned transcript footer, queued-message presentation, XML prompt context, sent-context disclosures, reactions and author popovers with shared status banners and tighter Markdown parity.

### Patch Changes

- Keep visible values, avatar initials, counts and complete rich-row text in accessible control names across Forms, Filter, Shell, Workspace and AI presentation.
- Pin the already qualified Vaul Svelte Drawer preview instead of the floating next tag.

- [`fd2a327`](https://github.com/lapismd/design-core/commit/fd2a327f65c7177d7aa82acbe7ec6f7e2e504af8) Thanks [@stevejuma](https://github.com/stevejuma)! - Use compact shared AvatarGroup presentation beside Transcript reply links,
  retain participant tooltips and hover stacking, and document all supported sizes.
  Keep reply underlines on the count text and use a consistent compact rhythm for
  transcript tool and file disclosures.

  Allow AuthorCard member composition in AvatarGroup and reuse optional shared
  AuthorCards for all Transcript identities, with configurable hover/click behavior.

- [`a57a38e`](https://github.com/lapismd/design-core/commit/a57a38e24c0f79a5702e2666b5e35041d6babdf4) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep default syntax highlighting and small error-status labels readable in dark mode while preserving explicit syntax themes. Retain complete visible tool-disclosure labels and accessible execution status in the 0.5 package.

  Retain readable tool-failure text and deletion counts on Lapis light and dark surfaces.

- [`714f487`](https://github.com/lapismd/design-core/commit/714f487764b35d550b36255711c3c28b4b6b3fc6) Thanks [@stevejuma](https://github.com/stevejuma)! - Await admitted App Shell plugin transitions and persistence before stopping plugins, and expose a host flush boundary.

- [`bb8b341`](https://github.com/lapismd/design-core/commit/bb8b34103902f45f26e2a752a5c38beae951427a) Thanks [@stevejuma](https://github.com/stevejuma)! - Surround the FilePathInput path and Browse button with one shared focus ring,
  including keyboard navigation, invalid fields and forced-colors presentation.

- [`f4b01a3`](https://github.com/lapismd/design-core/commit/f4b01a3c0415bb59f88b669698ec079f2e66b26a) Thanks [@stevejuma](https://github.com/stevejuma)! - Use PanelToggleIcon in Workspace, AppShell, Sidebar and mobile visibility controls,
  preserving controller behavior and each surface's sizing. Sidebar.Trigger accepts
  an optional left/right side.

- [`9a6bfa1`](https://github.com/lapismd/design-core/commit/9a6bfa196e698a693227ab718c0468e82204e6d0) Thanks [@stevejuma](https://github.com/stevejuma)! - Indent expanded XML prompt-context bodies beyond their parent tag labels, keeping
  nested Markdown and child sections visually inside their owning element.

- [`068a97b`](https://github.com/lapismd/design-core/commit/068a97b0ad90250444fbb5e31390712ddc429ef4) Thanks [@stevejuma](https://github.com/stevejuma)! - Align root Markdown in prompt context with the top-level XML tag labels without
  adding extra indentation to nested bodies.

- [`f81d890`](https://github.com/lapismd/design-core/commit/f81d8909b17962eb57b42c98dcbc2ba775a42b3c) Thanks [@stevejuma](https://github.com/stevejuma)! - Consume published Mira 0.1 with table readers, refresh Visual Delta readiness tooling, and update patched Storybook/Vite development tools. Keep screenshot comparison outside CI.

- [`b3fb5ea`](https://github.com/lapismd/design-core/commit/b3fb5ea7cf2556e8eea35da2eb00dd1a4465806f) Thanks [@stevejuma](https://github.com/stevejuma)! - Match search focus borders and rings to shadcn Input and stack sans-serif suggestion labels above descriptions.

- [`187194b`](https://github.com/lapismd/design-core/commit/187194b3a6c6f2502712c44d79e377205e0a367b) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep closed AppShell sidebars out of the layout when consumer visibility is restored after Settings navigation.

- [`e0ca382`](https://github.com/lapismd/design-core/commit/e0ca382fd43f0dd32f131c3fedfa3269e999dba5) Thanks [@stevejuma](https://github.com/stevejuma)! - Restore compact Workspace tab hit targets so selection, native dragging and
  insertion remain stable while hovering menu and close controls.

- [`fd2a327`](https://github.com/lapismd/design-core/commit/fd2a327f65c7177d7aa82acbe7ec6f7e2e504af8) Thanks [@stevejuma](https://github.com/stevejuma)! - Use the shared PanelToggle's default button styling and hover/focus behavior for
  Workspace sidebar and bottom-panel controls. Keep standard icons fixed at 16px
  when expanded and preserve controller actions, labels, hints and drag exclusions.

## 0.5.1

### Patch Changes

- [#29](https://github.com/lapismd/design-core/pull/29) [`41efbc9`](https://github.com/lapismd/design-core/commit/41efbc9b68652c03ad92d15353e8c13b4f827492) Thanks [@stevejuma](https://github.com/stevejuma)! - Preserve text and keyboard caret movement when typing begins before an
  autocomplete's deferred opening selection. This also prevents the first
  character of a new chip value from being replaced.

## 0.5.0

### Minor Changes

- [#27](https://github.com/lapismd/design-core/pull/27) [`24e6c27`](https://github.com/lapismd/design-core/commit/24e6c2774ae3f6ded9937f831f5df2b1ab73ae89) Thanks [@stevejuma](https://github.com/stevejuma)! - Add a compact TagList with measured ordered overflow, optional icons, semantic
  tones, controlled active states, accessible tooltips and an all-tags popover.
  Compose existing chip primitives with native CSS and host-owned callbacks.

## 0.4.0

### Minor Changes

- [#25](https://github.com/lapismd/design-core/pull/25) [`ed1b35f`](https://github.com/lapismd/design-core/commit/ed1b35f7e1b36986309be386ce93e8612b3ac90c) Thanks [@stevejuma](https://github.com/stevejuma)! - Add controlled MarkdownComposer and host-supplied MessageActions to Chat, and
  extend ReactionBar with custom-image emoji and disabled/restricted selection
  while retaining experimental imports. Composer can retain submitted drafts.
  Add CommentComposer for compact inline and captured-source comment drafts.

### Patch Changes

- [#25](https://github.com/lapismd/design-core/pull/25) [`ed1b35f`](https://github.com/lapismd/design-core/commit/ed1b35f7e1b36986309be386ce93e8612b3ac90c) Thanks [@stevejuma](https://github.com/stevejuma)! - Prepare plain browser CSS and licensed font assets in published archives so
  consumers do not need Tailwind compilation or source scanning. Keep authoring
  tools in development dependencies and audit packaged CSS for utility leakage.

  Repair compound component selectors and reject utility leakage in source and
  archive checks. Preserve compact cards, disabled fields, tab indicators and
  joined toggles; expose semantic section dividers without utility classes.

- [#25](https://github.com/lapismd/design-core/pull/25) [`ed1b35f`](https://github.com/lapismd/design-core/commit/ed1b35f7e1b36986309be386ce93e8612b3ac90c) Thanks [@stevejuma](https://github.com/stevejuma)! - Add ResponsiveTabs, Avatar, AvatarPicker and AppShell.Topbar with native CSS,
  controlled host-owned values and public review examples. Introduce the Chat
  entry point and safe Mira MarkdownContent while preserving existing AI imports.
  Qualify the published Mira 0.0.5 dependency and expose Chat in the offline catalog.

  Add normalized rich tool details with formatted/raw switching and shell, file,
  diff and search presentation, plus optional ToolCalls presentation data.

- [#25](https://github.com/lapismd/design-core/pull/25) [`ed1b35f`](https://github.com/lapismd/design-core/commit/ed1b35f7e1b36986309be386ce93e8612b3ac90c) Thanks [@stevejuma](https://github.com/stevejuma)! - Add a shared EmojiPicker with a lazily loaded full catalog, search, categories,
  skin tones, suggested reactions and custom-image emoji. Preserve explicit
  restricted lists, string selection callbacks and existing AI experimental imports.

  Provide controlled opening, custom trigger content, explicit themes and native
  component CSS without requiring Tailwind tooling.

## 0.3.5

### Patch Changes

- [#23](https://github.com/lapismd/design-core/pull/23) [`dde430a`](https://github.com/lapismd/design-core/commit/dde430a6854a0d303bc56d73e646ede22864137e) Thanks [@stevejuma](https://github.com/stevejuma)! - Allow controlled full-width Settings adapters to place header controls beside their label. Keep file inputs and their native file-selection button within the shared Settings control height.

## 0.3.4

### Patch Changes

- [#21](https://github.com/lapismd/design-core/pull/21) [`81c077a`](https://github.com/lapismd/design-core/commit/81c077a4eda3fa669e36007ee72edbb5904a4afc) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep Settings labels readable at constrained widths and place action feedback across the full row below its controls.

## 0.3.3

### Patch Changes

- [#19](https://github.com/lapismd/design-core/pull/19) [`9732cad`](https://github.com/lapismd/design-core/commit/9732cad5a2c526ecf9b9e649a9964bc28ed08d8a) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep the visible mobile tab count in the accessible action name without punctuation separating the count from its action.

- [#19](https://github.com/lapismd/design-core/pull/19) [`05ebff3`](https://github.com/lapismd/design-core/commit/05ebff382e0848f9ebcf8df0eaece3a88d3e8fde) Thanks [@stevejuma](https://github.com/stevejuma)! - Include visible status segments and shortened copyable values in their accessible names while retaining tooltip context and the full copy payload.

## 0.3.2

### Patch Changes

- [#17](https://github.com/lapismd/design-core/pull/17) [`54e7bac`](https://github.com/lapismd/design-core/commit/54e7bacf1261bb5450bbb16a72c367d74eb86674) Thanks [@stevejuma](https://github.com/stevejuma)! - Use bold section headings in Lapis workspace settings and allow hosts to reserve the full native window-controls inset when a tab group is maximized.

- [#17](https://github.com/lapismd/design-core/pull/17) [`fd6bd54`](https://github.com/lapismd/design-core/commit/fd6bd54b9357f4358d8858b20b0ce771c5cce6f4) Thanks [@stevejuma](https://github.com/stevejuma)! - Align line-tab selection indicators with the divider and remove teleported mobile sidebar content when its owning shell is destroyed.

  The dev catalog and browser runner share explicit runtime/icon prebundling.
  Pointer suites wait for the client compiler to prepare shared entries before
  starting their existing interaction readiness clocks.
  Workspace pointer acceptance runs serially, matching the catalog's existing
  lifecycle policy and other pointer lanes, so concurrent cold compilation cannot
  starve a second scenario's unchanged readiness deadline.

## 0.3.1

### Patch Changes

- [#16](https://github.com/lapismd/design-core/pull/16) [`f94fb98`](https://github.com/lapismd/design-core/commit/f94fb9852f6c3e54ea57f89c2f185b6f00c68e35) Thanks [@stevejuma](https://github.com/stevejuma)! - Release the Composer Input handle correctly through reactive consumer bindings during teardown while preserving replacement handles. Keep Svelte runtime diagnostics fatal even when component cleanup catches the immediate error.

- [#13](https://github.com/lapismd/design-core/pull/13) [`5f533e6`](https://github.com/lapismd/design-core/commit/5f533e656601015b5a5dd3a680f5e97fd13cd1d2) Thanks [@stevejuma](https://github.com/stevejuma)! - Preserve emoji-grid keyboard focus when delayed popover opening frames complete.

- [#15](https://github.com/lapismd/design-core/pull/15) [`02756cb`](https://github.com/lapismd/design-core/commit/02756cb32a5405db45cb47cae9e28d448d20651f) Thanks [@stevejuma](https://github.com/stevejuma)! - Require Bits UI 2.19.5 to prevent Scroll Area resize callbacks and text-selection pointer handlers from reading destroyed Svelte state. Make Svelte runtime diagnostics fatal in Storybook tests and preserve the editing Dialog Frame example's initial field focus.

## 0.3.0

### Minor Changes

- [#10](https://github.com/lapismd/design-core/pull/10) [`eeb8cdf`](https://github.com/lapismd/design-core/commit/eeb8cdf0bb9a2688e3c4ca74e16f18102fb2336a) Thanks [@stevejuma](https://github.com/stevejuma)! - Support application-controlled notification toasts with stable records, severity icons and colors, dismissal/action callbacks and interaction-aware timers. The optional viewport portal retains modal keyboard access and cleans up on teardown; the existing app-backed API remains compatible.

- [#10](https://github.com/lapismd/design-core/pull/10) [`eeb8cdf`](https://github.com/lapismd/design-core/commit/eeb8cdf0bb9a2688e3c4ca74e16f18102fb2336a) Thanks [@stevejuma](https://github.com/stevejuma)! - Add `inputMode="custom"` to SearchFilterBar and SearchFilterInput for host-provided CodeMirror grammars, highlighting and completions. Reactive extension changes retain the draft, selection and undo history while using the shared accessible input and error chrome.

- [#10](https://github.com/lapismd/design-core/pull/10) [`eeb8cdf`](https://github.com/lapismd/design-core/commit/eeb8cdf0bb9a2688e3c4ca74e16f18102fb2336a) Thanks [@stevejuma](https://github.com/stevejuma)! - Add optional borderless search focus, multiline editor semantics and clearer invalid-query feedback.

- [#10](https://github.com/lapismd/design-core/pull/10) [`eeb8cdf`](https://github.com/lapismd/design-core/commit/eeb8cdf0bb9a2688e3c4ca74e16f18102fb2336a) Thanks [@stevejuma](https://github.com/stevejuma)! - Add delayed collapsed-column previews, interactive trailing canvas content,
  compact panel toggles, lazy and virtualized file listings, and merge header
  controls that preserve drafts and scrolling. Preserve strict consumer types,
  host-controlled tool-call presentation, and settings heading typography.

  Refresh Mira's range to admit compatible pre-1.0 patches, and move validation to
  the published optional-search Spec Validator and maintained Changesets toolchain.

- [#10](https://github.com/lapismd/design-core/pull/10) [`eeb8cdf`](https://github.com/lapismd/design-core/commit/eeb8cdf0bb9a2688e3c4ca74e16f18102fb2336a) Thanks [@stevejuma](https://github.com/stevejuma)! - Support fixed Column Canvas layouts inside styled Scroll Areas, including sticky
  return rails. Add explicit scroll strategies to column bodies, Command View
  lists and FileDiff panes, and an opt-in filled Scroll Area content layout.
  Keep inactive tab labels opaque.
  Allow hosts to distinguish split diff pane landmarks, and cancel queued canvas
  measurements after teardown.

  Expose opt-in native File Listing file and directory drag callbacks and host
  eligibility predicates while retaining ordinary selection and disclosure.

### Patch Changes

- [#10](https://github.com/lapismd/design-core/pull/10) [`eeb8cdf`](https://github.com/lapismd/design-core/commit/eeb8cdf0bb9a2688e3c4ca74e16f18102fb2336a) Thanks [@stevejuma](https://github.com/stevejuma)! - Expose the AI chat typography scale token without changing geometry and accept the host native Scroll Area strategy for safe view teardown.

- [#10](https://github.com/lapismd/design-core/pull/10) [`eeb8cdf`](https://github.com/lapismd/design-core/commit/eeb8cdf0bb9a2688e3c4ca74e16f18102fb2336a) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep the App Shell mobile stage semantically neutral so consumer landmarks contain all accessible application content.

## 0.2.0

### Minor Changes

- [#7](https://github.com/lapismd/design-core/pull/7) [`737c657`](https://github.com/lapismd/design-core/commit/737c65727a6beaeb6955a652aba67c42b882b222) Thanks [@stevejuma](https://github.com/stevejuma)! - Add composable same-side App Shell panels, responsive main-surface replacement, transparent rails, external controller toggles, and structural surface layers.

### Patch Changes

- [#7](https://github.com/lapismd/design-core/pull/7) [`80937e0`](https://github.com/lapismd/design-core/commit/80937e0f01e8dda50cbbed45da4948736ec3035b) Thanks [@stevejuma](https://github.com/stevejuma)! - Relicense the published Design Core package to Apache 2.0.

- [#7](https://github.com/lapismd/design-core/pull/7) [`80937e0`](https://github.com/lapismd/design-core/commit/80937e0f01e8dda50cbbed45da4948736ec3035b) Thanks [@stevejuma](https://github.com/stevejuma)! - Tighten shared Tooltip padding and type so compact overlays no longer inherit oversized content chrome.

- [#7](https://github.com/lapismd/design-core/pull/7) [`80937e0`](https://github.com/lapismd/design-core/commit/80937e0f01e8dda50cbbed45da4948736ec3035b) Thanks [@stevejuma](https://github.com/stevejuma)! - Expose controlled multi-file review state, host-owned line annotations, leading file headers, and gutter line actions. Diff helpers stay compatible with strict TypeScript consumers.

- [#7](https://github.com/lapismd/design-core/pull/7) [`80937e0`](https://github.com/lapismd/design-core/commit/80937e0f01e8dda50cbbed45da4948736ec3035b) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep mobile App Shell panels visible while focus moves between the trigger and the opened surface.

- [#7](https://github.com/lapismd/design-core/pull/7) [`80937e0`](https://github.com/lapismd/design-core/commit/80937e0f01e8dda50cbbed45da4948736ec3035b) Thanks [@stevejuma](https://github.com/stevejuma)! - Add opt-in `MessageList` virtualization while keeping the default unvirtualized chat layout. History scrolling now preserves user intent across measurements, state saves, and parent updates.

- [#7](https://github.com/lapismd/design-core/pull/7) [`80937e0`](https://github.com/lapismd/design-core/commit/80937e0f01e8dda50cbbed45da4948736ec3035b) Thanks [@stevejuma](https://github.com/stevejuma)! - Add shared dialog frames, inset large frames, and retryable confirmations. Portal updates keep dialog controls mounted, and dialog headings stay out of document landmarks.

- [#7](https://github.com/lapismd/design-core/pull/7) [`80937e0`](https://github.com/lapismd/design-core/commit/80937e0f01e8dda50cbbed45da4948736ec3035b) Thanks [@stevejuma](https://github.com/stevejuma)! - Export shared `ToolCallDetail` presentation so hosts can render tool payloads, summaries, and expandable detail without forking chat markup.

## 0.1.2

### Patch Changes

- [#2](https://github.com/lapismd/design-core/pull/2) [`af3a0b3`](https://github.com/lapismd/design-core/commit/af3a0b3aaabd24be368acea795b150af8f4e5b89) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep workspace menu close handling lifecycle-safe when an action callback destroys its owning view.

- [#4](https://github.com/lapismd/design-core/pull/4) [`d153167`](https://github.com/lapismd/design-core/commit/d15316795ce7601a483796bce23f78bfc37188ae) Thanks [@stevejuma](https://github.com/stevejuma)! - Allow App Shell body content and body sidebar regions to configure scroll, hover, or always-on scrollbar visibility independently.

- [#4](https://github.com/lapismd/design-core/pull/4) [`31c7a2c`](https://github.com/lapismd/design-core/commit/31c7a2cb438213d75a5ef3193e957cd7c35dc34f) Thanks [@stevejuma](https://github.com/stevejuma)! - Inset vertical and horizontal Scroll Area thumbs by one pixel from their outer edge.

- [#4](https://github.com/lapismd/design-core/pull/4) [`24a6e98`](https://github.com/lapismd/design-core/commit/24a6e989354b9d00d2d93786e4255da088812ee9) Thanks [@stevejuma](https://github.com/stevejuma)! - Expose the canonical two-expanded-sidebars App Shell fixture, including bounded content extension points and an optional right-sidebar toggle, for downstream Storybook catalogs. Keep the focused Search Filter Bar source export compatible with strict consumers.

- [#4](https://github.com/lapismd/design-core/pull/4) [`413139d`](https://github.com/lapismd/design-core/commit/413139d1269d5f939d20c1f00de45f151372eae0) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep composed Shadcn, AI, and Filter source exports compatible with strict consumers that enable exact optional properties and unchecked indexed access.

- [#4](https://github.com/lapismd/design-core/pull/4) [`61fa863`](https://github.com/lapismd/design-core/commit/61fa86315a840717c39f0a0701d8cb208a187cb2) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep the public App Shell source compatible with consumers that enable exact optional-property semantics.

## 0.1.1

### Patch Changes

- [`d1dc4a8`](https://github.com/lapismd/design-core/commit/d1dc4a8fb13eec9b59075712f964a89cee18a1a8) Thanks [@stevejuma](https://github.com/stevejuma)! - Allow custom settings pages to contribute dynamic search entries and reveal the selected row before Design Core scrolls to and highlights it.

## 0.1.0

### Initial public release

- Publish the Svelte 5 Design Core package boundary for shadcn, forms, filter,
  AI, diff, shell, workspace, styles, themes, and catalog layout imports.
- Include canonical styling guidance and public source exports while omitting
  Storybook stories, tests, examples, local caches, and generated catalog output
  from the npm artifact.
- Keep Visual Delta comparison available as an explicit review command while
  removing it from release-blocking aggregate checks for the initial npm
  bootstrap.
