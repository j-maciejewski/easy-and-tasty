import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { UTApi, UTFile } from "uploadthing/server";

const dir = new URL("../../drizzle/seed/mock/", import.meta.url);
const manifestFile = new URL("../../drizzle/seed/images.json", import.meta.url);
const manifest: Record<string, string> = JSON.parse(
  readFileSync(manifestFile, "utf8"),
);

const missing = readdirSync(dir, { recursive: true, encoding: "utf8" })
  .filter((path) => /\.(webp|png|jpe?g)$/.test(path) && !manifest[path])
  .sort();

if (missing.length === 0) {
  console.log("Every seed image is already uploaded");
  process.exit(0);
}

const ut = new UTApi();
for (const path of missing) {
  const name = path.split("/").pop()!;
  const type = `image/${name.split(".").pop()!.replace("jpg", "jpeg")}`;
  const { data, error } = await ut.uploadFiles(
    new UTFile([readFileSync(new URL(path, dir))], name, { type }),
  );
  if (error) throw new Error(`${path}: ${error.message}`);
  manifest[path] = data.ufsUrl;
  console.log(`${path} -> ${data.ufsUrl}`);
}

const sorted = Object.fromEntries(
  Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)),
);
writeFileSync(manifestFile, `${JSON.stringify(sorted, null, 2)}\n`);
