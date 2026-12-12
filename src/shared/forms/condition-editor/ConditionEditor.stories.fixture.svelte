<script lang="ts">
  import ConditionEditor from "./ConditionEditor.svelte";
  import ConditionList from "./ConditionList.svelte";
  import type { ConditionScopeNode } from "./condition-language.js";
  import type {
    ConditionTestResult,
    ConditionValidateResult,
  } from "./condition-types.js";

  let {
    initial = "",
    list = false,
    initialList = [],
    withValidate = false,
    withTest = false,
    disabled = false,
  }: {
    initial?: string;
    list?: boolean;
    initialList?: string[];
    withValidate?: boolean;
    withTest?: boolean;
    disabled?: boolean;
  } = $props();

  let value = $state("");
  let values = $state<string[]>([]);
  let changes = $state(0);
  let validations = $state(0);
  $effect.pre(() => {
    value = initial;
    values = [...initialList];
  });

  const scope: ConditionScopeNode[] = [
    {
      name: "event",
      type: "object",
      description: "The event that started the run",
      children: [
        { name: "kind", type: "string", description: "Event kind" },
        {
          name: "payload",
          type: "object",
          description: "Declared event fields",
          children: [
            { name: "path", type: "string", description: "Changed file path" },
            { name: "size", type: "number", description: "File size in bytes" },
          ],
        },
      ],
    },
    { name: "vault", type: "object", description: "The active vault" },
  ];

  async function validate(source: string): Promise<ConditionValidateResult> {
    validations += 1;
    await new Promise((resolve) => setTimeout(resolve, 40));
    return source.includes("event.nope")
      ? {
          ok: false,
          message: "Server: unknown field 'nope'",
          from: source.indexOf("event.nope"),
          to: source.indexOf("event.nope") + 4,
        }
      : { ok: true };
  }

  async function test(
    source: string,
    sample: unknown,
  ): Promise<ConditionTestResult> {
    await new Promise((resolve) => setTimeout(resolve, 20));
    if (source.includes("boom"))
      return { ok: false, message: "evaluation failed" };
    const kind = (sample as { event?: { kind?: string } })?.event?.kind;
    return {
      ok: true,
      value: source.includes('"push"') ? kind === "push" : true,
    };
  }

  const sampleSchema = {
    "event.kind": { type: "string" },
    "event.payload.size": { type: "number" },
  };
</script>

{#if list}
  <ConditionList
    bind:value={values}
    onchange={() => (changes += 1)}
    {scope}
    {disabled}
  />
  <span data-testid="values">{JSON.stringify(values)}</span>
{:else}
  <ConditionEditor
    bind:value
    onchange={() => (changes += 1)}
    {scope}
    {disabled}
    {...withValidate ? { validate, validateDelay: 20 } : {}}
    {...withTest ? { test, sampleSchema } : {}}
  />
  <span data-testid="value">{value}</span>
{/if}
<span data-testid="changes">{changes}</span>
<span data-testid="validations">{validations}</span>
