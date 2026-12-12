<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, userEvent, waitFor, within } from "storybook/test";
  import ConditionList from "./ConditionList.svelte";
  import Fixture from "./ConditionEditor.stories.fixture.svelte";
  import { List } from "./ConditionEditor.example-sources.js";
  const { Story } = defineMeta({
    title: "UI Forms/Condition List",
    component: ConditionList,
    tags: ["visual-pending"],
    parameters: {
      docs: { source: { code: List, language: "tsx", type: "code" } },
    },
  });
</script>

<Story
  name="Add, reorder and remove"
  play={async ({ canvas }) => {
    const values = () => JSON.parse(canvas.getByTestId("values").textContent!);
    await expect(
      canvas.getByRole("button", { name: "Move Condition 1 up" }),
    ).toBeDisabled();
    await expect(
      canvas.getByRole("button", { name: "Move Condition 2 down" }),
    ).toBeDisabled();
    await userEvent.click(
      canvas.getByRole("button", { name: "Move Condition 1 down" }),
    );
    await waitFor(() =>
      expect(values()).toEqual(["run.ok", 'event.kind == "push"']),
    );
    await expect(
      canvas.getByRole("searchbox", { name: "Condition 1" }),
    ).toHaveTextContent("run.ok");
    await userEvent.click(
      canvas.getByRole("button", { name: "Add condition" }),
    );
    await waitFor(() =>
      expect(canvas.getAllByRole("listitem")).toHaveLength(3),
    );
    // An empty row is not a valid entry, so it is not emitted yet.
    await expect(values()).toHaveLength(2);
    const third = canvas.getByRole("searchbox", { name: "Condition 3" });
    await waitFor(() => expect(third).toHaveFocus());
    await userEvent.keyboard("vault.x");
    await waitFor(() => expect(values()[2]).toBe("vault.x"));
    await userEvent.click(
      canvas.getByRole("button", { name: "Remove Condition 1" }),
    );
    await waitFor(() =>
      expect(values()).toEqual(['event.kind == "push"', "vault.x"]),
    );
    await expect(canvas.getAllByRole("listitem")).toHaveLength(2);
    await expect(
      within(canvas.getAllByRole("listitem")[0]!).getByRole("searchbox"),
    ).toHaveTextContent('event.kind == "push"');
  }}
  >{#snippet template()}<Fixture
      list
      initialList={['event.kind == "push"', "run.ok"]}
    />{/snippet}</Story
>
<Story
  name="Empty and disabled"
  play={async ({ canvas }) => {
    await expect(canvas.getByText(/always runs/)).toBeVisible();
    await expect(
      canvas.getByRole("button", { name: "Add condition" }),
    ).toBeDisabled();
    await expect(canvas.getByTestId("changes")).toHaveTextContent("0");
  }}>{#snippet template()}<Fixture list disabled />{/snippet}</Story
>
<Story
  name="Groups, modes and reset"
  play={async ({ canvas }) => {
    const values = () => JSON.parse(canvas.getByTestId("values").textContent!);
    const choose = async (index: number, option: string) => {
      await userEvent.click(
        canvas.getAllByRole("combobox", { name: "Condition group match" })[
          index
        ]!,
      );
      await userEvent.click(
        await within(document.body).findByRole("option", { name: option }),
      );
      await waitFor(() =>
        expect(document.body.style.pointerEvents).not.toBe("none"),
      );
    };
    await userEvent.click(canvas.getByRole("button", { name: "Add group" }));
    const nested = await canvas.findByRole("searchbox", {
      name: "Condition 2",
    });
    await waitFor(() => expect(nested).toHaveFocus());
    await userEvent.keyboard("run.ok");
    await waitFor(() =>
      expect(values()).toEqual(['event.kind == "push"', "run.ok"]),
    );
    await expect(
      canvas.getAllByRole("combobox", { name: "Condition group match" }),
    ).toHaveLength(2);
    await expect(canvas.getAllByText("if", { selector: "span" })).toHaveLength(
      2,
    );
    await choose(0, "Any of the following are true");
    await waitFor(() =>
      expect(values()).toEqual(['(event.kind == "push") || (run.ok)']),
    );
    await choose(0, "None of the following are true");
    await waitFor(() =>
      expect(values()).toEqual(['!((event.kind == "push") || (run.ok))']),
    );
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await waitFor(() => expect(values()).toEqual([]));
    await expect(canvas.getByText(/always runs/)).toBeVisible();
  }}
  >{#snippet template()}<Fixture
      list
      initialList={['event.kind == "push"']}
    />{/snippet}</Story
>
