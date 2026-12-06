<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, fn, userEvent, waitFor } from "storybook/test";
  import Transcript from "./Transcript.svelte";
  import type { TranscriptItem } from "./model.js";

  const message = (id: string, body: string): TranscriptItem => ({
    id,
    kind: "message",
    role: "assistant",
    label: id,
    author: { id: "assistant", name: "Assistant" },
    blocks: [
      {
        id: `${id}/body`,
        revision: "1",
        kind: "markdown",
        label: id,
        text: body,
        commentable: true,
      },
    ],
  });
  const items: TranscriptItem[] = [
    message(
      "one",
      "We ship the first public beta on the last Friday of the month. The beta covers sync and review mode.",
    ),
    message("two", "Plugin authors get a stable API. The beta also adds find."),
    message(
      "three",
      "Migration of older vaults needs a dry run before the beta.",
    ),
  ];
  const replaceBlockText = fn(async () => {});
  const { Story } = defineMeta({
    title: "Chat/Transcript",
    component: Transcript,
    tags: ["visual-pending", "!autodocs"],
    args: { items, canComment: true, view: "document", searchOpen: true },
  });
</script>

<Story
  name="Find without replace"
  play={async ({ canvas }) => {
    const find = await canvas.findByRole("textbox", { name: "Find" });
    await userEvent.type(find, "beta");
    await waitFor(() =>
      expect(canvas.getAllByText("1 of 4")).not.toHaveLength(0),
    );
    expect(
      canvas.queryByRole("button", { name: "Toggle replace" }),
    ).not.toBeInTheDocument();
    expect(canvas.queryByRole("textbox", { name: "Replace" })).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "Next match" }));
    await waitFor(() =>
      expect(canvas.getAllByText("2 of 4")).not.toHaveLength(0),
    );
    await userEvent.click(canvas.getByRole("button", { name: "Close search" }));
    await waitFor(() =>
      expect(canvas.queryByRole("textbox", { name: "Find" })).toBeNull(),
    );
  }}
/>
<Story
  name="Find and replace"
  args={{ replaceBlockText }}
  play={async ({ canvas }) => {
    const find = await canvas.findByRole("textbox", { name: "Find" });
    await userEvent.type(find, "beta");
    await userEvent.click(
      canvas.getByRole("button", { name: "Toggle replace" }),
    );
    await userEvent.type(
      await canvas.findByRole("textbox", { name: "Replace" }),
      "release",
    );
    await userEvent.click(
      canvas.getByRole("button", { name: "Replace match" }),
    );
    await waitFor(() => expect(replaceBlockText).toHaveBeenCalledTimes(1));
    expect(replaceBlockText).toHaveBeenLastCalledWith([
      expect.objectContaining({ blockId: "one/body", insert: "release" }),
    ]);
  }}
/>
