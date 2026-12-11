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

<div style="max-width:36rem;padding:1rem;background:#fff;color:#111">
  <CronEditor
    id="schedule"
    label="Schedule"
    description="When the workflow runs"
    bind:value
    bind:timezone
    {disabled}
    now={new Date("2026-01-05T08:00:00Z")}
  />
  <p style="margin:0.75rem 0 0;font-size:0.75rem;color:var(--muted-foreground)">
    Bound value: <code data-testid="cron-value">{value}</code>
  </p>
</div>
