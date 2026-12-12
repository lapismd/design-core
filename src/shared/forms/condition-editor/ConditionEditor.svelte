<script lang="ts">
  import { untrack } from "svelte";
  import SearchFilterInput from "../../filter/search-filter-bar/SearchFilterInput.svelte";
  import { Button } from "../../shadcn/button/index.js";
  import { Textarea } from "../../shadcn/textarea/index.js";
  import {
    diagnoseCondition,
    sampleFromSchema,
    type ConditionDiagnostic,
    type ConditionSampleSchema,
    type ConditionScopeNode,
  } from "./condition-language.js";
  import { createConditionExtension } from "./condition-extension.js";
  import "./condition-editor.css";
  import type {
    ConditionTestResult,
    ConditionValidateResult,
  } from "./condition-types.js";

  type TestOutcome =
    | { kind: "true" | "false" }
    | { kind: "error"; message: string };

  let {
    value = $bindable(""),
    onchange,
    scope,
    roots,
    validate,
    validateDelay = 350,
    test,
    sample,
    sampleSchema,
    disabled = false,
    placeholder = 'event.payload.path == "notes/inbox.md"',
    id,
    ariaLabel = "Condition",
  }: {
    /** The condition source. */
    value?: string;
    /** Called with the full source after every user edit. */
    onchange?: (value: string) => void;
    /** Readable names (for example `event.payload.*`) used for completion and hover. */
    scope?: readonly ConditionScopeNode[];
    /** Identifier roots; defaults to event, vault, run and steps. */
    roots?: readonly string[];
    /** Host-owned check, debounced; absent means the state stays Unchecked. */
    validate?: (source: string) => Promise<ConditionValidateResult>;
    /** Debounce before `validate` runs, in milliseconds. */
    validateDelay?: number;
    /** Host evaluation against a sample; adds the Test panel. */
    test?: (source: string, sample: unknown) => Promise<ConditionTestResult>;
    /** Initial sample for the Test panel (object or JSON text). */
    sample?: unknown;
    /** Generates the default sample JSON when `sample` is absent. */
    sampleSchema?: ConditionSampleSchema;
    disabled?: boolean;
    placeholder?: string;
    id?: string;
    ariaLabel?: string;
  } = $props();

  const generatedId = $props.id();
  const baseId = $derived(id ?? `condition-${generatedId}`);

  const localDiagnostics = $derived(
    diagnoseCondition(value, roots ? { roots } : {}),
  );
  const conditionExtension = $derived(
    createConditionExtension({
      ...(scope ? { scope } : {}),
      ...(roots ? { roots } : {}),
    }),
  );

  let checked = $state<{
    source: string;
    diagnostic: ConditionDiagnostic | null;
  } | null>(null);
  let sequence = 0;

  const status = $derived.by<"unchecked" | "checking" | "valid" | "invalid">(
    () => {
      if (localDiagnostics.length > 0) return "invalid";
      if (!validate || value.trim() === "") return "unchecked";
      if (checked?.source === value)
        return checked.diagnostic ? "invalid" : "valid";
      return "checking";
    },
  );
  const statusLabel = $derived(
    {
      unchecked: "Unchecked",
      checking: "Checking…",
      valid: "Valid",
      invalid: "Invalid",
    }[status],
  );
  const hostDiagnostic = $derived(
    checked?.source === value ? checked.diagnostic : null,
  );
  const errorMessage = $derived(
    localDiagnostics[0]?.message ?? hostDiagnostic?.message ?? null,
  );

  $effect(() => {
    const source = value;
    const check = validate;
    const blocked =
      disabled || localDiagnostics.length > 0 || source.trim() === "";
    const token = ++sequence;
    if (!check || blocked) return;
    const timer = setTimeout(async () => {
      let diagnostic: ConditionDiagnostic | null = null;
      try {
        const result = await check(source);
        if (!result.ok) {
          const from = Math.min(result.from ?? 0, source.length);
          diagnostic = {
            from,
            to:
              Math.min(result.to ?? source.length, source.length) ||
              source.length,
            message: result.message,
            severity: "error",
          };
        }
      } catch (cause) {
        diagnostic = {
          from: 0,
          to: source.length,
          message: cause instanceof Error ? cause.message : "Validation failed",
          severity: "error",
        };
      }
      if (token === sequence) checked = { source, diagnostic };
    }, validateDelay);
    return () => clearTimeout(timer);
  });

  $effect(() => {
    const extension = conditionExtension;
    const diagnostics = hostDiagnostic ? [hostDiagnostic] : [];
    queueMicrotask(() => extension.setHostDiagnostics(diagnostics));
  });

  function handleChange(next: string) {
    if (disabled) return;
    value = next;
    onchange?.(next);
  }

  let sampleText = $state(
    untrack(() =>
      sample === undefined
        ? sampleFromSchema(sampleSchema)
        : typeof sample === "string"
          ? sample
          : JSON.stringify(sample, null, 2),
    ),
  );
  let sampleEdited = false;
  $effect(() => {
    const generated = sampleFromSchema(sampleSchema);
    if (sample === undefined && !untrack(() => sampleEdited)) {
      sampleText = generated;
    }
  });

  let outcome = $state<TestOutcome | null>(null);
  let running = $state(false);
  let testToken = 0;
  let sampleError = $state<string | null>(null);

  $effect(() => {
    void value;
    void sampleText;
    testToken++;
    outcome = null;
    running = false;
  });

  async function runTest() {
    if (!test || disabled) return;
    let parsed: unknown;
    try {
      parsed = JSON.parse(sampleText);
      sampleError = null;
    } catch (cause) {
      sampleError = `Sample is not valid JSON: ${cause instanceof Error ? cause.message : "parse error"}`;
      outcome = { kind: "error", message: sampleError };
      return;
    }
    const token = ++testToken;
    running = true;
    let next: TestOutcome;
    try {
      const result = await test(value, parsed);
      next = !result.ok
        ? { kind: "error", message: result.message }
        : typeof result.value === "boolean"
          ? { kind: result.value ? "true" : "false" }
          : {
              kind: "error",
              message: "Condition did not produce true or false",
            };
    } catch (cause) {
      next = {
        kind: "error",
        message: cause instanceof Error ? cause.message : "Test failed",
      };
    }
    if (token !== testToken) return;
    running = false;
    outcome = next;
  }

  const outcomeLabel = $derived.by(() => {
    if (!outcome) return "";
    if (outcome.kind === "error") return `Error: ${outcome.message}`;
    return outcome.kind === "true" ? "True" : "False";
  });
  const canTest = $derived(
    !disabled &&
      !running &&
      localDiagnostics.length === 0 &&
      value.trim() !== "",
  );
</script>

<div
  class="ui-condition-editor"
  data-ui-component="condition-editor"
  data-state={status}
  data-disabled={disabled ? "" : undefined}
>
  <div data-ui-part="input">
    <SearchFilterInput
      {value}
      inputMode="custom"
      density="compact"
      showSearchIcon={false}
      showClearButton={false}
      {disabled}
      {placeholder}
      {ariaLabel}
      inputId={`${baseId}-input`}
      error={errorMessage}
      errorId={`${baseId}-error`}
      editorExtensions={[conditionExtension.extension]}
      onValueChange={handleChange}
    />
  </div>
  <p data-ui-part="status" data-state={status} role="status">
    <span data-ui-part="status-dot" aria-hidden="true"></span>{statusLabel}
  </p>
  {#if test}
    <section data-ui-part="test" aria-labelledby={`${baseId}-test-title`}>
      <p data-ui-part="test-title" id={`${baseId}-test-title`}>Test</p>
      <label data-ui-part="sample-label" for={`${baseId}-sample`}
        >Sample JSON</label
      >
      <Textarea
        id={`${baseId}-sample`}
        data-ui-part="sample"
        rows={5}
        spellcheck={false}
        {disabled}
        aria-invalid={sampleError ? "true" : undefined}
        bind:value={sampleText}
        oninput={() => {
          sampleEdited = true;
          sampleError = null;
        }}
      />
      <div data-ui-part="test-actions">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!canTest}
          onclick={runTest}>{running ? "Testing…" : "Run test"}</Button
        >
        <div
          data-ui-part="result"
          data-result={outcome?.kind}
          role="status"
          aria-label="Test result"
        >
          {outcomeLabel}
        </div>
      </div>
    </section>
  {/if}
</div>
