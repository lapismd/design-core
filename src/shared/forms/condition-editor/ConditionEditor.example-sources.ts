export const Basic = `<script lang="ts">
 import { ConditionEditor } from "@lapismd/design-core/forms/condition-editor";
 let value = $state('event.payload.path == "notes/inbox.md"');
 const scope = [
  { name: "event", type: "object", children: [
   { name: "payload", type: "object", children: [
    { name: "path", type: "string", description: "Changed file path" },
   ] },
  ] },
 ];
</script>
<ConditionEditor bind:value {scope} ariaLabel="Run when" />`;

export const Hosted = `<script lang="ts">
 import { ConditionEditor } from "@lapismd/design-core/forms/condition-editor";
 let value = $state('event.kind == "push"');
 // Host-owned checks: wire these to your server.
 const validate = async (source: string) => ({ ok: true as const });
 const test = async (source: string, sample: unknown) => ({ ok: true as const, value: true });
</script>
<ConditionEditor
 bind:value
 {validate}
 {test}
 sampleSchema={{ "event.kind": { type: "string" } }}
/>`;

export const List = `<script lang="ts">
 import { ConditionList } from "@lapismd/design-core/forms/condition-editor";
 let when = $state(['event.kind == "push"', "exists(event.payload.path)"]);
</script>
<ConditionList bind:value={when} addLabel="Add condition" />`;
