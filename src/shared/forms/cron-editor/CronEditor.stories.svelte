<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, userEvent, waitFor, within } from "storybook/test";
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
      canvas
        .getByRole("combobox", { name: /^Timezone/ })
        .getBoundingClientRect().height,
    ).toBeCloseTo(
      canvas.getByRole("spinbutton", { name: "Hour" }).getBoundingClientRect()
        .height,
      0,
    );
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
    const input = canvas.getByRole("textbox", { name: "Cron schedule" });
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
<Story
  name="Weekday range opens Simple weekly"
  play={async ({ canvas }) => {
    await expect(canvas.getByRole("tab", { name: "Simple" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(canvas.getByText("Every weekday at 09:00")).toBeVisible();
    for (const day of ["Mon", "Tue", "Wed", "Thu", "Fri"])
      await expect(canvas.getByRole("button", { name: day })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    await expect(canvas.getByRole("button", { name: "Sat" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
    await expect(canvas.getByTestId("cron-value")).toHaveTextContent(
      "0 9 * * 1-5",
    );
  }}>{#snippet template()}<Fixture initial="0 9 * * 1-5" />{/snippet}</Story
>
<Story
  name="Searchable timezone"
  play={async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: /^Timezone/ }));
    const body = within(document.body);
    await userEvent.type(
      await body.findByRole("combobox", { name: "Search timezones" }),
      "london",
    );
    await userEvent.click(
      await body.findByRole("option", { name: "Europe/London" }),
    );
    await expect(
      canvas.getByRole("combobox", { name: /^Timezone: Europe\/London/ }),
    ).toBeVisible();
    await expect(canvas.getByText("UTC+00:00")).toBeVisible();
    await expect(canvas.getAllByRole("listitem")[0]).toHaveTextContent(
      "5 Jan 2026, 09:00",
    );
    await userEvent.click(canvas.getByRole("combobox", { name: /^Timezone/ }));
    await userEvent.type(
      await body.findByRole("combobox", { name: "Search timezones" }),
      "tokyo",
    );
    await userEvent.click(
      await body.findByRole("option", { name: "Asia/Tokyo" }),
    );
    await expect(canvas.getByText("UTC+09:00")).toBeVisible();
    await expect(canvas.getAllByRole("listitem")[0]).toHaveTextContent(
      "6 Jan 2026, 09:00",
    );
  }}>{#snippet template()}<Fixture initial="0 9 * * 1-5" />{/snippet}</Story
>
<Story
  name="Days group is clearly bounded"
  play={async ({ canvas }) => {
    const group = canvas.getByRole("group", { name: "Days" });
    const style = getComputedStyle(group);
    const parse = (color: string) => {
      const c = document.createElement("canvas").getContext("2d")!;
      c.fillStyle = "#000";
      c.fillStyle = color;
      c.fillRect(0, 0, 1, 1);
      return [...c.getImageData(0, 0, 1, 1).data.slice(0, 3)].map((v) => {
        const x = v / 255;
        return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
      });
    };
    const lum = ([r, g, b]: number[]) =>
      0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
    const ratio = (a: string, b: string) => {
      const [hi, lo] = [lum(parse(a)), lum(parse(b))].sort((x, y) => y - x);
      return (hi! + 0.05) / (lo! + 0.05);
    };
    await expect(
      ratio(style.backgroundColor, "#ffffff"),
    ).toBeGreaterThanOrEqual(3);
    await expect(parseFloat(style.paddingLeft)).toBe(1);
    await expect(parseFloat(style.borderTopLeftRadius)).toBeGreaterThan(0);
    const on = canvas.getByRole("button", { name: "Mon" });
    await expect(
      ratio(getComputedStyle(on).backgroundColor, style.backgroundColor),
    ).toBeGreaterThan(1.2);
  }}>{#snippet template()}<Fixture />{/snippet}</Story
>
<Story
  name="Narrow container"
  play={async ({ canvas, canvasElement }) => {
    const root = canvasElement.querySelector<HTMLElement>(
      '[data-ui-component="cron-editor"]',
    )!;
    await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
    const pad = parseFloat(getComputedStyle(root).paddingLeft);
    await expect(pad).toBeGreaterThanOrEqual(8);
    const rootLeft = root.getBoundingClientRect().left;
    for (const el of [
      canvas.getByRole("tablist"),
      canvas.getByRole("list", { name: "Next runs" }),
    ])
      await expect(
        el.getBoundingClientRect().left - rootLeft,
      ).toBeGreaterThanOrEqual(pad - 0.5);
    await expect(
      parseFloat(
        getComputedStyle(canvas.getByText("Bound value:")).paddingLeft,
      ),
    ).toBeGreaterThanOrEqual(pad);
    const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const buttons = names.map((n) => canvas.getByRole("button", { name: n }));
    await expect(
      new Set(buttons.map((b) => b.getAttribute("aria-label"))).size,
    ).toBe(7);
    const visible = buttons.map(
      (b) => b.querySelector<HTMLElement>('[data-ui-part="day-letter"]')!,
    );
    await expect(visible.map((v) => v.textContent)).toEqual([
      "S",
      "M",
      "T",
      "W",
      "T",
      "F",
      "S",
    ]);
    for (const v of visible)
      await expect(getComputedStyle(v).display).not.toBe("none");
    const widths = buttons.map((b) =>
      Math.round(b.getBoundingClientRect().width),
    );
    await expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(
      1,
    );
    await userEvent.click(buttons[5]!);
    await expect(
      canvas.getByText("Every Monday, Tuesday, Wednesday, Thursday at 09:00"),
    ).toBeVisible();
    await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
  }}>{#snippet template()}<Fixture narrow />{/snippet}</Story
>
<Story
  name="With header"
  play={async ({ canvas }) => {
    await expect(canvas.getByText("Schedule")).toBeVisible();
    await expect(canvas.getByText("When the workflow runs")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Raw" }));
    await expect(
      canvas.getByRole("textbox", { name: "Schedule" }),
    ).toBeVisible();
    await expect(canvas.getByRole("group", { name: "Schedule" })).toBeVisible();
  }}>{#snippet template()}<Fixture header />{/snippet}</Story
>
<Story
  name="Headerless is named and padded"
  play={async ({ canvas, canvasElement }) => {
    const trigger = canvas.getByRole("combobox", { name: /^Timezone/ });
    const hour = canvas.getByRole("spinbutton", { name: "Hour" });
    await expect(trigger.getBoundingClientRect().height).toBeCloseTo(
      hour.getBoundingClientRect().height,
      0,
    );
    await expect(
      canvas.getByRole("group", { name: "Cron schedule" }),
    ).toBeVisible();
    await expect(
      canvasElement.querySelector("[data-ui-part=header]"),
    ).toBeNull();
    const root = canvasElement.querySelector<HTMLElement>(
      '[data-ui-component="cron-editor"]',
    )!;
    await expect(
      parseFloat(getComputedStyle(root).paddingLeft),
    ).toBeGreaterThan(0);
  }}>{#snippet template()}<Fixture narrow />{/snippet}</Story
>
<Story
  name="Timezone search has a single focus frame"
  play={async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: /^Timezone/ }));
    const input = await within(document.body).findByRole("combobox", {
      name: "Search timezones",
    });
    await userEvent.click(input);
    const frame = input.parentElement!;
    const inner = getComputedStyle(input);
    await expect(inner.outlineStyle).toBe("none");
    await expect(parseFloat(inner.borderTopWidth)).toBe(0);
    await expect(
      inner.boxShadow.replace(/rgba?\([^)]*\)\s*(0px\s*){4}/g, "").trim(),
    ).not.toMatch(/\d+px \d+px \d+px [1-9]/);
    await waitFor(() => {
      const ring = getComputedStyle(frame).boxShadow;
      expect(ring).toMatch(/ [1-9]\d*(\.\d+)?px(,|$)/);
    });
  }}>{#snippet template()}<Fixture />{/snippet}</Story
>
<Story name="Disabled"
  >{#snippet template()}<Fixture disabled />{/snippet}</Story
>
