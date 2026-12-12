/** Result of the host-owned check of a condition source. */
export type ConditionValidateResult =
  | { ok: true; value?: unknown }
  | { ok: false; message: string; from?: number; to?: number };

/** Result of evaluating a condition against a sample. */
export type ConditionTestResult =
  | { ok: true; value: unknown }
  | { ok: false; message: string };
