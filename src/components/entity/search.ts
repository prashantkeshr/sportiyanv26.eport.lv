import type { SearchEntry } from '../../data/loader';

export const normalize = (v: string) =>
  v.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/** Edit distance with adjacent transposition, abandoned once it exceeds `max`. */
function distance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let older: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      let v = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, older[j - 2] + 1);
      row.push(v);
    }
    if (Math.min(...row) > max) return max + 1;
    older = prev;
    prev = row;
  }
  return prev[b.length];
}

function wordScore(token: string, word: string): number {
  if (word === token) return 10;
  if (word.startsWith(token)) return 8;
  if (token.length >= 3 && word.includes(token)) return 5;
  const max = token.length >= 7 ? 2 : token.length >= 4 ? 1 : 0;
  if (!max) return 0;
  // Whole-word typos rank above typos in a partially typed word.
  const whole = distance(token, word, max);
  if (whole <= max) return 4 - whole;
  return distance(token, word.slice(0, token.length), max) <= max ? 1 : 0;
}

/** Every query word must match the label or a tag; label matches weigh more. */
export function search(entries: SearchEntry[], query: string): SearchEntry[] {
  const q = normalize(query);
  if (!q) return [];
  const tokens = q.split(' ');
  const scored: { entry: SearchEntry; score: number }[] = [];
  for (const entry of entries) {
    const label = normalize(entry.label);
    const labelWords = label.split(' ');
    const tagWords = entry.tags.filter(Boolean).flatMap(t => normalize(t).split(' '));
    let score = 0;
    const matched = tokens.every(token => {
      const best = Math.max(
        0,
        ...labelWords.map(w => wordScore(token, w) * 3),
        ...tagWords.map(w => wordScore(token, w)),
      );
      score += best;
      return best > 0;
    });
    if (!matched) continue;
    if (label === q) score += 100;
    else if (label.startsWith(q)) score += 40;
    scored.push({ entry, score });
  }
  return scored.sort((a, b) => b.score - a.score || a.entry.label.length - b.entry.label.length || a.entry.label.localeCompare(b.entry.label)).map(x => x.entry);
}
