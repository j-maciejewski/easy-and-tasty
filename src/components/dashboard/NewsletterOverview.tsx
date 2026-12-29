"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Send } from "lucide-react";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { toast } from "sonner";

import { Button, Card, Skeleton } from "@/components/ui";
import { useTRPC } from "@/trpc/react";
import { countNoun } from "@/utils/countNoun";

import { BroadcastForm } from "./BroadcastForm";
import { GenericConfirmModal } from "./modals/GenericConfirmModal";
import { PageHeader } from "./PageHeader";

const skipReasons = {
  "recently-sent": "A digest already went out in the past 6 days.",
  "no-recipes": "No recipes were published in the last 7 days.",
  "no-subscribers": "Nobody is subscribed yet.",
} as const;

const Stat = ({ label, value }: { label: string; value: string }) => (
  <Card className="gap-1 p-4">
    <p className="text-muted-foreground text-sm">{label}</p>
    <p className="text-2xl font-semibold tabular-nums">{value}</p>
  </Card>
);

export const NewsletterOverview = () => {
  const api = useTRPC();
  const isOwner = useSession().data?.user.role === "owner";
  const [confirmOpen, setConfirmOpen] = useState(false);
  const queryClient = useQueryClient();
  const { data, error } = useQuery(
    api.authorized.newsletter.getStatus.queryOptions(),
  );
  const send = useMutation(
    api.authorized.newsletter.send.mutationOptions({
      onSuccess: (result) => {
        void queryClient.invalidateQueries(
          api.authorized.newsletter.getStatus.pathFilter(),
        );
        if ("recipients" in result) {
          if (result.finished) {
            toast.success(
              `Digest sent to ${countNoun(result.recipients, "subscriber")}`,
            );
          } else {
            toast.warning(
              `Time ran out after ${result.recipients} subscribers. Send the digest again in a minute to reach the rest.`,
            );
          }
        } else if (!result.send) {
          toast.info(`Nothing sent. ${skipReasons[result.reason]}`);
        }
      },
    }),
  );

  const header = (
    <PageHeader
      title="Newsletter"
      description="The weekly digest of new recipes, and one-off emails to every subscriber."
    >
      {isOwner && (
        <Button disabled={!data} onClick={() => setConfirmOpen(true)}>
          <Send />
          Send digest now
        </Button>
      )}
    </PageHeader>
  );

  if (error) {
    return (
      <>
        {header}
        <p className="text-destructive text-sm">
          Failed to load the newsletter.
        </p>
      </>
    );
  }
  if (!data) {
    return (
      <>
        {header}
        <div role="status" aria-label="Loading" className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-22 rounded-xl" />
            ))}
          </div>
          <Skeleton className="h-[600px] rounded-xl" />
        </div>
      </>
    );
  }

  return (
    <>
      {header}
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <Stat label="Subscribers" value={String(data.subscribers)} />
          <Stat
            label="Last sent"
            value={
              data.lastSentAt
                ? data.lastSentAt.toLocaleDateString(undefined, {
                    dateStyle: "medium",
                  })
                : "Never"
            }
          />
          <Stat
            label="Last recipients"
            value={data.lastSentAt ? String(data.recipients) : "–"}
          />
        </div>
        <section className="space-y-2">
          <h2 className="font-medium">
            Next digest preview ({data.recipeCount} recipes from the last 7
            days)
          </h2>
          {data.preview ? (
            <iframe
              title="Next digest preview"
              sandbox=""
              srcDoc={data.preview}
              className="h-[600px] w-full rounded-xl border bg-white"
            />
          ) : (
            <p className="text-muted-foreground">
              No recipes were published in the last 7 days, so no digest will be
              sent.
            </p>
          )}
        </section>
        {isOwner && <BroadcastForm subscribers={data.subscribers} />}
        <GenericConfirmModal
          open={confirmOpen}
          title="Send the weekly digest now?"
          description="It goes to every subscriber, and the weekly cron then skips the next 6 days. Nothing is sent if a digest already went out in that time."
          confirmText="Send"
          handleClose={() => setConfirmOpen(false)}
          handleConfirm={() => send.mutateAsync()}
        />
      </div>
    </>
  );
};
