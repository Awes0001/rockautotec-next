/**
 * Round-robin interleave by a key (e.g. part type), keeping each group's internal order.
 * Used for unfiltered catalog views so a page shows a mix of part types instead of ten
 * listings of the same part in a row.
 */
export function interleaveBy<T>(items: T[], key: (item: T) => string): T[] {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const k = key(item);
    const g = groups.get(k);
    if (g) g.push(item);
    else groups.set(k, [item]);
  }
  const queues = [...groups.values()];
  const out: T[] = [];
  for (let i = 0; out.length < items.length; i++) {
    for (const q of queues) if (i < q.length) out.push(q[i]);
  }
  return out;
}
