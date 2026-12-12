<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, userEvent, waitFor, screen } from "storybook/test";
  import ConditionEditor from "./ConditionEditor.svelte";
  import Fixture from "./ConditionEditor.stories.fixture.svelte";
  import { Basic, Hosted } from "./ConditionEditor.example-sources.js";
  const { Story } = defineMeta({
    title: "UI Forms/Condition Editor",
    component: ConditionEditor,
    tags: ["visual-pending"],
    parameters: {
      docs: { source: { code: Basic, language: "tsx", type: "code" } },
    },
  });
</script>

<Story
  name="Typing and highlighting"
  play={async ({ canvas }) => {
    const editor = canvas.getByRole("searchbox", { name: "Condition" });
    await userEvent.click(editor);
    await userEvent.keyboard('event.kind == "push" && !exists(run.id)');
    await waitFor(() =>
      expect(canvas.getByTestId("value")).toHaveTextContent(
        'event.kind == "push" && !exists(run.id)',
      ),
    );
    await expect(editor).toHaveAttribute("aria-invalid", "false");
    await expect(canvas.getByRole("status")).toHaveTextContent("Unchecked");
    await expect(
      editor.querySelector(".ui-condition-editor__token--string"),
    ).toHaveTextContent('"push"');
    await expect(
      editor.querySelector(".ui-condition-editor__token--root"),
    ).toHaveTextContent("event");
    await expect(canvas.getByTestId("changes")).not.toHaveTextContent("0");
  }}>{#snippet template()}<Fixture />{/snippet}</Story
>
<Story
  name="Autocomplete from scope"
  play={async ({ canvas }) => {
    const editor = canvas.getByRole("searchbox", { name: "Condition" });
    await userEvent.click(editor);
    await userEvent.keyboard("event.payload.");
    const option = await screen.findByRole("option", { name: /path/ });
    await expect(option).toBeVisible();
    await expect(screen.getByRole("option", { name: /size/ })).toBeVisible();
    await userEvent.keyboard("{Enter}");
    await waitFor(() =>
      expect(canvas.getByTestId("value")).toHaveTextContent(
        "event.payload.path",
      ),
    );
  }}>{#snippet template()}<Fixture />{/snippet}</Story
>
<Story
  name="Keyboard completion"
  play={async ({ canvas }) => {
    const editor = canvas.getByRole("searchbox", { name: "Condition" });
    await userEvent.tab();
    await expect(editor).toHaveFocus();
    await userEvent.keyboard("exi");
    await screen.findByRole("option", { name: /exists/ });
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("option")).toBeNull());
    await userEvent.keyboard(" == ");
    await userEvent.keyboard("{Control>} {/Control}");
    await screen.findByRole("option", { name: /^event/ });
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await waitFor(() =>
      expect(canvas.getByTestId("value").textContent).toMatch(/^exi == \w+/),
    );
  }}>{#snippet template()}<Fixture />{/snippet}</Story
>
<Story
  name="Diagnostics"
  play={async ({ canvas }) => {
    const editor = canvas.getByRole("searchbox", { name: "Condition" });
    await userEvent.click(editor);
    await userEvent.keyboard("foo.bar == 1");
    const alert = await canvas.findByRole("alert");
    await expect(alert).toHaveTextContent("Unknown identifier 'foo'");
    await expect(editor).toHaveAttribute("aria-invalid", "true");
    await expect(editor).toHaveAttribute("aria-describedby", alert.id);
    await expect(canvas.getByRole("status")).toHaveTextContent("Invalid");
    await userEvent.clear(editor);
    await userEvent.keyboard("(event.kind == 'a'");
    await waitFor(() =>
      expect(canvas.getByRole("alert")).toHaveTextContent("Unclosed '('"),
    );
  }}>{#snippet template()}<Fixture />{/snippet}</Story
>
<Story
  name="Host validation"
  parameters={{
    docs: { source: { code: Hosted, language: "tsx", type: "code" } },
  }}
  play={async ({ canvas }) => {
    const editor = canvas.getByRole("searchbox", { name: "Condition" });
    await userEvent.click(editor);
    await userEvent.keyboard("event.kind == 1");
    await waitFor(() =>
      expect(canvas.getByRole("status")).toHaveTextContent("Valid"),
    );
    await userEvent.keyboard(" && event.nope");
    await waitFor(() =>
      expect(canvas.getByRole("alert")).toHaveTextContent(
        "Server: unknown field 'nope'",
      ),
    );
    await expect(canvas.getByRole("status")).toHaveTextContent("Invalid");
    await expect(editor).toHaveAttribute("aria-invalid", "true");
  }}>{#snippet template()}<Fixture withValidate />{/snippet}</Story
>
<Story
  name="Test panel"
  play={async ({ canvas }) => {
    const sample = canvas.getByRole("textbox", { name: "Sample JSON" });
    await expect(JSON.parse((sample as HTMLTextAreaElement).value)).toEqual({
      event: { kind: "", payload: { size: 0 } },
    });
    const run = canvas.getByRole("button", { name: "Run test" });
    await expect(run).toBeDisabled();
    await userEvent.click(canvas.getByRole("searchbox", { name: "Condition" }));
    await userEvent.keyboard('event.kind == "push"');
    await expect(run).toBeEnabled();
    await userEvent.click(run);
    await waitFor(() =>
      expect(
        canvas.getByRole("status", { name: "Test result" }),
      ).toHaveTextContent("False"),
    );
    await userEvent.clear(sample);
    await userEvent.click(sample);
    await userEvent.paste('{"event":{"kind":"push"}}');
    await expect(
      canvas.getByRole("status", { name: "Test result" }).textContent?.trim(),
    ).toBe("");
    await userEvent.click(run);
    await waitFor(() =>
      expect(
        canvas.getByRole("status", { name: "Test result" }),
      ).toHaveTextContent("True"),
    );
    await userEvent.clear(sample);
    await userEvent.click(sample);
    await userEvent.paste("{nope");
    await userEvent.click(run);
    await waitFor(() =>
      expect(
        canvas.getByRole("status", { name: "Test result" }),
      ).toHaveTextContent(/Error: Sample is not valid JSON/),
    );
    await expect(sample).toHaveAttribute("aria-invalid", "true");
  }}>{#snippet template()}<Fixture withTest />{/snippet}</Story
>
<Story
  name="Test panel host error"
  play={async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Run test" }));
    await waitFor(() =>
      expect(
        canvas.getByRole("status", { name: "Test result" }),
      ).toHaveTextContent("Error: evaluation failed"),
    );
  }}
  >{#snippet template()}<Fixture
      withTest
      initial={'event.kind == "boom"'}
    />{/snippet}</Story
>
<Story
  name="Disabled"
  play={async ({ canvas }) => {
    const editor = canvas.getByRole("searchbox", { name: "Condition" });
    await expect(editor).toHaveAttribute("contenteditable", "false");
    await userEvent.click(editor);
    await userEvent.keyboard("x");
    await expect(canvas.getByTestId("value")).toHaveTextContent(
      "event.kind == 1",
    );
    await expect(canvas.getByTestId("changes")).toHaveTextContent("0");
    await expect(
      canvas.getByRole("button", { name: "Run test" }),
    ).toBeDisabled();
  }}
  >{#snippet template()}<Fixture
      disabled
      withTest
      initial="event.kind == 1"
    />{/snippet}</Story
>
