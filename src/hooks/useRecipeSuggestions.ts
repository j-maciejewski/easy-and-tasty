import { useQuery } from "@tanstack/react-query";

import { useAvoidInput } from "@/context/avoided";
import { useTRPC } from "@/trpc/react";
import { MIN_SEARCH_LENGTH } from "@/utils";

import { useSearchTracking } from "./useSearchTracking";

export const useRecipeSuggestions = (query: string) => {
  const api = useTRPC();
  const avoidInput = useAvoidInput();
  const result = useQuery(
    api.public.recipe.getRecipesByQuery.queryOptions(
      { query, ...avoidInput },
      { enabled: query.length >= MIN_SEARCH_LENGTH },
    ),
  );
  const count = result.data?.length;

  // With recipes hidden, finding none doesn't mean the site has none
  useSearchTracking(query, avoidInput.avoid && !count ? undefined : count);

  return result;
};
