import { describe, expect, it } from "vitest";

import { getEntityId, getSummary, toAuditEntry } from "./audit";

describe("getEntityId", () => {
  it.each([
    ["a bare id", 7, undefined, "7"],
    ["a bare user id", "user-1", undefined, "user-1"],
    ["an id field", { id: 3, title: "Soup" }, undefined, "3"],
    ["a userId field", { type: "recipe", userId: "u2" }, undefined, "u2"],
    ["the created id", { title: "Soup" }, { id: 12 }, "12"],
    ["a slug", { name: "Thai", slug: "thai" }, undefined, "thai"],
    ["bulk ids", { ids: [1, 2] }, undefined, null],
    ["no input", undefined, undefined, null],
  ])("takes %s", (_, input, output, expected) => {
    expect(getEntityId(input, output)).toBe(expected);
  });
});

describe("getSummary", () => {
  it("keeps names, titles and status only", () => {
    expect(
      getSummary({
        id: 3,
        title: "Soup",
        slug: "soup",
        published: true,
        password: "hunter2",
        token: "abc",
        content: "long body",
        ingredients: "salt",
        sections: [{ type: "text" }],
      }),
    ).toEqual({ title: "Soup", slug: "soup", status: "published" });
  });

  it("truncates long strings", () => {
    expect(getSummary({ name: "x".repeat(500) })?.name).toHaveLength(120);
  });

  it("keeps bulk ids and counts media keys", () => {
    expect(getSummary({ ids: [1, 2], published: false })).toEqual({
      ids: [1, 2],
      status: "draft",
    });
    expect(getSummary({ keys: ["a", "b", "c"] })).toEqual({ count: 3 });
  });

  it("returns null when nothing is worth keeping", () => {
    expect(getSummary(5)).toBeNull();
    expect(getSummary([{ label: "Home", href: "/" }])).toBeNull();
    expect(getSummary({ password: "x" })).toBeNull();
    expect(
      getSummary({ id: "u1", subject: "Hi", message: "Private note" }),
    ).toBeNull();
  });
});

describe("toAuditEntry", () => {
  it("derives action and entity type from the path", () => {
    expect(
      toAuditEntry("authorized.recipe.publishRecipe", 4, undefined),
    ).toEqual({
      action: "recipe.publishRecipe",
      entityType: "recipe",
      entityId: "4",
      summary: null,
    });
  });

  it("applies entity type overrides", () => {
    expect(
      toAuditEntry(
        "authorized.comment.deleteCommentsByUser",
        { type: "recipe", userId: "u1" },
        undefined,
      ),
    ).toMatchObject({ entityType: "user", entityId: "u1" });
  });

  it("skips mutations not worth auditing", () => {
    expect(
      toAuditEntry("authorized.user.updateUserPreferences", {}, undefined),
    ).toBeNull();
  });
});
