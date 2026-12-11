<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, userEvent, within } from "storybook/test";
  import CronEditor from "./CronEditor.svelte";
  import Fixture from "./CronEditor.stories.fixture.svelte";
  import { Basic } from "./CronEditor.example-sources.js";
  const { Story } = defineMeta({
    title: "UI Forms/Cron Editor",
    component: CronEditor,
    tags: ["visual-pending"],
    parameters: {
      docs: { source: { code: Basic, language: "tsx", type: "code" } },
    },
  });
</script>

<Story
  name="Simple weekly schedule"
  play={async ({ canvas }) => {
    await expect(canvas.getByText("Every weekday at 09:00")).toBeVisible();
    await expect(
      canvas.getByRole("list", { name: "Next runs" }).children,
    ).toHaveLength(5);
    await userEvent.click(
      canvas
        .getByRole("button", { name: "Fri", pressed: true })
        .closest("button")!,
    );
    await expect(canvas.getByTestId("cron-value")).toHaveTextContent(
      "0 9 * * 1,2,3,4",
    );
  }}>{#snippet template()}<Fixture />{/snippet}</Story
>
<Story
  name="Raw editing and validation"
  play={async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "Raw" }));
    const input = canvas.getByRole("textbox", { name: "Schedule" });
    await userEvent.clear(input);
    await userEvent.type(input, "61 * * * *");
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(canvas.getByRole("alert")).toHaveTextContent(/outside 0-59/);
    await userEvent.clear(input);
    await userEvent.type(input, "*/5 * * * *");
    await expect(canvas.getByText("Every 5 minutes")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Simple" }));
    await expect(
      canvas.getByRole("spinbutton", { name: "Every (minutes)" }),
    ).toHaveValue(5);
  }}>{#snippet template()}<Fixture />{/snippet}</Story
>
<Story
  name="Unrepresentable expression opens Raw"
  play={async ({ canvas }) => {
    await expect(canvas.getByRole("tab", { name: "Raw" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(canvas.getByRole("tab", { name: "Simple" })).toBeDisabled();
    await expect(
      canvas.getByText(/cannot be shown in Simple mode/),
    ).toBeVisible();
    await expect(
      within(canvas.getByRole("list", { name: "Next runs" })).getAllByRole(
        "listitem",
      ),
    ).toHaveLength(5);
  }}>{#snippet template()}<Fixture initial="0 9-17 * * 1-5" />{/snippet}</Story
>
<Story name="Disabled"
  >{#snippet template()}<Fixture disabled />{/snippet}</Story
>
