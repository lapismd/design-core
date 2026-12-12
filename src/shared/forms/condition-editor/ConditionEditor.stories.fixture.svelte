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
{:else}
  <ConditionEditor
    bind:value
    onchange={() => (changes += 1)}
    {scope}
    {disabled}
    {...withValidate ? { validate, validateDelay: 20 } : {}}
    {...withTest ? { test, sampleSchema } : {}}
  />
{/if}
<dl class="fixture-output" aria-label="Story output">
  <div class="fixture-output__block">
    <dt>{list ? "when" : "expression"}</dt>
    {#if list}
      <dd><pre data-testid="values">{JSON.stringify(values, null, 2)}</pre></dd>
    {:else}
      <dd><pre data-testid="value">{value}</pre></dd>
    {/if}
  </div>
  <div class="fixture-output__stat">
    <dt>Changes</dt>
    <dd data-testid="changes">{changes}</dd>
  </div>
  <div class="fixture-output__stat">
    <dt>Validations</dt>
    <dd data-testid="validations">{validations}</dd>
  </div>
</dl>

<style>
  .fixture-output {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin: 1rem 0 0;
    font-size: 0.8125rem;
  }
  .fixture-output > div {
    padding: 0.5rem 0.75rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--muted);
  }
  .fixture-output__block {
    flex: 1 1 100%;
  }
  .fixture-output dt {
    margin-bottom: 0.25rem;
    color: var(--muted-foreground);
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  .fixture-output dd {
    margin: 0;
  }
  .fixture-output pre {
    margin: 0;
    font-family: var(--font-mono, ui-monospace, monospace);
    white-space: pre-wrap;
    word-break: break-word;
  }
</style>
