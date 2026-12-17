import { spawnSync } from "node:child_process";

// Fails when a Vercel target (Production, Preview) lacks a variable that
// src/env.js requires in production, which otherwise only shows up as a
// failed deploy.
const { VERCEL_TOKEN, VERCEL_PROJECT_ID, VERCEL_TEAM_ID } = process.env;
if (!VERCEL_TOKEN || !VERCEL_PROJECT_ID || !VERCEL_TEAM_ID) {
  throw new Error("Set VERCEL_TOKEN, VERCEL_PROJECT_ID and VERCEL_TEAM_ID");
}

const res = await fetch(
  `https://api.vercel.com/v10/projects/${VERCEL_PROJECT_ID}/env?teamId=${VERCEL_TEAM_ID}`,
  { headers: { Authorization: `Bearer ${VERCEL_TOKEN}` } },
);
if (!res.ok) throw new Error(`Vercel API: ${res.status} ${await res.text()}`);
const { envs } = (await res.json()) as {
  envs: { key: string; target?: string[]; gitBranch?: string }[];
};

// Validate src/env.js in a child process with every variable the target has
// set to a placeholder: issues about undefined values are the missing ones.
// Values themselves are never read.
const probe = `
  const missing = [];
  console.error = (_message, issues) => {
    for (const issue of Array.isArray(issues) ? issues : []) {
      if (issue.code === "invalid_type" && /undefined/.test(issue.message)) {
        missing.push(issue.path.join("."));
      }
    }
  };
  try { await import("./src/env.js"); } catch {}
  console.log(JSON.stringify(missing));
`;

let failed = false;
for (const target of ["production", "preview"]) {
  const keys = envs
    .filter((e) => e.target?.includes(target) && !e.gitBranch)
    .map((e) => e.key);
  const env: NodeJS.ProcessEnv = {
    PATH: process.env.PATH ?? "",
    NODE_ENV: "production",
  };
  for (const key of keys) env[key] = "https://placeholder.invalid";

  const child = spawnSync("bun", ["--no-env-file", "-e", probe], {
    env,
    encoding: "utf8",
  });
  const missing: string[] = JSON.parse(child.stdout);
  if (missing.length) {
    failed = true;
    console.error(`${target}: missing ${missing.join(", ")}`);
  } else {
    console.log(`${target}: all required variables set`);
  }
}
if (failed) process.exit(1);
