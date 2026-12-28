import type { Person } from "./people.ts";

/** Fewest hops wins; among equals, the more widely known people. */
interface Route {
  readonly hops: number;
  readonly fame: number;
  readonly person: Person | null; // null is you
  readonly via: Route | null;
}

const better = (a: Route, b: Route | undefined): boolean =>
  !b || a.hops < b.hops || (a.hops === b.hops && a.fame > b.fame);

/**
 * Finds, for everyone at once, the shortest chain of overlapping lives back
 * from someone born in `born`.
 *
 * Two people can be linked if the younger was at least `age` when the elder
 * died: elder.birth <= younger.birth <= elder.death - age. Going through people
 * from youngest to oldest makes the left half true of everyone already seen.
 * The right half is a prefix of the birth years, so a Fenwick tree holding
 * prefix minima answers it in O(log n).
 */
export function findChains(people: readonly Person[], born: number, age: number): Map<string, Person[]> {
  // Within a birth year the longest life goes first, since others may link through it.
  const order = people
    .filter((p) => p.exact && p.birth <= born)
    .sort((a, b) => b.birth - a.birth || b.death - a.death);
  const first = order.at(-1)?.birth ?? born;
  const tree = new Array<Route | undefined>(born - first + 2);

  const add = (birth: number, r: Route) => {
    for (let i = birth - first + 1; i < tree.length; i += i & -i) if (better(r, tree[i])) tree[i] = r;
  };
  const query = (latestBirth: number): Route | undefined => {
    let best: Route | undefined;
    for (let i = Math.min(latestBirth, born) - first + 1; i > 0; i -= i & -i) {
      const r = tree[i];
      if (r && better(r, best)) best = r;
    }
    return best;
  };

  add(born, { hops: 0, fame: 0, person: null, via: null });
  const routes = new Map<string, Route>();
  for (const p of order) {
    const via = query(p.death - age);
    if (!via) continue;
    const route = { hops: via.hops + 1, fame: via.fame + Math.log(p.links), person: p, via };
    routes.set(p.id, route);
    add(p.birth, route);
  }

  return new Map(
    [...routes].map(([id, route]) => {
      const chain: Person[] = [];
      for (let r: Route | null = route; r?.person; r = r.via) chain.push(r.person);
      return [id, chain.reverse()]; // from the person you could have met, back to the target
    }),
  );
}
