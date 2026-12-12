<script lang="ts">
  import * as Tabs from "../../shadcn/tabs/index.js";
  import * as Select from "../../shadcn/select/index.js";
  import * as ToggleGroup from "../../shadcn/toggle-group/index.js";
  import { Input } from "../../shadcn/input/index.js";
  import { Label } from "../../shadcn/label/index.js";
  import * as Popover from "../../shadcn/popover/index.js";
  import * as Command from "../../shadcn/command/index.js";
  import ChevronsUpDown from "@lucide/svelte/icons/chevrons-up-down";
  import {
    filterTimezones,
    groupTimezones,
    listTimezones,
    timezoneOffset,
  } from "./timezones.js";
  import CircleAlert from "@lucide/svelte/icons/circle-alert";
  import {
    cronError,
    defaultSimpleCron,
    describeCron,
    fromSimple,
    nextRuns,
    toSimple,
    validTimezone,
    type SimpleCron,
    type SimpleCronMode,
  } from "./cron.js";
  import "./cron-editor.css";

  let {
    id,
    label,
    ariaLabel = "Cron schedule",
    description,
    value = $bindable("0 9 * * *"),
    timezone = $bindable("UTC"),
    showTimezone = true,
    disabled = false,
    readonly = false,
    now,
    onValueChange,
  }: {
    id: string;
    /** Optional visible label; omit to render no header. */
    label?: string;
    /** Accessible name for the control group when no visible label is given. */
    ariaLabel?: string;
    /** Optional help text shown under the label. */
    description?: string;
    /** Five-field cron expression. */
    value?: string;
    /** IANA timezone the schedule is evaluated in. */
    timezone?: string;
    showTimezone?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    /** Reference instant for "Next runs"; defaults to the current time. */
    now?: Date;
    onValueChange?: (value: string) => void;
  } = $props();

  const modes: { id: SimpleCronMode; label: string }[] = [
    { id: "minutes", label: "Every N minutes" },
    { id: "hourly", label: "Hourly" },
    { id: "daily", label: "Daily" },
    { id: "weekly", label: "Weekly" },
    { id: "monthly", label: "Monthly" },
  ];
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const simple = $derived(toSimple(value));
  let picked = $state<"simple" | "raw" | undefined>();
  const tab = $derived(picked ?? (simple ? "simple" : "raw"));
  const form = $derived(simple ?? defaultSimpleCron);
  const blocked = $derived(disabled || readonly);
  const error = $derived(cronError(value));
  const zoneError = $derived(
    validTimezone(timezone) ? "" : "Unknown timezone.",
  );
  const summary = $derived(describeCron(value));
  const runs = $derived(
    error || zoneError ? [] : nextRuns(value, now ?? new Date(), 5, timezone),
  );
  const runFormat = $derived(
    zoneError
      ? undefined
      : new Intl.DateTimeFormat("en-GB", {
          timeZone: timezone,
          dateStyle: "medium",
          timeStyle: "short",
        }),
  );
  const name = $derived(label ?? ariaLabel);
  const rawId = $derived(`${id}-raw`);
  const listId = $derived(`${id}-timezone-list`);
  const zoneId = $derived(`${id}-timezone`);
  const helpId = $derived(`${id}-help`);
  const errorId = $derived(`${id}-error`);

  let zoneOpen = $state(false);
  let zoneSearch = $state("");
  const knownZones = $derived.by(() => {
    const all = listTimezones();
    return timezone && !all.includes(timezone) ? [timezone, ...all] : all;
  });
  const zoneGroups = $derived(
    groupTimezones(filterTimezones(knownZones, zoneSearch)),
  );
  const offset = $derived(
    zoneError ? "" : timezoneOffset(timezone, now ?? new Date()),
  );
  function chooseZone(zone: string) {
    if (blocked) return;
    timezone = zone;
    zoneOpen = false;
    zoneSearch = "";
  }
  function commit(next: string) {
    if (blocked || next === value) return;
    value = next;
    onValueChange?.(next);
  }
  function patch(change: Partial<SimpleCron>) {
    commit(fromSimple({ ...form, ...change }));
  }
  function num(text: string, fallback: number) {
    const n = Number(text);
    return text.trim() !== "" && Number.isFinite(n) ? n : fallback;
  }
</script>

<div
  data-ui-component="cron-editor"
  data-ui-part="root"
  role="group"
  aria-label={name}
  data-disabled={disabled ? true : undefined}
>
  {#if label || description}
    <div data-ui-part="header">
      {#if label}<Label for={rawId}>{label}</Label>{/if}
      {#if description}<p id={helpId} data-ui-part="description">
          {description}
        </p>{/if}
    </div>
  {/if}
  <Tabs.Root
    value={tab}
    onValueChange={(next) => (picked = next === "raw" ? "raw" : "simple")}
  >
    <Tabs.List aria-label={`${name} mode`}>
      <Tabs.Trigger value="simple" disabled={disabled || !simple}
        >Simple</Tabs.Trigger
      >
      <Tabs.Trigger value="raw" {disabled}>Raw</Tabs.Trigger>
    </Tabs.List>
    <Tabs.Content value="simple">
      <div data-ui-part="simple">
        <div data-ui-part="field">
          <Label for={`${id}-mode`}>Repeat</Label>
          <Select.Root
            type="single"
            value={form.mode}
            disabled={blocked}
            onValueChange={(next) =>
              next && patch({ mode: next as SimpleCronMode })}
          >
            <Select.Trigger id={`${id}-mode`} aria-label="Repeat">
              {modes.find((m) => m.id === form.mode)?.label}
            </Select.Trigger>
            <Select.Content>
              <Select.Group>
                {#each modes as m (m.id)}
                  <Select.Item value={m.id} label={m.label}
                    >{m.label}</Select.Item
                  >
                {/each}
              </Select.Group>
            </Select.Content>
          </Select.Root>
        </div>
        {#if form.mode === "minutes"}
          <div data-ui-part="field">
            <Label for={`${id}-every`}>Every (minutes)</Label>
            <Input
              id={`${id}-every`}
              type="number"
              min={1}
              max={59}
              {disabled}
              {readonly}
              value={form.every}
              oninput={(e) =>
                patch({ every: num(e.currentTarget.value, form.every) })}
            />
          </div>
        {:else}
          {#if form.mode === "weekly"}
            <div data-ui-part="field" data-wide="true">
              <span id={`${id}-days`} data-ui-part="label">Days</span>
              <ToggleGroup.Root
                type="multiple"
                variant="outline"
                size="sm"
                class="ui-cron-editor__days"
                aria-labelledby={`${id}-days`}
                {disabled}
                value={form.weekdays.map(String)}
                onValueChange={(next) =>
                  !blocked && patch({ weekdays: next.map(Number) })}
              >
                {#each weekdays as day, index (day)}
                  <ToggleGroup.Item value={String(index)} aria-label={day}>
                    <span data-ui-part="day-full" aria-hidden="true">{day}</span
                    >
                    <span data-ui-part="day-letter" aria-hidden="true"
                      >{day[0]}</span
                    >
                  </ToggleGroup.Item>
                {/each}
              </ToggleGroup.Root>
            </div>
          {/if}
          {#if form.mode === "monthly"}
            <div data-ui-part="field">
              <Label for={`${id}-dom`}>Day of month</Label>
              <Input
                id={`${id}-dom`}
                type="number"
                min={1}
                max={31}
                {disabled}
                {readonly}
                value={form.dayOfMonth}
                oninput={(e) =>
                  patch({
                    dayOfMonth: num(e.currentTarget.value, form.dayOfMonth),
                  })}
              />
            </div>
          {/if}
          {#if form.mode !== "hourly"}
            <div data-ui-part="field">
              <Label for={`${id}-hour`}>Hour</Label>
              <Input
                id={`${id}-hour`}
                type="number"
                min={0}
                max={23}
                {disabled}
                {readonly}
                value={form.hour}
                oninput={(e) =>
                  patch({ hour: num(e.currentTarget.value, form.hour) })}
              />
            </div>
          {/if}
          <div data-ui-part="field">
            <Label for={`${id}-minute`}
              >{form.mode === "hourly"
                ? "Minute past the hour"
                : "Minute"}</Label
            >
            <Input
              id={`${id}-minute`}
              type="number"
              min={0}
              max={59}
              {disabled}
              {readonly}
              value={form.minute}
              oninput={(e) =>
                patch({ minute: num(e.currentTarget.value, form.minute) })}
            />
          </div>
        {/if}
      </div>
    </Tabs.Content>
    <Tabs.Content value="raw">
      <div data-ui-part="raw">
        {#if !simple && !error}
          <p data-ui-part="notice">
            This expression cannot be shown in Simple mode, so it is editable as
            raw cron only.
          </p>
        {/if}
        <Input
          id={rawId}
          aria-label={label ? undefined : ariaLabel}
          class="ui-cron-editor__raw"
          spellcheck={false}
          autocomplete="off"
          placeholder="minute hour day-of-month month day-of-week"
          {disabled}
          {readonly}
          {value}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${description ? helpId : ""} ${error ? errorId : ""}`.trim() ||
            undefined}
          oninput={(e) => commit(e.currentTarget.value)}
        />
        <p data-ui-part="hint">
          minute hour day-of-month month day-of-week, for example <code
            >*/15 9-17 * * 1-5</code
          >
        </p>
      </div>
    </Tabs.Content>
  </Tabs.Root>
  {#if showTimezone}
    <div data-ui-part="field">
      <Label for={zoneId}>Timezone</Label>
      <Popover.Root bind:open={zoneOpen}>
        <Popover.Trigger disabled={blocked}>
          {#snippet child({ props })}
            <button
              {...props}
              id={zoneId}
              type="button"
              role="combobox"
              class="ui-cron-editor__zone-trigger"
              aria-label={`Timezone: ${timezone}${offset ? ` (${offset})` : ""}`}
              aria-expanded={zoneOpen}
              aria-invalid={zoneError ? true : undefined}
              disabled={blocked}
            >
              <span>{timezone}</span>
              <span data-ui-part="zone-offset">{offset}</span>
              <ChevronsUpDown aria-hidden="true" />
            </button>
          {/snippet}
        </Popover.Trigger>
        <Popover.Content align="start" class="ui-cron-editor__zone-popover">
          <Command.Root shouldFilter={false} loop label="Search timezones">
            <Command.Input
              bind:value={zoneSearch}
              aria-controls={listId}
              placeholder="Search city or region"
            />
            <Command.List id={listId}>
              {#each zoneGroups as group (group.region)}
                <Command.Group
                  value={group.region}
                  heading={group.region === "Other" ? "UTC" : group.region}
                  forceMount
                >
                  {#each group.zones as zone (zone)}
                    <Command.Item
                      value={zone}
                      data-selected-zone={zone === timezone ? true : undefined}
                      onSelect={() => chooseZone(zone)}
                    >
                      {zone.replace(/_/g, " ")}
                    </Command.Item>
                  {/each}
                </Command.Group>
              {/each}
              {#if !zoneGroups.length}
                <Command.Empty forceMount>No matching timezone.</Command.Empty>
              {/if}
            </Command.List>
          </Command.Root>
        </Popover.Content>
      </Popover.Root>
    </div>
  {/if}
  {#if error || zoneError}
    <p id={errorId} data-ui-part="error" role="alert">
      <CircleAlert aria-hidden="true" />{error || zoneError}
    </p>
  {:else}
    <p data-ui-part="summary">{summary}</p>
    <div data-ui-part="next-runs">
      <span id={`${id}-runs`} data-ui-part="label">Next runs</span>
      <ol aria-labelledby={`${id}-runs`}>
        {#each runs as run (run.getTime())}
          <li>
            <time datetime={run.toISOString()}>{runFormat?.format(run)}</time>
          </li>
        {:else}
          <li>No upcoming runs.</li>
        {/each}
      </ol>
    </div>
  {/if}
</div>
