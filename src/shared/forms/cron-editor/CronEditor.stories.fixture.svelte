<script lang="ts">
  import CronEditor from "./CronEditor.svelte";
  let {
    initial = "0 9 * * 1,2,3,4,5",
    disabled = false,
  }: { initial?: string; disabled?: boolean } = $props();
  // svelte-ignore state_referenced_locally
  let value = $state(initial);
  let timezone = $state("UTC");
</script>

<div style="max-width:36rem">
  <CronEditor
    id="schedule"
    label="Schedule"
    description="When the workflow runs"
    bind:value
    bind:timezone
    {disabled}
    now={new Date("2026-01-05T08:00:00Z")}
  />
  <p data-testid="cron-value">{value}</p>
</div>
