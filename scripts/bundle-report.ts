// Initial client JS per route from Turbopack's bundle analyzer, split into the
// framework (Next/React runtime, which we can't shrink) and everything else.
// Usage: bun run analyze [route…]   (default: the main public routes)
import { spawnSync } from "node:child_process";

type Rec =
  | { type: "group"; kind: string; outputs: string[] }
  | {
      type: "part";
      filename: string;
      source_path: string;
      compressed_size: number;
    }
  | { type: string };

const routes = process.argv.slice(2);
const defaults = [
  "/",
  "/all-recipes",
  "/articles",
  "/recipe/[slug]",
  "/[...slug]",
];
const kb = (n: number) => `${(n / 1024).toFixed(1)} KB`.padStart(9);

const build = spawnSync("bunx", ["next", "analyze", "--output"], {
  stdio: "inherit",
});
if (build.status !== 0) process.exit(build.status ?? 1);

for (const route of routes.length ? routes : defaults) {
  const out = spawnSync(
    "bunx",
    ["next", "analyze", "export", "--route", route],
    {
      encoding: "utf8",
      maxBuffer: 1 << 30,
    },
  );
  const recs = out.stdout
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l) as Rec);
  const outputsOf = (async: boolean) =>
    recs.flatMap((r) =>
      r.type === "group" && "kind" in r && (r.kind === "async") === async
        ? r.outputs
        : [],
    );
  // A chunk that is also part of an initial group loads up front, whoever else imports it lazily
  const initial = new Set(outputsOf(false));
  const lazy = new Set(outputsOf(true).filter((file) => !initial.has(file)));

  const byOwner = new Map<string, number>();
  let framework = 0;
  let css = 0;
  for (const r of recs) {
    if (r.type !== "part" || !("filename" in r)) continue;
    const { filename, source_path: src, compressed_size: size } = r;
    // Fonts are counted as media, and the nomodule polyfill only loads in
    // browsers without ES modules.
    if (!filename.includes("/static/") || lazy.has(filename)) continue;
    if (src.includes("static/media") || src.includes("polyfill-nomodule"))
      continue;
    if (src.endsWith(".css")) {
      css += size;
    } else if (
      /node_modules\/(next|react|react-dom|scheduler)\/|\[turbopack\]|\[next\]/.test(
        src,
      )
    ) {
      framework += size;
    } else {
      const owner =
        src.match(/node_modules\/((?:@[^/]+\/)?[^/]+)/)?.[1] ??
        src.replace("[project]/", "").split("/").slice(0, 3).join("/");
      byOwner.set(owner, (byOwner.get(owner) ?? 0) + size);
    }
  }

  const app = [...byOwner.values()].reduce((a, b) => a + b, 0);
  console.log(
    `\n${route}: framework${kb(framework)} | app + deps${kb(app)} | css${kb(css)}`,
  );
  for (const [owner, size] of [...byOwner]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)) {
    console.log(`  ${kb(size)}  ${owner}`);
  }
}
