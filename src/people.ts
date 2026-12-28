export interface Person {
  /** Wikidata id. */
  readonly id: string;
  readonly name: string;
  readonly about: string;
  /** Astronomical years: 1 BCE is 0, 44 BCE is -43. */
  readonly birth: number;
  readonly death: number;
  /** Number of Wikipedia languages and sister projects with a page on them. */
  readonly links: number;
  /** False if either date is only known to the decade or century, or is not credible. */
  readonly exact: boolean;
}

/** One row of people.json, kept as an array to save space. */
export type Row = [id: string, name: string, about: string, birth: number, death: number, links: number, exact: 0 | 1];

export const fromRow = ([id, name, about, birth, death, links, exact]: Row): Person => ({
  id, name, about, birth, death, links, exact: exact === 1,
});

export const showYear = (y: number): string => (y <= 0 ? `${1 - y} BCE` : String(y));

export function showLife(p: Pick<Person, "birth" | "death" | "exact">): string {
  const about = p.exact ? "" : "about ";
  if (p.birth <= 0 && p.death <= 0) return `${about}${1 - p.birth}–${1 - p.death} BCE`;
  if (p.birth <= 0) return `${about}${1 - p.birth} BCE–${p.death} CE`;
  return `${about}${p.birth}–${p.death}`;
}
