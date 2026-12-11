"use client";

import { api, type RouterInputs } from "@/trpc/react";

export type TrackEventInput = RouterInputs["public"]["event"]["track"];

// Tracking is best-effort: failures are swallowed so they never surface to
// readers. The returned mutate function is stable across renders, so it is
// safe to list in effect dependencies.
export const useTrackEvent = () => {
  const utils = api.useUtils();

  return api.public.event.track.useMutation({
    onSuccess: (_data, input) => {
      if (input.type === "view" && input.entityType === "recipe") {
        void utils.authenticated.recipe.getRecentlyViewed.invalidate();
      }
    },
    onError: () => {},
  }).mutate;
};
