import { readFile, writeFile } from "node:fs/promises";
import { parsePeople } from "../src/wikidata.ts";

// QLever mirrors Wikidata and answers this in seconds. The official endpoint
// times out on it.
const response = await fetch("https://qlever.dev/api/wikidata", {
  method: "POST",
  headers: { Accept: "text/tab-separated-values", "User-Agent": "handshakes-data-build/1.0" },
  body: new URLSearchParams({ query: await readFile("scripts/people.rq", "utf8") }),
});
if (!response.ok) throw new Error(`Wikidata query failed: ${response.status} ${await response.text()}`);

const people = parsePeople(await response.text());
if (people.length < 5_000) throw new Error(`Only ${people.length} people came back; keeping the old file`);
await writeFile("data/people.json", `[\n${people.map((p) => JSON.stringify(p)).join(",\n")}\n]\n`);
console.log(`${people.length} people, ${people.filter((p) => p[6]).length} with dates known to the year`);
