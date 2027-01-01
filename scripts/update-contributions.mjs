/**
 * Saves the public GitHub contribution calendar to src/data/contributions.json.
 * Run `npm run contributions` whenever you want to refresh the graph.
 */
import { writeFileSync } from "node:fs";

const user = "mhRekyy";
const response = await fetch(`https://github.com/users/${user}/contributions`);
if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
const html = await response.text();

const counts = new Map();
for (const [, id, text] of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)/g)) {
  counts.set(id, Number(text.match(/^\s*([\d,]+) contribution/)?.[1].replace(",", "") ?? 0));
}

const days = [];
let total = 0;
for (const [cell] of html.matchAll(/<td[^>]*data-date[^>]*>/g)) {
  const attribute = (name) => cell.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1] ?? "";
  days.push([attribute("data-date"), Number(attribute("data-level"))]);
  total += counts.get(attribute("id")) ?? 0;
}
if (days.length < 300) throw new Error("Calendar not found: GitHub may have changed its markup.");

days.sort(([a], [b]) => a.localeCompare(b));
writeFileSync(
  new URL("../src/data/contributions.json", import.meta.url),
  `${JSON.stringify({ user, total, from: days[0][0], levels: days.map(([, level]) => level).join("") }, null, 2)}\n`,
);
console.log(`${total} contributions over ${days.length} days saved.`);
