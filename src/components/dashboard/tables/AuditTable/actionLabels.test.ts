import { expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/server/db", () => ({ db: {} }));

import { toAuditEntry } from "@/server/api/audit";
import { appRouter } from "@/server/api/root";

import { ACTION_LABELS } from "./actionLabels";

// The router's type is nested, but its procedures are flat at runtime
const procedures = appRouter._def.procedures as unknown as Record<
  string,
  { _def: { type: string } }
>;

it("labels every audited action", () => {
  const actions = Object.entries(procedures)
    .filter(
      ([path, procedure]) =>
        path.startsWith("authorized.") && procedure._def.type === "mutation",
    )
    .flatMap(
      ([path]) => toAuditEntry(path, undefined, undefined)?.action ?? [],
    );

  expect(actions).toContain("recipe.editRecipe");
  expect(actions.filter((action) => !ACTION_LABELS[action])).toEqual([]);
});
