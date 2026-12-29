import { useMutation } from "@tanstack/react-query";

import { toast, UnitSwitch } from "@/components/app";
import { setUnits } from "@/context";
import { useTRPC } from "@/trpc/react";

export const UnitsSetting = () => {
  const api = useTRPC();
  const saveUnits = useMutation(
    api.authenticated.user.setUnits.mutationOptions({
      // Runs quick changes in order, so the last one is what's kept
      scope: { id: "units" },
      onError: (_, units) => {
        setUnits(units === "us" ? "metric" : "us");
        toast.error("Couldn't save your units");
      },
    }),
  );

  return (
    <div className="mt-6 flex items-center justify-between gap-4">
      <div>
        <h3 className="font-medium">Units</h3>
        <p className="text-muted-foreground text-sm">
          For ingredient amounts and temperatures in every recipe.
        </p>
      </div>
      <UnitSwitch className="shrink-0" onChange={saveUnits.mutate} />
    </div>
  );
};
