"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Globe, ImageOff, Tag } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import {
  getDashboardRecipePath,
  getDashboardRecipeStatsPath,
} from "@/config/paths";
import { useCategories, useCuisines } from "@/context";
import { useTRPC } from "@/trpc/react";
import {
  getRecipesTableInput,
  useRecipesActions,
  useRecipeTaxonomyFilters,
  useWithReturnTo,
} from "@/utils/dashboard";

import {
  ActiveFilter,
  BadgeList,
  DateCell,
  FilterSelect,
  PublishableTable,
  statusColumn,
  titleColumns,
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
  const api = useTRPC();
  const { categories } = useCategories();
  const { cuisines } = useCuisines();
  const {
    categoryId,
    cuisineId,
    setCategory,
    clearCategory,
    setCuisine,
    clearCuisine,
  } = useRecipeTaxonomyFilters();
  const table = usePublishableTable([categoryId, cuisineId]);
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
  } = useQuery(
    api.authorized.recipe.getRecipes.queryOptions(
      getRecipesTableInput({
        query: search.debouncedQuery,
        sort,
        pagination,
        status,
        categoryId,
        cuisineId,
      }),
      { placeholderData: keepPreviousData },
    ),
  );
  useSyncTotalItems(recipes && (recipes.pagination?.hitsCount ?? 0), {
    trigger: recipes,
  });

  const actions = useRecipesActions();
  const toFilterOptions = (items: typeof categories) =>
    toOptions(items).map(({ value, label }) => ({
      value: String(value),
      label,
    }));
  const categoryName = categoryId && categories?.get(categoryId)?.name;
  const cuisineName = cuisineId && cuisines?.get(cuisineId)?.name;

  return (
    <PublishableTable
      table={table}
      noun="recipe"
      plural="recipes"
      actions={actions}
      isLoading={isLoading}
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
      extraFilters={{
        controls: (
          <>
            <FilterSelect
              label="Filter by category"
              allLabel="All categories"
              options={toFilterOptions(categories)}
              value={categoryId?.toString()}
              onChange={setCategory}
            />
            <FilterSelect
              label="Filter by cuisine"
              allLabel="All cuisines"
              options={toFilterOptions(cuisines)}
              value={cuisineId?.toString()}
              onChange={setCuisine}
            />
          </>
        ),
        active: (
          <>
            {categoryId && (
              <ActiveFilter
                content={<>Category: {categoryName ?? categoryId}</>}
                onClear={clearCategory}
              />
            )}
            {cuisineId && (
              <ActiveFilter
                content={<>Cuisine: {cuisineName ?? cuisineId}</>}
                onClear={clearCuisine}
              />
            )}
          </>
        ),
        isActive: !!(categoryId || cuisineId),
        clear: () => {
          clearCategory();
          clearCuisine();
        },
      }}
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
                width={56}
                height={42}
                className="bg-muted h-10.5 w-14 rounded-md object-cover"
              />
            ) : (
              <div className="bg-muted text-muted-foreground flex h-10.5 w-14 items-center justify-center rounded-md">
                <ImageOff className="size-4" />
              </div>
            ),
        },
        ...titleColumns,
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
