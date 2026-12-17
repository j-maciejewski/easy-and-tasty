"use client";

import { keepPreviousData } from "@tanstack/react-query";
import { Globe, ImageOff, Tag } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import {
  getDashboardRecipePath,
  getDashboardRecipeStatsPath,
} from "@/config/paths";
import { useCategories, useCuisines } from "@/context";
import { api } from "@/trpc/react";
import {
  getRecipesTableInput,
  useRecipesActions,
  useWithReturnTo,
} from "@/utils/dashboard";

import {
  BadgeList,
  DateCell,
  PublishableTable,
  slugColumn,
  statusColumn,
  usePublishableTable,
  useSyncTotalItems,
} from "../shared";

const toOptions = (
  items: Map<number, { id: number; name: string }> | undefined,
) =>
  [...(items?.values() ?? [])].map(({ id, name }) => ({
    value: id,
    label: name,
  }));

export const RecipesTable = () => {
  const { categories, categoriesLoading } = useCategories();
  const { cuisines, cuisinesLoading } = useCuisines();
  const table = usePublishableTable();
  const { search, status, sort, pagination } = table;
  const { selectedKeys, clearSelection } = table.selection;

  const router = useRouter();
  const withReturnTo = useWithReturnTo();
  const openEditor = (id: number | "new") =>
    router.push(withReturnTo(getDashboardRecipePath(id)));

  const {
    data: recipes,
    isLoading,
    isFetching,
    error,
  } = api.authorized.recipe.getRecipes.useQuery(
    getRecipesTableInput({
      query: search.debouncedQuery,
      sort,
      pagination,
      status,
    }),
    { placeholderData: keepPreviousData },
  );
  useSyncTotalItems(recipes && (recipes.pagination?.hitsCount ?? 0), {
    trigger: recipes,
  });

  const actions = useRecipesActions();

  return (
    <PublishableTable
      table={table}
      noun="recipe"
      plural="recipes"
      actions={actions}
      isLoading={isLoading || cuisinesLoading || categoriesLoading}
      isFetching={isFetching}
      error={error}
      data={recipes?.results ?? []}
      onAdd={() => openEditor("new")}
      onEdit={openEditor}
      rowActions={(id) => [
        {
          label: "View Stats",
          onClick: () =>
            router.push(withReturnTo(getDashboardRecipeStatsPath(id))),
        },
        {
          label: "Duplicate Recipe",
          onClick: () =>
            router.push(
              `${withReturnTo(getDashboardRecipePath("new"))}&duplicate=${id}`,
            ),
        },
      ]}
      bulkActions={[
        {
          label: "Assign category",
          icon: Tag,
          options: toOptions(categories),
          onSelect: (categoryId) =>
            actions.handleBulkAddCategory(
              selectedKeys,
              categoryId,
              clearSelection,
            ),
        },
        {
          label: "Assign cuisine",
          icon: Globe,
          options: toOptions(cuisines),
          onSelect: (cuisineId) =>
            actions.handleBulkAddCuisine(
              selectedKeys,
              cuisineId,
              clearSelection,
            ),
        },
      ]}
      columns={[
        {
          label: "Image",
          render: ({ image, title }) =>
            image ? (
              <Image
                src={image}
                alt={title}
                width={40}
                height={40}
                className="bg-muted size-10 rounded-md border object-cover"
              />
            ) : (
              <div className="bg-muted text-muted-foreground flex size-10 items-center justify-center rounded-md border">
                <ImageOff className="size-4" />
              </div>
            ),
        },
        { label: "Title", sortKey: "title", render: ({ title }) => title },
        slugColumn,
        {
          label: "Categories",
          render: ({ categoryIds }) => (
            <BadgeList
              items={categoryIds.map((id) => ({
                id,
                label: categories?.get(id)?.name,
              }))}
            />
          ),
        },
        {
          label: "Cuisines",
          render: ({ cuisineIds }) => (
            <BadgeList
              items={cuisineIds.map((id) => ({
                id,
                label: cuisines?.get(id)?.name,
              }))}
            />
          ),
        },
        {
          label: "Rating",
          sortKey: "avg_rating",
          align: "right",
          render: ({ avgRating }) => avgRating,
        },
        {
          label: "Comments",
          sortKey: "comments_count",
          align: "right",
          render: ({ commentsCount }) => commentsCount,
        },
        {
          label: "Bookmarks",
          sortKey: "bookmarks_count",
          align: "right",
          render: ({ bookmarksCount }) => bookmarksCount,
        },
        {
          label: "Votes",
          sortKey: "ratings_count",
          align: "right",
          render: ({ ratingsCount }) => ratingsCount,
        },
        statusColumn,
        {
          label: "Created At",
          render: ({ createdAt }) => <DateCell date={createdAt} />,
          defaultHidden: true,
        },
        {
          label: "Updated At",
          render: ({ updatedAt }) => <DateCell date={updatedAt} />,
          defaultHidden: true,
        },
        {
          label: "Published At",
          render: ({ publishedAt }) => <DateCell date={publishedAt} />,
          defaultHidden: true,
        },
      ]}
    />
  );
};
