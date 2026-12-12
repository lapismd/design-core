export interface TimezoneGroup {
  region: string;
  zones: string[];
}

/** IANA zones from the runtime plus UTC, sorted with UTC first. */
export function listTimezones(): string[] {
  let zones: string[] = [];
  try {
    zones =
      (
        Intl as unknown as { supportedValuesOf?: (key: string) => string[] }
      ).supportedValuesOf?.("timeZone") ?? [];
  } catch {
    zones = [];
  }
  const set = new Set(zones);
  set.delete("UTC");
  return ["UTC", ...[...set].sort((a, b) => a.localeCompare(b))];
}

const normalize = (text: string) => text.toLowerCase().replace(/_/g, " ");

/** Case-insensitive match on region/city; underscores count as spaces. */
export function filterTimezones(
  zones: readonly string[],
  query: string,
): string[] {
  const terms = normalize(query)
    .split(/[\s/]+/)
    .filter(Boolean);
  if (!terms.length) return [...zones];
  return zones.filter((zone) => {
    const haystack = normalize(zone);
    return terms.every((term) => haystack.includes(term));
  });
}

/** Group by IANA region (the part before the first slash); UTC stands alone. */
export function groupTimezones(zones: readonly string[]): TimezoneGroup[] {
  const groups = new Map<string, string[]>();
  for (const zone of zones) {
    const region = zone.includes("/")
      ? zone.slice(0, zone.indexOf("/"))
      : "Other";
    groups.set(region, [...(groups.get(region) ?? []), zone]);
  }
  return [...groups].map(([region, list]) => ({ region, zones: list }));
}

/** `UTC+01:00` style offset for a zone at an instant; empty when unknown. */
export function timezoneOffset(zone: string, at: Date): string {
  try {
    const part = new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      timeZoneName: "longOffset",
    })
      .formatToParts(at)
      .find((p) => p.type === "timeZoneName")?.value;
    if (!part) return "";
    return part === "GMT" ? "UTC+00:00" : part.replace("GMT", "UTC");
  } catch {
    return "";
  }
}
