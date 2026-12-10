/**
 * Near-duplicate detection for page text and drafts: Jaccard similarity of 5-word shingles.
 * 1 = identical wording, 0 = no shared five-word run. Pure, unit-tested.
 */
export function shingles(text: string, size = 5): Set<string> {
  const words = text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
  const out = new Set<string>();
  for (let i = 0; i + size <= words.length; i++) out.add(words.slice(i, i + size).join(" "));
  return out;
}

export function similarity(a: string, b: string, size = 5): number {
  const A = shingles(a, size);
  const B = shingles(b, size);
  if (A.size === 0 || B.size === 0) return 0;
  let shared = 0;
  for (const s of A) if (B.has(s)) shared++;
  return shared / (A.size + B.size - shared);
}

/** Pairs of items whose text is at least `threshold` similar, most similar first. */
export function nearDuplicates<T extends { id: string; text: string }>(items: T[], threshold = 0.6): { a: string; b: string; score: number }[] {
  const sets = items.map((i) => ({ id: i.id, s: shingles(i.text) }));
  const pairs: { a: string; b: string; score: number }[] = [];
  for (let i = 0; i < sets.length; i++) {
    for (let j = i + 1; j < sets.length; j++) {
      const A = sets[i].s, B = sets[j].s;
      if (A.size === 0 || B.size === 0) continue;
      let shared = 0;
      for (const x of A) if (B.has(x)) shared++;
      const score = shared / (A.size + B.size - shared);
      if (score >= threshold) pairs.push({ a: sets[i].id, b: sets[j].id, score: Math.round(score * 100) / 100 });
    }
  }
  return pairs.sort((x, y) => y.score - x.score);
}
