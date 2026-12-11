export type CronFieldName =
  | "minute"
  | "hour"
  | "dayOfMonth"
  | "month"
  | "dayOfWeek";

interface FieldSpec {
  min: number;
  max: number;
  names?: readonly string[];
  nameBase?: number;
}

const MONTHS = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
] as const;
const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"] as const;

const SPECS: Record<CronFieldName, FieldSpec> = {
  minute: { min: 0, max: 59 },
  hour: { min: 0, max: 23 },
  dayOfMonth: { min: 1, max: 31 },
  month: { min: 1, max: 12, names: MONTHS, nameBase: 1 },
  dayOfWeek: { min: 0, max: 7, names: DAYS, nameBase: 0 },
};
const ORDER: CronFieldName[] = [
  "minute",
  "hour",
  "dayOfMonth",
  "month",
  "dayOfWeek",
];

export interface ParsedCron {
  minute: number[];
  hour: number[];
  dayOfMonth: number[];
  month: number[];
  /** 0-6, Sunday = 0 (7 is folded into 0). */
  dayOfWeek: number[];
  /** Day-of-month field was not `*`. */
  domRestricted: boolean;
  /** Day-of-week field was not `*`. */
  dowRestricted: boolean;
}

export type CronParseResult =
  | { ok: true; cron: ParsedCron }
  | { ok: false; error: string };

function value(token: string, spec: FieldSpec, label: string): number | string {
  const upper = token.toUpperCase();
  if (spec.names) {
    const index = spec.names.indexOf(upper);
    if (index >= 0) return index + (spec.nameBase ?? 0);
  }
  if (!/^\d+$/.test(token)) return `Invalid ${label} value "${token}".`;
  const n = Number(token);
  if (n < spec.min || n > spec.max)
    return `${label} value ${n} is outside ${spec.min}-${spec.max}.`;
  return n;
}

function parseField(text: string, name: CronFieldName): number[] | string {
  const spec = SPECS[name];
  const label =
    name === "dayOfMonth"
      ? "day-of-month"
      : name === "dayOfWeek"
        ? "day-of-week"
        : name;
  const out = new Set<number>();
  for (const part of text.split(",")) {
    if (!part) return `Empty list item in ${label}.`;
    const [range, step, extra] = part.split("/");
    if (extra !== undefined) return `Invalid step in ${label}.`;
    let stepN = 1;
    if (step !== undefined) {
      if (!/^\d+$/.test(step) || Number(step) < 1)
        return `Step in ${label} must be a positive number.`;
      stepN = Number(step);
    }
    let lo: number | string;
    let hi: number | string;
    if (range === "*") {
      lo = spec.min;
      hi = name === "dayOfWeek" ? 6 : spec.max;
    } else if (range!.includes("-")) {
      const [a, b, more] = range!.split("-");
      if (more !== undefined || !a || !b) return `Invalid range in ${label}.`;
      lo = value(a, spec, label);
      hi = value(b, spec, label);
    } else {
      lo = value(range!, spec, label);
      hi = step !== undefined ? spec.max : lo;
    }
    if (typeof lo === "string") return lo;
    if (typeof hi === "string") return hi;
    if (lo > hi) return `Range ${lo}-${hi} in ${label} is reversed.`;
    for (let n = lo; n <= hi; n += stepN)
      out.add(name === "dayOfWeek" && n === 7 ? 0 : n);
  }
  return [...out].sort((a, b) => a - b);
}

/** Parse a standard 5-field cron expression. */
export function parseCron(expression: string): CronParseResult {
  const fields = expression.trim().split(/\s+/).filter(Boolean);
  if (fields.length !== 5)
    return {
      ok: false,
      error: "Use 5 fields: minute hour day-of-month month day-of-week.",
    };
  const parsed: Record<string, number[]> = {};
  for (const [i, name] of ORDER.entries()) {
    const result = parseField(fields[i]!, name);
    if (typeof result === "string") return { ok: false, error: result };
    parsed[name] = result;
  }
  return {
    ok: true,
    cron: {
      minute: parsed.minute!,
      hour: parsed.hour!,
      dayOfMonth: parsed.dayOfMonth!,
      month: parsed.month!,
      dayOfWeek: parsed.dayOfWeek!,
      domRestricted: !fields[2]!.startsWith("*"),
      dowRestricted: !fields[4]!.startsWith("*"),
    },
  };
}

export function cronError(expression: string): string {
  const result = parseCron(expression);
  return result.ok ? "" : result.error;
}

interface Wall {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  weekday: number;
}

const formatters = new Map<string, Intl.DateTimeFormat>();
function formatter(timeZone: string) {
  let f = formatters.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      weekday: "short",
    });
    formatters.set(timeZone, f);
  }
  return f;
}

export function validTimezone(timeZone: string): boolean {
  try {
    formatter(timeZone);
    return true;
  } catch {
    return false;
  }
}

function wall(ms: number, timeZone: string): Wall {
  const parts: Record<string, string> = {};
  for (const p of formatter(timeZone).formatToParts(new Date(ms)))
    parts[p.type] = p.value;
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour: Number(parts.hour) % 24,
    minute: Number(parts.minute),
    weekday: DAYS.indexOf(
      parts.weekday!.toUpperCase().slice(0, 3) as (typeof DAYS)[number],
    ),
  };
}

function dayMatches(c: ParsedCron, w: Wall): boolean {
  const dom = c.dayOfMonth.includes(w.day);
  const dow = c.dayOfWeek.includes(w.weekday);
  if (c.domRestricted && c.dowRestricted) return dom || dow;
  if (c.domRestricted) return dom;
  if (c.dowRestricted) return dow;
  return true;
}

/**
 * Next run instants after `from`, as wall-clock matches in `timeZone`.
 * Steps minute by minute (skipping non-matching hours/days) and is bounded to
 * roughly five years, so impossible schedules (e.g. 30 Feb) return fewer than `count`.
 */
export function nextRuns(
  expression: string,
  from: Date,
  count = 5,
  timeZone = "UTC",
): Date[] {
  const parsed = parseCron(expression);
  if (!parsed.ok || !validTimezone(timeZone)) return [];
  const c = parsed.cron;
  const runs: Date[] = [];
  let ms = Math.floor(from.getTime() / 60_000) * 60_000 + 60_000;
  const limit = ms + 5 * 366 * 86_400_000;
  while (runs.length < count && ms < limit) {
    const w = wall(ms, timeZone);
    if (!c.month.includes(w.month) || !dayMatches(c, w)) {
      ms += (23 - w.hour) * 3_600_000 + (60 - w.minute) * 60_000;
      continue;
    }
    if (!c.hour.includes(w.hour)) {
      ms += (60 - w.minute) * 60_000;
      continue;
    }
    if (c.minute.includes(w.minute)) runs.push(new Date(ms));
    ms += 60_000;
  }
  return runs;
}

export type SimpleCronMode =
  | "minutes"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly";

export interface SimpleCron {
  mode: SimpleCronMode;
  /** Every N minutes (minutes mode). */
  every: number;
  minute: number;
  hour: number;
  /** 0-6, Sunday = 0 (weekly mode). */
  weekdays: number[];
  /** 1-31 (monthly mode). */
  dayOfMonth: number;
}

export const defaultSimpleCron: SimpleCron = {
  mode: "daily",
  every: 15,
  minute: 0,
  hour: 9,
  weekdays: [1, 2, 3, 4, 5],
  dayOfMonth: 1,
};

export function fromSimple(s: SimpleCron): string {
  const m = Math.min(59, Math.max(0, Math.trunc(s.minute)));
  const h = Math.min(23, Math.max(0, Math.trunc(s.hour)));
  switch (s.mode) {
    case "minutes":
      return `*/${Math.min(59, Math.max(1, Math.trunc(s.every)))} * * * *`;
    case "hourly":
      return `${m} * * * *`;
    case "daily":
      return `${m} ${h} * * *`;
    case "weekly": {
      const days = [...new Set(s.weekdays)].sort((a, b) => a - b);
      return `${m} ${h} * * ${days.length ? days.join(",") : "*"}`;
    }
    case "monthly":
      return `${m} ${h} ${Math.min(31, Math.max(1, Math.trunc(s.dayOfMonth)))} * *`;
  }
}

const single = (list: number[]) => (list.length === 1 ? list[0]! : undefined);

/** Map an expression onto the Simple form, or null when it is not representable. */
export function toSimple(expression: string): SimpleCron | null {
  const fields = expression.trim().split(/\s+/);
  if (fields.length !== 5) return null;
  const [fMin, fHour, fDom, fMon, fDow] = fields as [
    string,
    string,
    string,
    string,
    string,
  ];
  const parsed = parseCron(expression);
  if (!parsed.ok || fMon !== "*") return null;
  const c = parsed.cron;
  const base = { ...defaultSimpleCron };
  const everyMatch = /^\*\/(\d+)$/.exec(fMin);
  if (everyMatch && fHour === "*" && fDom === "*" && fDow === "*") {
    const every = Number(everyMatch[1]);
    return every >= 1 && every <= 59 && 60 % every === 0
      ? { ...base, mode: "minutes", every }
      : null;
  }
  const minute = /^\d+$/.test(fMin) ? single(c.minute) : undefined;
  if (minute === undefined) return null;
  if (fHour === "*" && fDom === "*" && fDow === "*")
    return { ...base, mode: "hourly", minute };
  const hour = /^\d+$/.test(fHour) ? single(c.hour) : undefined;
  if (hour === undefined) return null;
  if (fDom === "*" && fDow === "*")
    return { ...base, mode: "daily", minute, hour };
  if (fDom === "*" && /^[\d,]+$/.test(fDow))
    return { ...base, mode: "weekly", minute, hour, weekdays: c.dayOfWeek };
  if (fDow === "*" && /^\d+$/.test(fDom))
    return {
      ...base,
      mode: "monthly",
      minute,
      hour,
      dayOfMonth: single(c.dayOfMonth)!,
    };
  return null;
}

const WEEKDAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const pad = (n: number) => String(n).padStart(2, "0");

/** Human-readable summary, falling back to the raw expression when unrepresentable. */
export function describeCron(expression: string): string {
  const simple = toSimple(expression);
  if (!simple)
    return cronError(expression) ? "" : `Cron schedule ${expression.trim()}`;
  const at = `${pad(simple.hour)}:${pad(simple.minute)}`;
  switch (simple.mode) {
    case "minutes":
      return simple.every === 1
        ? "Every minute"
        : `Every ${simple.every} minutes`;
    case "hourly":
      return `Every hour at minute ${simple.minute}`;
    case "daily":
      return `Every day at ${at}`;
    case "weekly": {
      const days = simple.weekdays;
      if (days.length === 7) return `Every day at ${at}`;
      if (days.join() === "1,2,3,4,5") return `Every weekday at ${at}`;
      return `Every ${days.map((d) => WEEKDAY_NAMES[d]).join(", ")} at ${at}`;
    }
    case "monthly":
      return `On day ${simple.dayOfMonth} of every month at ${at}`;
  }
}
