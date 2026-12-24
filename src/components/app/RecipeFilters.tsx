"use client";

import clsx from "clsx";
import { LoaderCircle } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useOptimistic, useTransition } from "react";

import {
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";
import { DIET_LABELS, DIETS } from "@/constants/diets";
import { useAvoidedIngredients } from "@/context/avoided";
import {
  DIFFICULTIES,
  type RecipeFilters as Filters,
  getFilteredPath,
  hasRecipeFilters,
  MAX_TIMES,
  parseRecipeFilters,
} from "@/utils/recipeFilters";

import { AvoidButton } from "./AvoidedIngredients/AvoidButton";

const ANY = "any";

const chip =
  "h-10 cursor-pointer rounded-full border px-3.5 text-sm font-medium transition-colors";
const activeChip = "border-basil bg-basil text-white";
const inactiveChip =
  "border-basil/30 text-basil dark:border-leaf/40 dark:text-leaf hover:bg-muted";

const timeLabel = (minutes: number) =>
  minutes > 60 ? `Up to ${minutes / 60} hours` : `Up to ${minutes} min`;

const difficultyLabel = (difficulty: string) =>
  `${difficulty.charAt(0).toUpperCase()}${difficulty.slice(1)}`;

interface FilterBarProps {
  filters: Filters;
  onChange?: (filters: Filters) => void;
  isPending?: boolean;
}

const FilterBar = ({
  filters,
  onChange = () => {},
  isPending,
}: FilterBarProps) => {
  const { diets = [], maxTime, difficulty } = filters;
  const avoidsSome = Object.keys(useAvoidedIngredients()).length > 0;

  const selects = [
    {
      label: "Maximum time",
      value: maxTime?.toString(),
      text: maxTime ? timeLabel(maxTime) : "Any time",
      options: MAX_TIMES.map((time) => ({
        value: `${time}`,
        label: timeLabel(time),
      })),
      onSelect: (value?: string) =>
        onChange({ ...filters, maxTime: value ? Number(value) : undefined }),
    },
    {
      label: "Difficulty",
      value: difficulty,
      text: difficulty ? difficultyLabel(difficulty) : "Any difficulty",
      options: DIFFICULTIES.map((value) => ({
        value,
        label: difficultyLabel(value),
      })),
      onSelect: (value?: string) =>
        onChange({
          ...filters,
          difficulty: DIFFICULTIES.find((option) => option === value),
        }),
    },
  ];

  return (
    <div
      role="group"
      aria-label="Filter recipes"
      className="mb-6 flex flex-wrap items-center gap-2"
    >
      {DIETS.map((diet) => {
        const isActive = diets.includes(diet);

        return (
          <button
            key={diet}
            type="button"
            aria-pressed={isActive}
            onClick={() =>
              onChange({
                ...filters,
                diets: isActive
                  ? diets.filter((active) => active !== diet)
                  : [...diets, diet],
              })
            }
            className={clsx(chip, isActive ? activeChip : inactiveChip)}
          >
            {DIET_LABELS[diet]}
          </button>
        );
      })}
      {selects.map(({ label, value, text, options, onSelect }) => (
        <Select
          key={label}
          value={value ?? ANY}
          onValueChange={(next) => onSelect(next === ANY ? undefined : next)}
        >
          <SelectTrigger
            aria-label={label}
            className="bg-muted rounded-xl border-transparent px-4 data-[size=default]:h-10"
          >
            {/* Radix can't resolve the label during prerendering */}
            <SelectValue>{text}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ANY}>Any</SelectItem>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ))}
      <AvoidButton
        className={clsx(
          chip,
          "no-underline",
          avoidsSome ? activeChip : inactiveChip,
        )}
      >
        Hide what I can't eat
      </AvoidButton>
      {hasRecipeFilters(filters) && (
        <Button variant="ghost" className="h-10" onClick={() => onChange({})}>
          Clear filters
        </Button>
      )}
      {isPending && (
        <LoaderCircle
          aria-hidden
          className="text-muted-foreground size-4 animate-spin"
        />
      )}
    </div>
  );
};

const UrlFilterBar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  // Search results render on the server, so the URL lags behind quick clicks
  const [filters, setFilters] = useOptimistic(
    parseRecipeFilters((name) => searchParams.getAll(name)),
  );

  const handleChange = (next: Filters) => {
    startTransition(() => {
      setFilters(next);
      router.push(getFilteredPath(pathname, searchParams, next), {
        scroll: false,
      });
    });
  };

  return (
    <FilterBar
      filters={filters}
      onChange={handleChange}
      isPending={isPending}
    />
  );
};

export const RecipeFilters = () => (
  <Suspense fallback={<FilterBar filters={{}} />}>
    <UrlFilterBar />
  </Suspense>
);
