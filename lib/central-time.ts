// The business runs on US Central time. Staff enter times (e.g. when a text
// reply arrived in RingCentral) as Central wall-clock time; this converts them
// to an exact instant, handling daylight saving time.

const ZONE = "America/Chicago";

function zoneOffsetMs(instant: number): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: ZONE,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(instant));
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const wall = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
  return wall - Math.floor(instant / 1000) * 1000;
}

/** Converts "YYYY-MM-DDTHH:mm" (an <input type="datetime-local"> value) in Central time to a Date. Null if malformed. */
export function centralTimeToDate(local: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(local.trim());
  if (!m) return null;
  const [y, mo, d, h, mi] = m.slice(1).map(Number);
  if (mo < 1 || mo > 12 || d < 1 || d > 31 || h > 23 || mi > 59) return null;
  const wallAsUtc = Date.UTC(y, mo - 1, d, h, mi);
  // Two passes settle the offset correctly on either side of a DST change.
  let instant = wallAsUtc - zoneOffsetMs(wallAsUtc);
  instant = wallAsUtc - zoneOffsetMs(instant);
  const date = new Date(instant);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** Formats a Date as Central wall-clock time for display, e.g. "Nov 19, 2026, 2:05 PM CST". */
export function formatCentral(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: ZONE,
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date) + (isDst(date) ? " CDT" : " CST");
}

function isDst(date: Date): boolean {
  return zoneOffsetMs(date.getTime()) === -5 * 3600 * 1000;
}
