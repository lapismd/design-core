<script lang="ts">
  import CronEditor from "./CronEditor.svelte";
  let {
    initial = "0 9 * * 1,2,3,4,5",
    disabled = false,
    narrow = false,
    header = false,
  }: {
    initial?: string;
    disabled?: boolean;
    narrow?: boolean;
    header?: boolean;
  } = $props();
  // svelte-ignore state_referenced_locally
  let value = $state(initial);
  let timezone = $state("UTC");
</script>

<div
  style={`max-width:${narrow ? "260px" : "36rem"};padding:${narrow ? "0" : "1rem"};background:#fff;color:#111`}
>
  <CronEditor
    id="schedule"
    label={header ? "Schedule" : undefined}
    description={header ? "When the workflow runs" : undefined}
    bind:value
    bind:timezone
    {disabled}
    now={new Date("2026-01-05T08:00:00Z")}
  />
  <p
    style="margin:0;padding:0.25rem 0.5rem 0.5rem;font-size:0.75rem;color:var(--muted-foreground)"
  >
    Bound value: <code data-testid="cron-value">{value}</code>
  </p>
</div>
