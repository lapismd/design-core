export const Basic = `<script lang="ts">
 import { CronEditor } from "@lapismd/design-core/forms/cron-editor";
 let value = $state("0 9 * * 1,2,3,4,5");
 let timezone = $state("Europe/London");
</script>
<CronEditor id="schedule" label="Schedule" bind:value bind:timezone />`;
