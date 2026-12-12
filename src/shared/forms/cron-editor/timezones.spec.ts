import { describe, expect, it } from "vitest";
import {
  filterTimezones,
  groupTimezones,
  listTimezones,
  timezoneOffset,
} from "./timezones";

describe("timezone helpers", () => {
  const zones = [
    "UTC",
    "America/New_York",
    "Europe/London",
    "Europe/Lisbon",
    "Asia/Tokyo",
  ];
  it("lists UTC first plus runtime zones", () => {
    const list = listTimezones();
    expect(list[0]).toBe("UTC");
    expect(list).toContain("Europe/London");
    expect(new Set(list).size).toBe(list.length);
  });
  it("filters case-insensitively, treating underscores as spaces", () => {
    expect(filterTimezones(zones, "LONDON")).toEqual(["Europe/London"]);
    expect(filterTimezones(zones, "new york")).toEqual(["America/New_York"]);
    expect(filterTimezones(zones, "europe lis")).toEqual(["Europe/Lisbon"]);
    expect(filterTimezones(zones, "europe/")).toEqual([
      "Europe/London",
      "Europe/Lisbon",
    ]);
    expect(filterTimezones(zones, "  ")).toEqual(zones);
    expect(filterTimezones(zones, "zzz")).toEqual([]);
  });
  it("groups by region in input order", () => {
    expect(
      groupTimezones(zones).map((g) => [g.region, g.zones.length]),
    ).toEqual([
      ["Other", 1],
      ["America", 1],
      ["Europe", 2],
      ["Asia", 1],
    ]);
  });
  it("formats offsets", () => {
    expect(timezoneOffset("UTC", new Date("2026-01-01T00:00:00Z"))).toBe(
      "UTC+00:00",
    );
    expect(
      timezoneOffset("America/New_York", new Date("2026-01-01T00:00:00Z")),
    ).toBe("UTC-05:00");
    expect(timezoneOffset("Nope/Zone", new Date())).toBe("");
  });
});
