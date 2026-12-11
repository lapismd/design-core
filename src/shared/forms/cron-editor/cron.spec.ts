import { describe, expect, it } from "vitest";
import {
  cronError,
  describeCron,
  fromSimple,
  nextRuns,
  parseCron,
  toSimple,
  validTimezone,
} from "./cron";

const at = (iso: string) => new Date(iso);

describe("cron parsing", () => {
  it("parses lists, ranges, steps, names and Sunday as 7", () => {
    const r = parseCron("0,30 9-17/4 1 JAN-MAR/2 SUN,7");
    expect(r.ok && r.cron.minute).toEqual([0, 30]);
    expect(r.ok && r.cron.hour).toEqual([9, 13, 17]);
    expect(r.ok && r.cron.month).toEqual([1, 3]);
    expect(r.ok && r.cron.dayOfWeek).toEqual([0]);
  });
  it("reports readable errors", () => {
    expect(cronError("* * * *")).toMatch(/5 fields/);
    expect(cronError("60 * * * *")).toMatch(/outside 0-59/);
    expect(cronError("*/0 * * * *")).toMatch(/positive/);
    expect(cronError("5-1 * * * *")).toMatch(/reversed/);
    expect(cronError("a * * * *")).toMatch(/Invalid/);
    expect(cronError("*/15 * * * *")).toBe("");
  });
});

describe("cron next runs", () => {
  it("computes daily runs in UTC", () => {
    expect(nextRuns("30 9 * * *", at("2026-01-01T10:00:00Z"), 2)).toEqual([
      at("2026-01-02T09:30:00Z"),
      at("2026-01-03T09:30:00Z"),
    ]);
  });
  it("honours the timezone wall clock", () => {
    // 09:00 in New York (UTC-5 in January).
    expect(
      nextRuns("0 9 * * *", at("2026-01-01T00:00:00Z"), 1, "America/New_York"),
    ).toEqual([at("2026-01-01T14:00:00Z")]);
  });
  it("uses OR semantics when day-of-month and day-of-week are both restricted", () => {
    // 2026-01-01 is a Thursday; Mondays are the 5th and 12th.
    const runs = nextRuns("0 0 1,15 * 1", at("2025-12-31T00:00:00Z"), 4);
    expect(runs.map((d) => d.toISOString().slice(0, 10))).toEqual([
      "2026-01-01",
      "2026-01-05",
      "2026-01-12",
      "2026-01-15",
    ]);
  });
  it("returns nothing for impossible or invalid schedules", () => {
    expect(nextRuns("0 0 30 2 *", at("2026-01-01T00:00:00Z"))).toEqual([]);
    expect(nextRuns("nope", at("2026-01-01T00:00:00Z"))).toEqual([]);
    expect(
      nextRuns("0 0 * * *", at("2026-01-01T00:00:00Z"), 1, "Not/AZone"),
    ).toEqual([]);
    expect(validTimezone("Europe/London")).toBe(true);
  });
});

describe("simple cron mapping", () => {
  it("round trips every simple mode", () => {
    for (const expr of [
      "*/15 * * * *",
      "5 * * * *",
      "30 9 * * *",
      "0 8 * * 1,3,5",
      "0 6 15 * *",
    ]) {
      const s = toSimple(expr)!;
      expect(s, expr).not.toBeNull();
      expect(fromSimple(s)).toBe(expr);
    }
  });
  it("opens weekday schedules written as ranges, names, lists or 7 as weekly", () => {
    for (const dow of [
      "1-5",
      "MON-FRI",
      "1,2,3,4,5",
      "1-5/1",
      "mon,tue,wed,thu,fri",
    ]) {
      const expr = `0 9 * * ${dow}`;
      const s = toSimple(expr);
      expect(s, expr).toMatchObject({
        mode: "weekly",
        hour: 9,
        minute: 0,
        weekdays: [1, 2, 3, 4, 5],
      });
      expect(describeCron(expr), expr).toBe("Every weekday at 09:00");
    }
    expect(toSimple("30 8 * * 7,6")?.weekdays).toEqual([0, 6]);
  });
  it("keeps ranges and steps in hours or minutes unrepresentable", () => {
    for (const expr of [
      "0 9-17 * * 1-5",
      "0-30 9 * * 1-5",
      "*/10 9 * * 1-5",
      "0 */2 * * 1-5",
    ])
      expect(toSimple(expr), expr).toBeNull();
  });
  it("returns null when not representable", () => {
    for (const expr of [
      "*/7 * * * *",
      "0 9-17 * * *",
      "0 0 1 6 *",
      "0 0 1 * 1",
      "bad",
    ])
      expect(toSimple(expr), expr).toBeNull();
  });
  it("describes schedules", () => {
    expect(describeCron("*/5 * * * *")).toBe("Every 5 minutes");
    expect(describeCron("0 9 * * 1,2,3,4,5")).toBe("Every weekday at 09:00");
    expect(describeCron("0 9-17 * * *")).toBe("Cron schedule 0 9-17 * * *");
    expect(describeCron("nope")).toBe("");
  });
});
