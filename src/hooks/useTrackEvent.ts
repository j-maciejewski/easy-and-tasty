"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useTRPC } from "@/trpc/react";

// Tracking is best-effort: failures are swallowed so they never surface to
// readers. The returned mutate function is stable across renders, so it is
// safe to list in effect dependencies.
export const useTrackEvent = () => {
  const api = useTRPC();
  const queryClient = useQueryClient();

  return useMutation(
    api.public.event.track.mutationOptions({
      onSuccess: (_data, input) => {
        if (input.type === "view" && input.entityType === "recipe") {
          void queryClient.invalidateQueries(
            api.authenticated.recipe.getRecentlyViewed.pathFilter(),
          );
        }
      },
      onError: () => {},
    }),
  ).mutate;
};
