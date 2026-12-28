import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { findChains } from "../src/chain.ts";
import { layout } from "../src/layout.ts";
import { fromRow, showLife } from "../src/people.ts";
import type { Person, Row } from "../src/people.ts";
import { parsePeople } from "../src/wikidata.ts";

const rows = JSON.parse(readFileSync("data/people.json", "utf8")) as Row[];
const people = rows.map(fromRow);
const life = (id: string, birth: number, death: number, links = 50, exact = true): Person => ({
  id, name: id, about: "", birth, death, links, exact,
});

const linked = (elder: Person, youngerBirth: number, age: number) =>
  elder.birth <= youngerBirth && youngerBirth + age <= elder.death;

/** Plain breadth-first search, to check the fast version against. */
function bfs(all: readonly Person[], born: number, age: number): Map<string, number> {
  const hops = new Map<string, number>();
  let births = [born];
  for (let h = 1; births.length; h++) {
    const found = all.filter((p) => p.exact && !hops.has(p.id) && births.some((b) => linked(p, b, age)));
    for (const p of found) hops.set(p.id, h);
    births = [...new Set(found.map((p) => p.birth))];
  }
  return hops;
}

test("chains are as short as breadth-first search finds, for everyone", () => {
  for (const [born, age] of [[2000, 10], [1960, 0], [1500, 20]] as const) {
    const chains = findChains(people, born, age);
    const expected = bfs(people, born, age);
    assert.equal(chains.size, expected.size);
    for (const [id, chain] of chains) assert.equal(chain.length, expected.get(id));
  }
});

test("every link in every chain is a real overlap", () => {
  for (const chain of findChains(people, 2000, 10).values()) {
    let younger = 2000;
    for (const p of chain) {
      assert.ok(linked(p, younger, 10), p.name);
      younger = p.birth;
    }
  }
});

test("equally short chains prefer better-known people", () => {
  const all = [life("Q1", 1920, 1990, 40), life("Q2", 1921, 1990, 200), life("Q3", 1850, 1935)];
  assert.deepEqual(findChains(all, 1970, 10).get("Q3")!.map((p) => p.id), ["Q2", "Q3"]);
});

test("uncertain dates are never used, and gaps stay unbridged", () => {
  const all = [life("Q1", 1900, 1990), life("Q2", 1830, 1915, 50, false), life("Q3", 1700, 1780)];
  assert.deepEqual([...findChains(all, 1970, 10).keys()], ["Q1"]);
});

test("disputed dates are read as the shortest life", () => {
  const row = (b: string, d: string) =>
    `<http://www.wikidata.org/entity/Q9>\t60\t"A \\"B\\" C"@en\t"x"@en\t${b}T00:00:00Z\t9\t${d}T00:00:00Z\t9`;
  const tsv = ["header", row("-0050-01-01", "0010-01-01"), row("-0045-01-01", "0012-01-01")].join("\n");
  assert.deepEqual(parsePeople(tsv), [["Q9", 'A "B" C', "x", -45, 10, 60, 1]]);
});

test("a claimed century of life before 1800 is not used as a link", () => {
  const row = (id: string, b: string, d: string) =>
    `<http://www.wikidata.org/entity/${id}>\t60\t"A"@en\t"x"@en\t${b}-01-01T00:00:00Z\t9\t${d}-01-01T00:00:00Z\t9`;
  const tsv = ["header", row("Q1", "0083", "0191"), row("Q2", "1899", "2017")].join("\n");
  assert.deepEqual(parsePeople(tsv).map((r) => r[6]), [0, 1]);
});

test("years before 1 CE read correctly", () => {
  const find = (id: string) => showLife(people.find((p) => p.id === id)!);
  assert.equal(find("Q1048"), "100–44 BCE"); // Julius Caesar
  assert.equal(find("Q1405"), "63 BCE–14 CE"); // Augustus
});

test("lives sharing a lane never overlap, and zooming in shows more", () => {
  const width = () => 100;
  const far = layout(people, [], 30, 0.5, width);
  const near = layout(people, [], 30, 4, width);
  assert.ok(near.length > far.length);
  const lanes = Map.groupBy(near, (p) => p.lane);
  for (const lane of lanes.values()) {
    lane.sort((a, b) => a.person.birth - b.person.birth);
    lane.slice(1).forEach((p, i) => assert.ok(lane[i]!.person.death <= p.person.birth));
  }
});
