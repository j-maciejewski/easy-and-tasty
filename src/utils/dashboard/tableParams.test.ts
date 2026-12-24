import { describe, expect, it } from "vitest";

import {
  getArticlesTableInput,
  getCommentsTableInput,
  getEmailsTableInput,
  getRecipesTableInput,
  getReportsTableInput,
  getUsersTableInput,
  MAX_ITEMS_PER_PAGE,
  parseCommentType,
  parseId,
  parseStatus,
  parseTableParams,
  parseTableState,
  toURLSearchParams,
} from "./tableParams";

const params = (query = "") => new URLSearchParams(query);

describe("parseId", () => {
  it("accepts only positive integers", () => {
    expect(parseId("3")).toBe(3);
    expect(parseId("0")).toBeUndefined();
    expect(parseId("1.5")).toBeUndefined();
    expect(parseId("abc")).toBeUndefined();
    expect(parseId(null)).toBeUndefined();
  });

  it("feeds recipe taxonomy filters from the URL", () => {
    const state = parseTableState(params("category=4&cuisine=x"));
    expect(getRecipesTableInput(state)).toMatchObject({
      categoryId: 4,
      cuisineId: undefined,
    });
  });
});

describe("parseStatus", () => {
  it("accepts only known statuses", () => {
    expect(parseStatus("published")).toBe("published");
    expect(parseStatus("draft")).toBe("draft");
    expect(parseStatus("archived")).toBeUndefined();
    expect(parseStatus("Published")).toBeUndefined();
    expect(parseStatus(null)).toBeUndefined();
  });
});

describe("getReportsTableInput", () => {
  it("filters by report status and ignores publish statuses", () => {
    const status = (query: string) =>
      getReportsTableInput(parseTableState(params(query))).status;
    expect(status("status=open")).toBe("open");
    expect(status("status=resolved")).toBe("resolved");
    expect(status("status=draft")).toBeUndefined();
  });
});

describe("parseCommentType", () => {
  it("defaults to recipe comments", () => {
    expect(parseCommentType("article")).toBe("article");
    expect(parseCommentType("recipe")).toBe("recipe");
    expect(parseCommentType("user")).toBe("recipe");
    expect(parseCommentType(null)).toBe("recipe");
  });
});

describe("parseTableParams", () => {
  it("uses defaults for an empty query string", () => {
    expect(parseTableParams(params())).toEqual({
      itemsPerPage: 10,
      currentPage: 1,
      sortKey: null,
      sortOrder: "asc",
      query: "",
    });
  });

  it("reads every supported param", () => {
    expect(
      parseTableParams(
        params("limit=50&page=3&sortKey=title&sortOrder=desc&q=soup"),
      ),
    ).toEqual({
      itemsPerPage: 50,
      currentPage: 3,
      sortKey: "title",
      sortOrder: "desc",
      query: "soup",
    });
  });

  it("decodes the search query", () => {
    expect(parseTableParams(params("q=pad%20thai%20%26%20rice")).query).toBe(
      "pad thai & rice",
    );
  });

  // Regression: these used to become NaN / an unchecked string and fail the
  // tRPC input validation, so a hand-edited URL broke the whole table.
  it.each(["abc", "0", "-2", "1.5", "", "Infinity"])(
    "falls back to defaults for page and limit %j",
    (value) => {
      const { currentPage, itemsPerPage } = parseTableParams(
        params(`page=${value}&limit=${value}`),
      );

      expect(currentPage).toBe(1);
      expect(itemsPerPage).toBe(10);
    },
  );

  it("caps the page size at what the API accepts", () => {
    expect(parseTableParams(params("limit=1000")).itemsPerPage).toBe(
      MAX_ITEMS_PER_PAGE,
    );
    expect(parseTableParams(params("limit=100")).itemsPerPage).toBe(100);
  });

  it.each(["up", "DESC", "", "random"])(
    "falls back to ascending for the sort order %j",
    (value) => {
      expect(parseTableParams(params(`sortOrder=${value}`)).sortOrder).toBe(
        "asc",
      );
    },
  );

  it("works with any object exposing get()", () => {
    const map = new Map([["page", "4"]]);
    const searchParams = { get: (key: string) => map.get(key) ?? null };

    expect(parseTableParams(searchParams).currentPage).toBe(4);
  });
});

describe("toURLSearchParams", () => {
  it("converts Next.js searchParams, expanding repeated keys", () => {
    const result = toURLSearchParams({
      q: "soup",
      tag: ["vegan", "quick"],
      empty: undefined,
    });

    expect(result.get("q")).toBe("soup");
    expect(result.getAll("tag")).toEqual(["vegan", "quick"]);
    expect(result.has("empty")).toBe(false);
    expect(result.toString()).toBe("q=soup&tag=vegan&tag=quick");
  });

  it("returns empty params for an empty object", () => {
    expect(toURLSearchParams({}).toString()).toBe("");
  });
});

describe("parseTableState", () => {
  it("groups params into the shape the table providers use", () => {
    expect(
      parseTableState(
        params(
          "q=cake&sortKey=title&sortOrder=desc&page=2&limit=20&status=draft&type=article&view=unverified",
        ),
      ),
    ).toEqual({
      query: "cake",
      sort: { key: "title", order: "desc" },
      pagination: { currentPage: 2, itemsPerPage: 20 },
      status: "draft",
      type: "article",
      view: "unverified",
    });
  });

  it("applies defaults for missing filters", () => {
    expect(parseTableState(params())).toEqual({
      query: "",
      sort: { key: null, order: "asc" },
      pagination: { currentPage: 1, itemsPerPage: 10 },
      status: undefined,
      type: "recipe",
      view: "all",
    });
  });
});

describe("table inputs", () => {
  const unsorted = parseTableState(params("q=soup&page=2&limit=20"));
  const sorted = parseTableState(
    params(
      "q=soup&page=2&limit=20&sortKey=title&sortOrder=asc&status=published",
    ),
  );

  it("maps recipes state, filtering by title, newest first until sorted", () => {
    expect(getRecipesTableInput(sorted)).toEqual({
      title: "soup",
      orderBy: "title",
      orderDir: "asc",
      page: 2,
      limit: 20,
      status: "published",
    });
    expect(getRecipesTableInput(unsorted)).toMatchObject({
      orderBy: "createdAt",
      orderDir: "desc",
      status: undefined,
    });
  });

  it("shows the newest articles first until a column is sorted", () => {
    expect(getArticlesTableInput(unsorted)).toEqual({
      query: "soup",
      orderBy: "createdAt",
      orderDir: "desc",
      page: 2,
      limit: 20,
      status: undefined,
    });
    expect(getArticlesTableInput(sorted)).toMatchObject({
      orderBy: "title",
      orderDir: "asc",
      status: "published",
    });
  });

  it("shows the newest comments first and passes the comment type", () => {
    expect(
      getCommentsTableInput(parseTableState(params("type=article&q=great"))),
    ).toEqual({
      type: "article",
      query: "great",
      orderBy: "createdAt",
      orderDir: "desc",
      page: 1,
      limit: 10,
    });
    expect(getCommentsTableInput(sorted)).toMatchObject({
      type: "recipe",
      orderBy: "title",
      orderDir: "asc",
    });
  });

  it("filters users by verification in the verified and unverified views", () => {
    const view = (value: string) =>
      getUsersTableInput(parseTableState(params(`view=${value}`))).verified;
    expect(view("verified")).toBe(true);
    expect(view("unverified")).toBe(false);
    expect(view("all")).toBeUndefined();
    expect(view("bogus")).toBeUndefined();
  });

  it("shows the newest users first until a column is sorted", () => {
    expect(getUsersTableInput(unsorted)).toEqual({
      query: "soup",
      verified: undefined,
      orderBy: "createdAt",
      orderDir: "desc",
      page: 2,
      limit: 20,
    });
    expect(getUsersTableInput(sorted)).toMatchObject({
      orderBy: "title",
      orderDir: "asc",
    });
  });
});

describe("email table params", () => {
  it("reads type and status from the URL and drops unknown values", () => {
    expect(parseTableState(params("type=test&status=failed"))).toMatchObject({
      emailType: "test",
      emailStatus: "failed",
    });
    expect(parseTableState(params("type=recipe&status=draft"))).toMatchObject({
      emailType: undefined,
      emailStatus: undefined,
    });
  });

  it("sends the search box as the exact email filter, newest first", () => {
    const state = parseTableState(params("q=jane@example.com&type=newsletter"));
    expect(getEmailsTableInput(state)).toEqual({
      orderBy: "createdAt",
      orderDir: "desc",
      page: 1,
      limit: 10,
      email: "jane@example.com",
      type: "newsletter",
      status: undefined,
    });
    expect(getEmailsTableInput(parseTableState(params())).email).toBe(
      undefined,
    );
  });
});
