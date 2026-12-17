import { spawnSync } from "node:child_process";

import { localDatabaseUrl } from "./local";

localDatabaseUrl();

const push = spawnSync("bunx", ["drizzle-kit", "push", ...process.argv.slice(2)], {
  stdio: "inherit",
});
process.exit(push.status ?? 1);
