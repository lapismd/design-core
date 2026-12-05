<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, fn, userEvent, waitFor, within } from "storybook/test";
  import AppShellRoot from "../app-shell/AppShellRoot.svelte";
  import { AppShellController } from "../core/app-shell-controller.svelte.js";
  import { APP_SHELL_SETTING_IDS } from "../core/built-in-settings.svelte.js";
  import { AppShellPlugin } from "../core/plugin-manager.svelte.js";
  import AppSettingsContent from "./AppSettingsContent.svelte";
  import { SETTINGS_SEARCH_HIT_MS } from "./search-hit.js";
  import AppSettingsNavigation from "./AppSettingsNavigation.svelte";
  import AppSettingsRoot from "./AppSettingsRoot.svelte";
  import AppSettingsSearch from "./AppSettingsSearch.svelte";
  import WorkspaceSettingsStoryCustomField from "./WorkspaceSettingsStoryCustomField.svelte";
  import WorkspaceSettingsStoryCustomPage from "./WorkspaceSettingsStoryCustomPage.svelte";
  import WorkspaceSettingsSurface from "./WorkspaceSettingsSurface.svelte";
  import * as exampleSources from "./WorkspaceSettings.example-sources.js";
  import { WorkspaceSettingsController } from "./settings-controller.svelte.js";
  import type {
    WorkspaceSettingsDefinition,
    WorkspaceSettingsSection,
  } from "./types.js";
  import "./WorkspaceSettings.stories.css";

  class RequiredWorkspacePlugin extends AppShellPlugin {}
  class OptionalWorkspacePlugin extends AppShellPlugin {}

  function createSettingsApp() {
    return new AppShellController({
      application: {
        name: "Workspace UI",
        version: "1.0.0",
      },
      configuration: {
        values: {
          [APP_SHELL_SETTING_IDS.mobileMode]: "never",
          [APP_SHELL_SETTING_IDS.editorAssociations]: {
            "*.md": "markdown",
          },
        },
      },
      editorViews: [
        {
          id: "markdown",
          label: "Markdown editor",
          description: "Rich Markdown document view",
          filenamePatterns: ["*.md"],
          priority: "default",
        },
        {
          id: "text",
          label: "Text editor",
          description: "Plain text resource view",
          filenamePatterns: ["*.txt"],
          priority: "option",
        },
      ],
      plugins: [
        {
          id: "workspace-core",
          name: "Workspace",
          description: "Core workspace layout and navigation.",
          icon: "panels-top-left",
          plugin: RequiredWorkspacePlugin,
          required: true,
        },
        {
          id: "backlinks",
          name: "Backlinks",
          description: "Contributes linked-resource navigation.",
          icon: "link",
          plugin: OptionalWorkspacePlugin,
          enabled: true,
        },
      ],
    });
  }

  const DEMO_MODEL_SOURCE = "demo.models";

  const allControlSections: WorkspaceSettingsSection[] = [
    {
      id: "all-controls",
      title: "All supported controls",
      description:
        "Every default settings renderer kind in one selected section.",
      icon: "sliders-horizontal",
      fields: [
        {
          id: "demo.primitives",
          type: "group",
          title: "Primitives",
          description: "Boolean and string presentations.",
          fields: [
            {
              id: "demo.enabled",
              type: "boolean",
              title: "Enabled",
              description: "A persisted boolean toggle.",
              default: true,
            },
            {
              id: "demo.locked",
              type: "boolean",
              title: "Read-only flag",
              description: "Disabled fields stay visible.",
              default: true,
              disabled: true,
            },
            {
              id: "demo.name",
              type: "string",
              title: "Workspace name",
              description: "A single-line text value.",
              default: "Research workspace",
              placeholder: "Name this workspace",
            },
            {
              id: "demo.alias",
              type: "string",
              title: "Legacy alias",
              default: "research",
              deprecated: "Use Workspace name instead.",
            },
            {
              id: "demo.summary",
              type: "string",
              presentation: "textarea",
              title: "Summary",
              description: "A longer multi-line text value.",
              default: "A reusable application shell.",
            },
            {
              id: "demo.email",
              type: "string",
              presentation: "email",
              title: "Notification email",
              default: "team@example.com",
            },
            {
              id: "demo.url",
              type: "string",
              presentation: "url",
              title: "Project URL",
              default: "https://example.com",
            },
            {
              id: "demo.token",
              type: "string",
              presentation: "password",
              title: "Auth token",
              default: "shared-secret",
              placeholder: "Shared token",
            },
            {
              id: "demo.ip",
              type: "string",
              presentation: "ip",
              title: "Sync address",
              default: "127.0.0.1",
            },
            {
              id: "demo.date",
              type: "string",
              presentation: "date",
              title: "Archive date",
              default: "2026-07-26",
            },
            {
              id: "demo.time",
              type: "string",
              presentation: "time",
              title: "Daily reminder",
              default: "09:30",
            },
            {
              id: "demo.icon",
              type: "string",
              presentation: "icon",
              title: "Workspace icon",
              default: "notebook-tabs",
            },
            {
              id: "demo.color",
              type: "string",
              presentation: "color",
              title: "Accent colour",
              default: "#7c3aed",
            },
          ],
        },
        {
          id: "demo.choices",
          type: "group",
          title: "Choices",
          description: "Static and source-backed selects.",
          fields: [
            {
              id: "demo.density",
              type: "enum",
              title: "Density",
              default: "comfortable",
              options: [
                { value: "compact", label: "Compact" },
                { value: "comfortable", label: "Comfortable" },
                { value: "spacious", label: "Spacious" },
              ],
            },
            {
              id: "demo.sources",
              type: "multi-enum",
              title: "Enabled surfaces",
              default: ["left", "status"],
              options: [
                {
                  value: "left",
                  label: "Left sidebar",
                  description: "Primary navigation rail",
                },
                {
                  value: "right",
                  label: "Right sidebar",
                  description: "Secondary inspector rail",
                },
                {
                  value: "status",
                  label: "Status bar",
                  description: "Footer status items",
                },
              ],
            },
            {
              id: "demo.model",
              type: "string",
              presentation: "combobox",
              title: "Default model",
              description: "A string combobox loaded from an option source.",
              default: "gpt-4.1",
              optionsSource: DEMO_MODEL_SOURCE,
              placeholder: "Select a model",
            },
          ],
        },
        {
          id: "demo.numbers",
          type: "group",
          title: "Numbers",
          description: "Ranged sliders and unbounded numeric inputs.",
          fields: [
            {
              id: "demo.retries",
              type: "integer",
              title: "Retry limit",
              default: 3,
              minimum: 0,
              maximum: 10,
            },
            {
              id: "demo.zoom",
              type: "number",
              title: "Zoom level",
              default: 16,
              minimum: 10,
              maximum: 30,
              step: 1,
            },
            {
              id: "demo.port",
              type: "integer",
              title: "Listen port",
              description: "An integer without bounds uses a number input.",
              default: 7010,
            },
            {
              id: "demo.opacity",
              type: "number",
              title: "Overlay opacity",
              description: "A number without bounds uses a number input.",
              default: 0.5,
              step: 0.1,
            },
          ],
        },
        {
          id: "demo.lists",
          type: "group",
          title: "Lists",
          description: "String, integer, and boolean list items.",
          fields: [
            {
              id: "demo.tags",
              type: "list",
              title: "Tags",
              default: ["framework", "workspace"],
              itemType: "string",
              maximumItems: 5,
            },
            {
              id: "demo.ports",
              type: "list",
              title: "Allowed ports",
              default: [7010, 5173],
              itemType: "integer",
            },
            {
              id: "demo.flags",
              type: "list",
              title: "Feature flags",
              default: [true, false],
              itemType: "boolean",
              itemLabels: ["Live preview", "Diagnostics"],
            },
          ],
        },
        {
          id: "demo.structured",
          type: "group",
          title: "Structured values",
          description: "Object tables and key-value associations.",
          fields: [
            {
              id: "demo.columns",
              type: "object-array",
              title: "Table columns",
              default: [{ key: "column-title", id: "title", width: 240 }],
              rowKey: "key",
              reorderable: true,
              properties: [
                {
                  id: "key",
                  title: "Key",
                  type: "string",
                  presentation: "hidden",
                },
                {
                  id: "id",
                  title: "ID",
                  type: "string",
                  required: true,
                },
                { id: "width", title: "Width", type: "integer", default: 160 },
              ],
            },
            {
              id: "demo.cards",
              type: "object-grid",
              title: "Dashboard cards",
              default: [{ title: "Activity", visible: true }],
              properties: [
                { id: "title", title: "Title", type: "string", required: true },
                {
                  id: "visible",
                  title: "Visible",
                  type: "boolean",
                  default: true,
                },
              ],
            },
            {
              id: "demo.profiles",
              type: "object-map",
              title: "Named profiles",
              default: { default: { label: "Default", enabled: true } },
              properties: [
                { id: "label", title: "Label", type: "string", required: true },
                {
                  id: "enabled",
                  title: "Enabled",
                  type: "boolean",
                  default: true,
                },
              ],
            },
            {
              id: "demo.associations",
              type: "key-value",
              title: "Editor associations",
              default: { "*.md": "markdown" },
              keyLabel: "Pattern",
              valueLabel: "View",
              addLabel: "Add association",
              valueOptions: [
                { value: "markdown", label: "Markdown editor" },
                { value: "text", label: "Text editor" },
              ],
            },
          ],
        },
        {
          id: "demo.features",
          type: "group",
          presentation: "toggle-table",
          title: "Toggle table",
          description: "Compact independently persisted boolean flags.",
          fields: [
            {
              id: "demo.features.formatting",
              type: "boolean",
              title: "Formatting",
              description: "Show formatting actions in the editor.",
              default: true,
            },
            {
              id: "demo.features.slash-commands",
              type: "boolean",
              title: "Slash commands",
              description: "Show the slash command menu while authoring.",
              default: true,
            },
            {
              id: "demo.features.block-controls",
              type: "boolean",
              title: "Block controls",
              description: "Show handles for moving document blocks.",
              default: false,
            },
          ],
        },
        {
          id: "demo.extension",
          type: "group",
          title: "Extension points",
          description: "Actions, custom renderers, and unknown schemas.",
          fields: [
            {
              id: "demo.reset",
              type: "action",
              title: "Reset demo",
              description: "Actions execute without storing a setting value.",
              label: "Reset now",
              icon: "rotate-ccw",
              run: () => undefined,
            },
            {
              id: "demo.custom",
              type: "custom",
              title: "Custom renderer",
              description:
                "Applications can register a controlled typed field adapter.",
              default: "Application value",
              adapter: "demo.controlled-field",
            },
            {
              id: "demo.compat-custom",
              type: "custom",
              title: "Compatibility custom renderer",
              description:
                "Component-backed fields use the same controlled setter.",
              default: "Compatibility value",
              component: WorkspaceSettingsStoryCustomField,
            },
            {
              id: "demo.revision",
              type: "output",
              title: "Revision",
              description: "Read-only source values can be copied in full.",
              presentation: "copyable",
              copyLabel: "revision ID",
            },
            {
              id: "demo.endpoint",
              type: "output",
              presentation: "copyable",
              layout: "full-width",
              showFullValue: true,
              title: "Server address",
            },
            {
              id: "demo.unsupported",
              type: "unsupported",
              title: "Future schema value",
              description:
                "Unknown schemas remain visible instead of silently disappearing.",
              schemaType: "binary-resource",
            },
          ],
        },
      ],
    },
  ];

  function attachDemoOptionSources(controller: WorkspaceSettingsController) {
    controller.setOptionSourceLoader((sourceId) => {
      if (sourceId === DEMO_MODEL_SOURCE) {
        return [
          { value: "gpt-4.1", label: "GPT-4.1" },
          { value: "claude-sonnet", label: "Claude Sonnet" },
        ];
      }
      return [];
    });
  }

  function createControlledAllControls(): WorkspaceSettingsController {
    const defaults = new WorkspaceSettingsController({
      sections: allControlSections,
    }).getSnapshot().values;
    const values: Record<string, unknown> = {
      ...defaults,
      "demo.revision": "revision-abcdefghijklmnopqrstuvwxyz",
      "demo.endpoint":
        "https://notes-for-the-whole-team.example.com/api/content/v1",
    };
    const listeners = new Set<(fieldId?: string) => void>();
    const definition: WorkspaceSettingsDefinition = {
      section: allControlSections[0]!,
      source: {
        get: (fieldId) => values[fieldId],
        set: async (fieldId, value) => {
          values[fieldId] = value;
          for (const listener of listeners) listener(fieldId);
          return value;
        },
        subscribe: (listener) => {
          listeners.add(listener);
          return () => listeners.delete(listener);
        },
      },
      adapters: [
        {
          id: "demo.controlled-field",
          component: WorkspaceSettingsStoryCustomField,
        },
      ],
    };
    const controller = new WorkspaceSettingsController();
    controller.registerDefinition(definition);
    return controller;
  }

  const builtInApp = createSettingsApp();
  const interactionApp = createSettingsApp();
  const searchInteractionApp = createSettingsApp();
  const revealCustomSearchEntry = fn();
  const customPageSearchApp = createSettingsApp();
  customPageSearchApp.settings.registerSection({
    id: "community-plugins",
    title: "Community plugins",
    description: "Manage plugins installed from the community registry.",
    page: WorkspaceSettingsStoryCustomPage,
    searchEntries: () => [
      {
        id: "community.spellcheck",
        title: "Spellcheck",
        description: "Check prose while editing.",
        keywords: ["dictionary", "language"],
        path: ["Installed", "Spellcheck"],
      },
    ],
    revealSearchEntry: revealCustomSearchEntry,
  });
  const compoundApp = createSettingsApp();
  compoundApp.managedPlugins.registerSource({
    id: "first-party",
    getEntries: () => [
      {
        id: "roles",
        name: "CV Roles",
        description: "Role tracking and CV workflows maintained by Lapis.",
        icon: "briefcase-business",
        required: false,
        enabled: true,
        status: "enabled",
        distribution: "first-party-external",
      },
    ],
    enable: async () => true,
    disable: async () => true,
  });
  compoundApp.settings.registerSection({
    id: "backlinks",
    title: "Backlinks",
    description: "Linked-resource navigation.",
    icon: "link",
    order: 210,
    navigationGroupId: "core-plugins",
    sourcePluginId: "backlinks",
    fields: [
      {
        id: "backlinks.showInEditor",
        title: "Show in editor",
        type: "boolean",
        default: true,
      },
    ],
  });
  const allControls = createControlledAllControls();
  attachDemoOptionSources(allControls);
  const collectionControls = createControlledAllControls();
  attachDemoOptionSources(collectionControls);
  function createManagedRowsController(): WorkspaceSettingsController {
    let actionEnabled = false;
    const listeners = new Set<(fieldId?: string) => void>();
    const rows = [
      {
        key: "primary",
        label: "Primary device",
        status: "Active",
      },
    ];
    const definition: WorkspaceSettingsDefinition = {
      section: {
        id: "managed-rows",
        title: "Managed rows",
        fields: [
          {
            id: "demo.managed-action-enabled",
            type: "boolean",
            title: "Allow managed action",
            default: false,
          },
          {
            id: "demo.managed-rows",
            type: "object-array",
            title: "Managed devices",
            default: [],
            rowKey: "key",
            allowAdd: false,
            allowRemove: false,
            addLabel: "Add managed device",
            properties: [
              {
                id: "key",
                title: "Key",
                type: "string",
                presentation: "hidden",
              },
              {
                id: "label",
                title: "Device",
                type: "string",
                readOnly: true,
              },
              {
                id: "status",
                title: "Status",
                type: "string",
                presentation: "status",
                readOnly: true,
              },
            ],
            rowActions: [
              {
                id: "inspect",
                label: "Inspect managed device",
                disabled: () => !actionEnabled,
                run: () => ({
                  tone: "success",
                  message: "Managed device inspected.",
                }),
              },
            ],
          },
        ],
      },
      source: {
        get: (fieldId) =>
          fieldId === "demo.managed-action-enabled" ? actionEnabled : rows,
        set: async (fieldId, value) => {
          if (fieldId === "demo.managed-action-enabled") {
            actionEnabled = value === true;
          }
          for (const listener of listeners) listener(fieldId);
          return fieldId === "demo.managed-action-enabled"
            ? actionEnabled
            : rows;
        },
        subscribe: (listener) => {
          listeners.add(listener);
          return () => listeners.delete(listener);
        },
      },
    };
    const controller = new WorkspaceSettingsController();
    controller.registerDefinition(definition);
    return controller;
  }
  const managedRowsController = createManagedRowsController();
  const toggleTableControls = new WorkspaceSettingsController({
    sections: [
      {
        id: "feature-controls",
        title: "Feature settings",
        description: "Compact groups of independently persisted flags.",
        icon: "list-checks",
        fields: [
          {
            id: "demo.features",
            type: "group",
            presentation: "toggle-table",
            title: "Features",
            description: "Choose which authoring capabilities are available.",
            fields: [
              {
                id: "demo.features.formatting",
                type: "boolean",
                title: "Formatting",
                description: "Show formatting actions in the editor.",
                default: true,
              },
              {
                id: "demo.features.slash-commands",
                type: "boolean",
                title: "Slash commands",
                description: "Show the slash command menu while authoring.",
                default: true,
              },
              {
                id: "demo.features.block-controls",
                type: "boolean",
                title: "Block controls",
                description: "Show handles for moving document blocks.",
                default: false,
              },
            ],
          },
        ],
      },
    ],
  });
  const narrowApp = createSettingsApp();

  const { Story } = defineMeta({
    title: "Workspace/Components/Settings",
    tags: ["visual-pending"],
    component: WorkspaceSettingsSurface,
    parameters: {
      layout: "fullscreen",
      docs: {
        description: {
          component:
            "Native-token settings presentation for controller-owned schemas, application commands, and static plugins. The AppSettings compound parts can be assembled independently.",
        },
        source: {
          code: exampleSources.Basic,
          language: "ts",
          type: "code",
        },
      },
    },
  });
</script>

<Story
  name="Controller-owned workspace settings"
  tags={["visual-pending"]}
  play={async ({ canvas }) => {
    const search = canvas.getByRole("searchbox", {
      name: "Search settings",
    });
    await userEvent.type(search, "colour");
    await expect(search).toHaveValue("colour");
    await expect(
      canvas.getByRole("heading", { name: "Settings Search Results" }),
    ).toBeVisible();
    const heading = canvas.getByRole("heading", {
      name: "Settings Search Results",
    });
    expect(getComputedStyle(heading).fontSize).toBe("16px");
    expect(getComputedStyle(heading).fontWeight).toBe("700");
  }}
  parameters={{
    visualDelta: {
      images: [
        "/visual-baselines/workspace/settings/controller-owned-workspace-settings-chromium.png",
      ],
      opacity: 0.5,
      colorInversion: false,
      align: "canvas",
      placement: "right",
    },
  }}
>
  {#snippet template()}
    <div class="ui-workspace-settings-story-canvas">
      <div class="ui-workspace-settings-story-frame">
        <AppShellRoot controller={builtInApp} theme="inherit">
          <WorkspaceSettingsSurface
            controller={builtInApp.settings}
            app={builtInApp}
          />
        </AppShellRoot>
      </div>
    </div>
  {/snippet}
</Story>

<Story
  name="Narrow settings navigation sheet"
  tags={["visual-pending"]}
  play={async ({ canvas }) => {
    const openNavigation = canvas.getByRole("button", {
      name: /^Open settings navigation: /,
    });
    await expect(openNavigation).toHaveTextContent(/Workspace|Appearance/);
    await userEvent.click(openNavigation);
    const sheet = within(document.body).getByRole("dialog", {
      name: "Settings navigation",
    });
    await waitFor(() => expect(sheet).toBeVisible());
    await expect(
      within(sheet).getByRole("searchbox", { name: "Search settings" }),
    ).toBeVisible();
    await userEvent.click(
      within(sheet).getByRole("button", { name: "Appearance" }),
    );
    await waitFor(() => expect(sheet).not.toBeVisible());
    await expect(openNavigation).toHaveTextContent("Appearance");
  }}
  parameters={{
    docs: {
      description: {
        story:
          "A container-constrained Settings surface replaces its rail with an inline trigger and reuses the complete search and navigation inside a left Sheet.",
      },
      source: {
        code: exampleSources.Basic,
        language: "tsx",
        type: "code",
      },
    },
  }}
>
  {#snippet template()}
    <div class="ui-workspace-settings-story-canvas">
      <div
        class="ui-workspace-settings-story-frame ui-workspace-settings-story-frame--narrow"
      >
        <AppShellRoot controller={narrowApp} theme="inherit">
          <WorkspaceSettingsSurface
            controller={narrowApp.settings}
            app={narrowApp}
          />
        </AppShellRoot>
      </div>
    </div>
  {/snippet}
</Story>

<Story
  name="Toggle table feature group"
  tags={["visual-pending"]}
  play={async ({ canvas, canvasElement }) => {
    await expect(
      canvas.getByRole("heading", { name: "Features" }),
    ).toBeVisible();
    await expect(
      canvas.getByText("Show the slash command menu while authoring."),
    ).toBeVisible();

    const formatting = canvas.getByRole("switch", { name: "Formatting" });
    await expect(formatting).toBeChecked();
    const formattingThumb = formatting.querySelector<HTMLElement>(
      '[data-ui-part="switch-thumb"]',
    );
    await expect(formattingThumb).not.toBeNull();
    const trackBounds = formatting.getBoundingClientRect();
    const thumbBounds = formattingThumb!.getBoundingClientRect();
    await expect(thumbBounds.left).toBeGreaterThanOrEqual(
      trackBounds.left - 0.5,
    );
    await expect(thumbBounds.right).toBeLessThanOrEqual(
      trackBounds.right + 0.5,
    );
    await userEvent.click(formatting);
    await expect(formatting).not.toBeChecked();
    await expect(toggleTableControls.get("demo.features.formatting")).toBe(
      false,
    );
    await expect(toggleTableControls.get("demo.features")).toBeUndefined();

    const search = canvas.getByRole("searchbox", {
      name: "Search settings",
    });
    await userEvent.type(search, "slash command menu");
    await userEvent.click(
      canvas.getByRole("button", { name: "Open Slash commands" }),
    );
    await waitFor(() =>
      expect(
        canvasElement.querySelector(
          '[data-setting-id="demo.features.slash-commands"]',
        ),
      ).toHaveClass("ui-workspace-settings__search-hit"),
    );
  }}
  parameters={{
    docs: {
      source: {
        code: exampleSources.ToggleTable,
        language: "tsx",
        type: "code",
      },
    },
    visualDelta: {
      images: [
        "/visual-baselines/workspace/settings/toggle-table-feature-group-chromium.png",
      ],
      opacity: 0.5,
      colorInversion: false,
      align: "canvas",
      placement: "right",
    },
  }}
>
  {#snippet template()}
    <div class="ui-workspace-settings-story-canvas">
      <div class="ui-workspace-settings-story-frame">
        <AppSettingsRoot controller={toggleTableControls}>
          <aside
            class="ui-workspace-settings__sidebar"
            data-ui-part="settings-sidebar"
            aria-label="Settings navigation"
          >
            <AppSettingsSearch />
            <AppSettingsNavigation />
          </aside>
          <AppSettingsContent />
        </AppSettingsRoot>
      </div>
    </div>
  {/snippet}
</Story>

<Story
  name="Updates appearance and mobile configuration"
  tags={["visual-pending"]}
  play={async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Appearance" }));
    const scheme = canvas.getByRole("combobox", {
      name: "Base colour scheme",
    });
    await userEvent.click(scheme);
    await userEvent.click(
      within(document.body).getByRole("option", { name: "Dark" }),
    );
    await waitFor(() => {
      expect(
        within(document.body).queryByRole("option", { name: "Dark" }),
      ).not.toBeInTheDocument();
    });
    await expect(scheme).toHaveTextContent("Dark");
    await expect(
      interactionApp.configuration.get(APP_SHELL_SETTING_IDS.appearanceTheme),
    ).toBe("dark");
    const workspaceNavigation = canvas.getByRole("button", {
      name: "Workspace",
    });
    await waitFor(() => {
      expect(getComputedStyle(workspaceNavigation).pointerEvents).not.toBe(
        "none",
      );
    });
    await userEvent.click(workspaceNavigation);
    const mobileLayout = canvas.getByRole("combobox", {
      name: "Mobile layout",
    });
    await userEvent.click(mobileLayout);
    await userEvent.click(
      within(document.body).getByRole("option", { name: "Always" }),
    );
    await expect(mobileLayout).toHaveTextContent("Always");
    await expect(interactionApp.mobile.requestedDisplayMode).toBe("mobile");
  }}
  parameters={{
    visualDelta: {
      images: [
        "/visual-baselines/workspace/settings/updates-appearance-and-mobile-configuration-chromium.png",
      ],
      opacity: 0.5,
      colorInversion: false,
      align: "canvas",
      placement: "right",
    },
  }}
>
  {#snippet template()}
    <div class="ui-workspace-settings-story-canvas">
      <div class="ui-workspace-settings-story-frame">
        <AppShellRoot controller={interactionApp} theme="inherit">
          <WorkspaceSettingsSurface
            controller={interactionApp.settings}
            app={interactionApp}
          />
        </AppShellRoot>
      </div>
    </div>
  {/snippet}
</Story>

<Story
  name="Search navigation and transient highlight interaction"
  tags={["skip-visual"]}
  play={async ({ canvas, canvasElement }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Appearance" }));
    const viewport = canvasElement.querySelector<HTMLElement>(
      ".ui-workspace-settings__content-viewport",
    );
    await expect(viewport).not.toBeNull();
    if (!viewport) return;
    viewport.scrollTop = viewport.scrollHeight;
    await expect(viewport.scrollTop).toBeGreaterThan(0);

    const search = canvas.getByRole("searchbox", {
      name: "Search settings",
    });
    await userEvent.type(search, "accent colour");
    await waitFor(() => expect(viewport.scrollTop).toBe(0));

    await userEvent.click(
      canvas.getByRole("button", { name: "Open Accent colour" }),
    );
    let target: HTMLElement | null = null;
    await waitFor(() => {
      target = canvasElement.querySelector<HTMLElement>(
        '[data-setting-id="appearence.accentColor"]',
      );
      expect(target).toHaveClass("ui-workspace-settings__search-hit");
      if (!target?.parentElement) throw new Error("Expected a settings group");
      const row = target.getBoundingClientRect();
      const group = target.parentElement.getBoundingClientRect();
      const highlight = getComputedStyle(target, "::before");
      expect(row.left + parseFloat(highlight.left)).toBeCloseTo(group.left);
      expect(row.right - parseFloat(highlight.right)).toBeCloseTo(group.right);
      expect(highlight.top).toBe("0px");
      expect(highlight.bottom).toBe("0px");
    });
    await waitFor(
      () => expect(target).not.toHaveClass("ui-workspace-settings__search-hit"),
      { timeout: SETTINGS_SEARCH_HIT_MS + 1_500 },
    );
  }}
>
  {#snippet template()}
    <div class="ui-workspace-settings-story-canvas">
      <div class="ui-workspace-settings-story-frame">
        <AppShellRoot controller={searchInteractionApp} theme="inherit">
          <WorkspaceSettingsSurface
            controller={searchInteractionApp.settings}
            app={searchInteractionApp}
          />
        </AppShellRoot>
      </div>
    </div>
  {/snippet}
</Story>

<Story
  name="Custom page search navigation"
  tags={["skip-visual"]}
  play={async ({ canvas, canvasElement }) => {
    const search = canvas.getByRole("searchbox", {
      name: "Search settings",
    });
    await userEvent.type(search, "dictionary");
    await userEvent.click(
      canvas.getByRole("button", { name: "Open Spellcheck" }),
    );
    await waitFor(() =>
      expect(revealCustomSearchEntry).toHaveBeenCalledWith(
        "community.spellcheck",
      ),
    );
    await waitFor(() => {
      const target = canvasElement.querySelector(
        '[data-setting-id="community.spellcheck"]',
      );
      expect(target).toHaveClass("ui-workspace-settings__search-hit");
      if (!target) throw new Error("Expected a custom settings target");
      const highlight = getComputedStyle(target, "::before");
      expect(highlight.top).toBe("-8px");
      expect(highlight.bottom).toBe("-8px");
      expect(highlight.left).toBe("-16px");
      expect(highlight.right).toBe("-16px");
    });
  }}
>
  {#snippet template()}
    <div class="ui-workspace-settings-story-canvas">
      <div class="ui-workspace-settings-story-frame">
        <AppShellRoot controller={customPageSearchApp} theme="inherit">
          <WorkspaceSettingsSurface
            controller={customPageSearchApp.settings}
            app={customPageSearchApp}
          />
        </AppShellRoot>
      </div>
    </div>
  {/snippet}
</Story>

<Story
  name="All supported controls"
  tags={["visual-pending"]}
  play={async ({ canvas }) => {
    for (const heading of [
      "Primitives",
      "Choices",
      "Numbers",
      "Lists",
      "Structured values",
      "Toggle table",
      "Extension points",
    ]) {
      const title = canvas.getByRole("heading", { name: heading });
      await expect(title).toBeVisible();
      expect(getComputedStyle(title).fontSize).toBe("16px");
      expect(getComputedStyle(title).fontWeight).toBe("700");
      expect(getComputedStyle(title).fontFamily).toContain("DM Sans Variable");
    }

    const title = canvas.getByRole("heading", { name: "Primitives" });
    const frame = title.closest<HTMLElement>(
      ".ui-workspace-settings-story-frame",
    )!;
    try {
      frame.style.setProperty("--ui-workspace-settings-heading-size", "18px");
      frame.style.setProperty("--ui-workspace-settings-heading-weight", "500");
      expect(getComputedStyle(title).fontSize).toBe("18px");
      expect(getComputedStyle(title).fontWeight).toBe("500");
    } finally {
      frame.style.removeProperty("--ui-workspace-settings-heading-size");
      frame.style.removeProperty("--ui-workspace-settings-heading-weight");
    }

    const workspaceName = canvas.getByLabelText("Workspace name");
    await userEvent.clear(workspaceName);
    await userEvent.type(workspaceName, "Composable shell");
    await expect(workspaceName).toHaveValue("Composable shell");
    await expect(workspaceName).toHaveFocus();
    expect(getComputedStyle(workspaceName).borderTopColor).toBe(
      "rgba(0, 0, 0, 0)",
    );
    expect(getComputedStyle(workspaceName).boxShadow).not.toBe("none");
    const authToken = canvas.getByLabelText("Auth token");
    await expect(authToken).toHaveAttribute("type", "password");
    await expect(authToken).toHaveValue("shared-secret");
    await expect(
      authToken.closest("[data-ui-component='password-input']"),
    ).not.toBeNull();
    expect(getComputedStyle(authToken).borderTopColor).not.toBe(
      "rgba(0, 0, 0, 0)",
    );
    await userEvent.type(authToken, "{End}");
    await expect(authToken).toHaveFocus();
    expect(getComputedStyle(authToken).borderTopColor).toBe("rgba(0, 0, 0, 0)");
    expect(getComputedStyle(authToken).boxShadow).not.toBe("none");
    const summary = canvas.getByLabelText("Summary");
    await expect(summary).toHaveStyle({ resize: "none" });
    const summaryHeight = summary.getBoundingClientRect().height;
    await userEvent.type(summary, "{Enter}Second line.{Enter}Third line.");
    expect(summary.getBoundingClientRect().height).toBeGreaterThan(
      summaryHeight,
    );
    await expect(allControls.get("demo.name")).toBe("Composable shell");
    await expect(canvas.getByText("Use Workspace name instead.")).toBeVisible();
    await expect(
      canvas.getByRole("switch", { name: "Read-only flag" }),
    ).toBeDisabled();
    const workspaceIcon = canvas.getByRole("combobox", {
      name: "Workspace icon",
    });
    await expect(workspaceIcon).toBeVisible();
    await expect(
      workspaceIcon.closest("[data-ui-component='workspace-icon-picker']"),
    ).not.toBeNull();
    await userEvent.click(workspaceIcon);
    const iconPopover = await waitFor(() => {
      const content = document.body.querySelector<HTMLElement>(
        '[data-ui-component="workspace-icon-picker"][data-ui-part="content"]',
      );
      expect(content).not.toBeNull();
      expect(
        content!.querySelector(
          '[data-ui-component="command-view"][data-ui-part="root"]',
        ),
      ).not.toBeNull();
      return content!;
    });
    const iconSearch = await waitFor(() =>
      within(iconPopover).getByPlaceholderText("Search icon..."),
    );
    await userEvent.type(iconSearch, "panel-left");
    await userEvent.click(
      within(document.body).getByRole("option", { name: /^panel-left$/i }),
    );
    await expect(allControls.get("demo.icon")).toBe("panel-left");
    const enabledSurfaces = canvas.getByRole("combobox", {
      name: "Enabled surfaces",
    });
    await expect(enabledSurfaces).toBeVisible();
    await expect(enabledSurfaces).toHaveTextContent("left, status");
    await expect(
      enabledSurfaces.closest(
        "[data-ui-component='workspace-setting-multiselect']",
      ),
    ).not.toBeNull();
    await userEvent.click(enabledSurfaces);
    const surfacesPopover = await waitFor(() => {
      const content = document.body.querySelector<HTMLElement>(
        '[data-ui-component="workspace-setting-multiselect"][data-ui-part="content"]',
      );
      expect(content).not.toBeNull();
      expect(
        content!.querySelector(
          '[data-ui-component="command-view"][data-ui-part="root"]',
        ),
      ).not.toBeNull();
      return content!;
    });
    const surfaceItems = () => [
      ...surfacesPopover.querySelectorAll<HTMLElement>(
        '[data-ui-component="command-view"][data-ui-part="item"]',
      ),
    ];
    await expect(
      surfaceItems().find((item) =>
        /Left sidebar/.test(item.textContent ?? ""),
      ),
    ).toHaveAttribute("data-checked", "true");
    await expect(
      surfaceItems().find((item) => /Status bar/.test(item.textContent ?? "")),
    ).toHaveAttribute("data-checked", "true");
    const surfacesSearch = await waitFor(() =>
      within(surfacesPopover).getByPlaceholderText("Search options..."),
    );
    await userEvent.type(surfacesSearch, "inspector");
    await userEvent.click(
      within(document.body).getByRole("option", { name: /Right sidebar/i }),
    );
    await expect(allControls.get("demo.sources")).toEqual([
      "left",
      "status",
      "right",
    ]);
    await userEvent.clear(surfacesSearch);
    await expect(
      surfaceItems().find((item) =>
        /Right sidebar/.test(item.textContent ?? ""),
      ),
    ).toHaveAttribute("data-checked", "true");
    await userEvent.keyboard("{Escape}");
    await expect(enabledSurfaces).toHaveTextContent("left, status + 1 more");
    await expect(
      canvas.getByRole("combobox", { name: "Default model" }),
    ).toBeVisible();
    const retryLimit = canvas.getByRole("slider", { name: "Retry limit" });
    await expect(retryLimit).toBeVisible();
    await expect(
      retryLimit.closest("[data-ui-component='slider']"),
    ).not.toBeNull();
    retryLimit.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(allControls.get("demo.retries")).toBe(4);
    await expect(
      canvas.getByRole("spinbutton", { name: "Listen port" }),
    ).toHaveValue(7010);
    await expect(canvas.getByLabelText("Tags item 1")).toHaveValue("framework");
    await expect(
      canvas.getByRole("spinbutton", { name: "Allowed ports item 1" }),
    ).toHaveValue(7010);
    await expect(
      canvas.getByRole("switch", { name: "Live preview" }),
    ).toBeChecked();
    await expect(canvas.getByText("Live preview")).toBeVisible();
    await expect(canvas.getByText("Diagnostics")).toBeVisible();
    const tagsSetting = canvas
      .getByLabelText("Tags item 1")
      .closest("[data-setting-id='demo.tags']");
    await expect(tagsSetting).not.toBeNull();
    const addItem = within(tagsSetting as HTMLElement).getByRole("button", {
      name: "Add item",
    });
    await expect(addItem).toHaveClass("ui-workspace-setting-add");
    await expect(addItem).not.toHaveAttribute("data-variant");
    const list = (tagsSetting as HTMLElement).querySelector(
      ".ui-workspace-setting-list",
    );
    await expect(list).not.toBeNull();
    expect(addItem.getBoundingClientRect().right).toBeCloseTo(
      (list as HTMLElement).getBoundingClientRect().right,
      1,
    );
    await expect(canvas.getByLabelText("Table columns ID row 1")).toHaveValue(
      "title",
    );
    await expect(
      canvas.getByLabelText("Table columns Width row 1"),
    ).toHaveValue(240);
    await userEvent.click(
      canvas.getByRole("button", { name: "Add Table columns row" }),
    );
    await expect(canvas.getByLabelText("Table columns ID row 2")).toHaveValue(
      "",
    );
    await expect(canvas.getByLabelText("Named profiles key row 1")).toHaveValue(
      "default",
    );
    await expect(
      canvas.getByRole("switch", { name: "Dashboard cards Visible row 1" }),
    ).toBeChecked();
    const restoreName = canvas.getByRole("button", {
      name: "Restore Workspace name default",
    });
    const removeTag = canvas.getByRole("button", {
      name: "Remove Tags item 1",
    });
    const removeFlag = canvas.getByRole("button", {
      name: "Remove Live preview",
    });
    const removeAssociation = canvas.getByRole("button", {
      name: "Remove *.md",
    });
    const removeColumn = canvas.getByRole("button", {
      name: "Remove Table columns row 1",
    });
    const removeProfile = canvas.getByRole("button", {
      name: "Remove Named profiles row 1",
    });
    const panel = canvas
      .getByRole("heading", { name: "Primitives" })
      .closest(".ui-workspace-settings__schema-section")
      ?.querySelector(".ui-workspace-settings__schema-body");
    await expect(panel).not.toBeNull();
    const resolveToken = (element: Element, token: string) => {
      const probe = document.createElement("span");
      probe.style.backgroundColor = `var(${token})`;
      element.appendChild(probe);
      const color = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return color;
    };
    const panelFill = resolveToken(
      panel as HTMLElement,
      "--ui-workspace-panel",
    );
    const hoverFill = resolveToken(
      panel as HTMLElement,
      "--ui-workspace-panel-action-hover-background",
    );
    expect(hoverFill).not.toBe(panelFill);
    expect(hoverFill).not.toBe("transparent");
    expect(hoverFill).not.toBe("rgba(0, 0, 0, 0)");
    for (const action of [
      restoreName,
      removeTag,
      removeFlag,
      removeAssociation,
      removeColumn,
      removeProfile,
    ]) {
      expect(
        resolveToken(action, "--ui-workspace-panel-action-hover-background"),
      ).toBe(hoverFill);
    }
    await expect(
      canvas.getByRole("switch", { name: "Formatting" }),
    ).toBeChecked();
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      "Unsupported setting",
    );
    const copyRevision = canvas.getByRole("button", {
      name: /Copy full revision ID: revision-abcdefghijklmnopqrstuvwxyz/,
    });
    await expect(copyRevision).toHaveTextContent("revision…wxyz");
    await expect(copyRevision).toHaveAccessibleName(/revision…wxyz/);
    const writeText = fn(async () => undefined);
    Object.defineProperty(globalThis.navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    await userEvent.click(copyRevision);
    await waitFor(() =>
      expect(writeText).toHaveBeenCalledWith(
        "revision-abcdefghijklmnopqrstuvwxyz",
      ),
    );
    await expect(copyRevision).toHaveAttribute("data-copied", "true");

    const address =
      "https://notes-for-the-whole-team.example.com/api/content/v1";
    const copyAddress = canvas.getByRole("button", {
      name: `Copy full Server address: ${address}`,
    });
    await expect(copyAddress).toHaveTextContent(address);
    expect(copyAddress.closest("[data-setting-layout]")).toHaveAttribute(
      "data-setting-layout",
      "stacked",
    );
    copyAddress.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(writeText).toHaveBeenCalledWith(address));

    const search = canvas.getByRole("searchbox", {
      name: "Search settings",
    });
    await userEvent.type(search, "custom renderer");
    await expect(
      canvas.getAllByRole("button", { name: "Clear settings search" }),
    ).toHaveLength(1);
    await expect(
      canvas.getByRole("heading", { name: "Settings Search Results" }),
    ).toBeVisible();
    const openSearchResult = canvas.getByRole("button", {
      name: "Open Custom renderer",
    });
    expect(
      resolveToken(
        openSearchResult,
        "--ui-workspace-panel-action-hover-background",
      ),
    ).toBe(hoverFill);
    await userEvent.clear(search);
    await expect(
      canvas.getByRole("heading", { name: "Extension points" }),
    ).toBeVisible();
  }}
  parameters={{
    docs: {
      description: {
        story:
          "One selected Settings section renders every default field kind, including string presentations, searchable multi-enum Command View lists, combobox sources, ranged and unbounded numbers, list item types, structured collections, and toggle-table groups.",
      },
      source: {
        code: exampleSources.AllSupported,
        language: "tsx",
        type: "code",
      },
    },
    visualDelta: {
      images: [
        "/visual-baselines/workspace/settings/all-supported-controls-chromium.png",
      ],
      opacity: 0.5,
      colorInversion: false,
      align: "canvas",
      placement: "right",
    },
  }}
>
  {#snippet template()}
    <div class="ui-workspace-settings-story-canvas">
      <div class="ui-workspace-settings-story-frame">
        <AppSettingsRoot controller={allControls}>
          <aside
            class="ui-workspace-settings__sidebar"
            data-ui-part="settings-sidebar"
            aria-label="Settings navigation"
          >
            <AppSettingsSearch />
            <AppSettingsNavigation />
          </aside>
          <AppSettingsContent />
        </AppSettingsRoot>
      </div>
    </div>
  {/snippet}
</Story>

<Story
  name="Collections and extension controls"
  tags={["visual-pending"]}
  play={async ({ canvas, canvasElement }) => {
    await expect(canvas.getByLabelText("Tags item 1")).toHaveValue("framework");
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      "Unsupported setting",
    );
    await userEvent.click(
      canvas.getByRole("button", { name: "Add association" }),
    );
    const associations = canvas.getAllByRole("textbox", {
      name: "Association pattern",
    });
    await expect(associations).toHaveLength(2);
    await expect(associations[1]).toHaveValue("*.txt");

    const associationSetting = canvasElement.querySelector<HTMLElement>(
      '[data-setting-id="demo.associations"]',
    );
    const associationInfo = associationSetting?.querySelector<HTMLElement>(
      ".ui-workspace-setting-item__info",
    );
    const associationControl = associationSetting?.querySelector<HTMLElement>(
      ".ui-workspace-setting-item__control",
    );
    await expect(associationSetting).toHaveAttribute(
      "data-setting-layout",
      "stacked",
    );
    await expect(associationInfo).not.toBeNull();
    await expect(associationControl).not.toBeNull();
    await expect(
      associationControl!.getBoundingClientRect().top,
    ).toBeGreaterThanOrEqual(associationInfo!.getBoundingClientRect().bottom);
  }}
  parameters={{
    visualDelta: {
      images: [
        "/visual-baselines/workspace/settings/collections-and-extension-controls-chromium.png",
      ],
      opacity: 0.5,
      colorInversion: false,
      align: "canvas",
      placement: "right",
    },
  }}
>
  {#snippet template()}
    <div class="ui-workspace-settings-story-canvas">
      <div class="ui-workspace-settings-story-frame">
        <AppSettingsRoot controller={collectionControls}>
          <aside
            class="ui-workspace-settings__sidebar"
            data-ui-part="settings-sidebar"
            aria-label="Settings navigation"
          >
            <AppSettingsSearch />
            <AppSettingsNavigation />
          </aside>
          <AppSettingsContent />
        </AppSettingsRoot>
      </div>
    </div>
  {/snippet}
</Story>

<Story
  name="Source-managed collection actions"
  tags={["visual-pending"]}
  play={async ({ canvas }) => {
    const action = canvas.getByRole("button", {
      name: "Inspect managed device",
    });
    await expect(action).toBeDisabled();
    await expect(
      canvas.queryByRole("button", { name: "Add managed device" }),
    ).toBeNull();
    await expect(
      canvas.queryByRole("button", {
        name: "Remove Managed devices row 1",
      }),
    ).toBeNull();

    await userEvent.click(
      canvas.getByRole("switch", { name: "Allow managed action" }),
    );
    await waitFor(() => expect(action).toBeEnabled());
    await userEvent.click(action);
    await expect(canvas.getByRole("status")).toHaveTextContent(
      "Managed device inspected.",
    );
  }}
>
  {#snippet template()}
    <div class="ui-workspace-settings-story-canvas">
      <div class="ui-workspace-settings-story-frame">
        <AppSettingsRoot controller={managedRowsController}>
          <AppSettingsContent />
        </AppSettingsRoot>
      </div>
    </div>
  {/snippet}
</Story>

<Story
  name="Composable AppShell settings surface"
  tags={["visual-pending"]}
  play={async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Core plugins" }));
    await expect(
      canvas.getByRole("heading", { name: "Core plugins", level: 1 }),
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { name: "Included plugins" }),
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { name: "First-party plugins" }),
    ).toBeVisible();
    await expect(
      canvas.getByRole("switch", { name: "Enable Workspace" }),
    ).toBeDisabled();
    await expect(
      canvas.getByRole("switch", { name: "Enable Backlinks" }),
    ).toBeChecked();
    await expect(
      canvas.getByRole("switch", { name: "Enable CV Roles" }),
    ).toBeChecked();
    await expect(canvas.getByText("Required")).toBeVisible();
    await expect(
      canvas.queryByRole("button", { name: "Open Workspace settings" }),
    ).toBeNull();
    await expect(
      canvas.queryByRole("button", { name: "Open CV Roles settings" }),
    ).toBeNull();
    await userEvent.click(
      canvas.getByRole("button", { name: "Open Backlinks settings" }),
    );
    await expect(
      canvas.getByRole("heading", { name: "Backlinks", level: 1 }),
    ).toBeVisible();
    await expect(
      canvas.getByRole("switch", { name: "Show in editor" }),
    ).toBeChecked();
  }}
  parameters={{
    visualDelta: {
      images: [
        "/visual-baselines/workspace/settings/composable-app-shell-settings-surface-chromium.png",
      ],
      opacity: 0.5,
      colorInversion: false,
      align: "canvas",
      placement: "right",
    },
  }}
>
  {#snippet template()}
    <div class="ui-workspace-settings-story-canvas">
      <div class="ui-workspace-settings-story-frame">
        <AppShellRoot controller={compoundApp} theme="inherit">
          <AppSettingsRoot controller={compoundApp.settings} app={compoundApp}>
            <aside
              class="ui-workspace-settings__sidebar"
              data-ui-part="settings-sidebar"
              aria-label="Settings navigation"
            >
              <AppSettingsSearch />
              <AppSettingsNavigation />
            </aside>
            <AppSettingsContent />
          </AppSettingsRoot>
        </AppShellRoot>
      </div>
    </div>
  {/snippet}
</Story>
