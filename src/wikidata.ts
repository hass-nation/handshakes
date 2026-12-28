import type { Row } from "./people.ts";

const YEAR_PRECISION = 9; // Wikidata: 7 century, 8 decade, 9 year, 10 month, 11 day
const CENTURY_PRECISION = 7;
const MAX_AGE = 122; // Jeanne Calment. Longer lives are legends or typos.

/**
 * Chains seek out long lives, so they seek out legendary ones too. A claimed
 * century before reliable birth records is shown but never used as a link.
 */
const credible = (birth: number, death: number): boolean => birth >= 1800 || death - birth < 100;

const year = (iso: string): number => Number(/^"?(-?\d+)-/.exec(iso)?.[1] ?? NaN);
const text = (literal: string): string =>
  literal.replace(/^"/, "").replace(/"@(en|mul)$/, "").replace(/\\(["\\])/g, "$1");

/**
 * Turn query results into one row per person, most widely covered first.
 *
 * Someone with disputed dates has several result rows. We keep the latest birth
 * and the earliest death, so a chain never relies on the generous reading.
 */
export function parsePeople(tsv: string): Row[] {
  const people = new Map<string, Row>();
  for (const line of tsv.split(/\r?\n/).slice(1)) {
    const [uri, links, name, about, b, bp, d, dp] = line.split("\t");
    if (!uri || !name || !b || !d) continue;
    const id = uri.slice(uri.lastIndexOf("/") + 1, -1);
    const [birth, death] = [year(b), year(d)];
    const precision = Math.min(Number(bp), Number(dp));
    if (Number.isNaN(birth) || Number.isNaN(death) || precision < CENTURY_PRECISION) continue;
    const exact = precision >= YEAR_PRECISION ? 1 : 0;

    const known = people.get(id);
    if (known) {
      known[3] = Math.max(known[3], birth);
      known[4] = Math.min(known[4], death);
      known[6] = known[6] && exact;
    } else {
      people.set(id, [id, text(name), text(about ?? ""), birth, death, Number(links), exact]);
    }
  }
  return [...people.values()]
    .filter(([, , , birth, death]) => death >= birth && death - birth <= MAX_AGE)
    .map((row) => (credible(row[3], row[4]) ? row : (row.with(6, 0) as Row)))
    .sort((a, b) => b[5] - a[5] || (a[0] < b[0] ? -1 : 1));
}
