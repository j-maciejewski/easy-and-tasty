// Runs one balanced share of the e2e suite: `bun scripts/ci/e2e-shard.ts 1/4 [playwright args]`.
// Playwright's own --shard splits by test count in file order, which puts the
// slow dashboard specs on one runner.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

type Spec = { file: string; line: number; tags: string[] };
type Suite = { specs?: Spec[]; suites?: Suite[] };

const [shard = "", ...args] = process.argv.slice(2);
const [index = 0, total = 0] = shard.split("/").map(Number);
if (!(index >= 1 && index <= total)) throw new Error(`Bad shard "${shard}"`);

const list = spawnSync(
  "bunx",
  ["playwright", "test", ...args, "--list", "--reporter=json"],
  { encoding: "utf8", maxBuffer: 2 ** 28 },
);
if (list.status !== 0) throw new Error(list.stderr || list.stdout);

const specsIn = (suite: Suite): Spec[] => [
  ...(suite.specs ?? []),
  ...(suite.suites ?? []).flatMap(specsIn),
];

// Tests from a loop share a line, and serial tests need the ones before them,
// so those stay together.
const weights = new Map<string, number>();
for (const { file, line, tags } of specsIn(JSON.parse(list.stdout))) {
  // Setup files run on every shard as a project dependency
  if (file.endsWith(".setup.ts")) continue;
  const serial = readFileSync(`e2e/${file}`, "utf8").includes('mode: "serial"');
  const unit = serial ? `e2e/${file}` : `e2e/${file}:${line}`;
  // Advanced tests take about three times as long as basic ones
  const weight = tags.includes("advanced") ? 3 : 1;
  weights.set(unit, (weights.get(unit) ?? 0) + weight);
}
if (weights.size < total) throw new Error("Fewer tests than shards");

const shards = Array.from({ length: total }, () => ({
  weight: 0,
  units: [] as string[],
}));
for (const [unit, weight] of [...weights].sort((a, b) => b[1] - a[1])) {
  const lightest = shards.reduce((a, b) => (b.weight < a.weight ? b : a));
  lightest.units.push(unit);
  lightest.weight += weight;
}

const { status } = spawnSync(
  "bunx",
  ["playwright", "test", ...(shards[index - 1]?.units ?? []), ...args],
  { stdio: "inherit" },
);
process.exit(status ?? 1);
