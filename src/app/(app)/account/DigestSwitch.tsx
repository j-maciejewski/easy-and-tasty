import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { toast } from "@/components/app/toast";
import { Label, Switch } from "@/components/ui";
import { useTRPC } from "@/trpc/react";

export const DigestSwitch = () => {
  const api = useTRPC();
  const queryClient = useQueryClient();
  const { data: isSubscribed, isError } = useQuery(
    api.authenticated.user.isSubscribedToDigest.queryOptions(),
  );
  const setDigest = useMutation(
    api.authenticated.user.setDigestSubscription.mutationOptions({
      onSuccess: (_, subscribed) => {
        queryClient.setQueryData(
          api.authenticated.user.isSubscribedToDigest.queryKey(),
          subscribed,
        );
        toast.success(
          subscribed
            ? "You'll get new recipes by email every week"
            : "Weekly email turned off",
        );
      },
      onError: () => toast.error("Couldn't update your email settings"),
    }),
  );

  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <Label htmlFor="digest" className="text-base">
          Weekly recipe email
        </Label>
        <p id="digest-description" className="text-muted-foreground text-sm">
          {isError
            ? "Your email settings couldn't be loaded."
            : "New recipes in your inbox once a week."}
        </p>
      </div>
      <Switch
        id="digest"
        aria-describedby="digest-description"
        checked={isSubscribed ?? false}
        disabled={isSubscribed === undefined || setDigest.isPending}
        onCheckedChange={(checked) => setDigest.mutate(checked)}
      />
    </div>
  );
};
