"use client";

import { Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button, Card, Skeleton } from "@/components/ui";
import { api } from "@/trpc/react";

import { BroadcastForm } from "./BroadcastForm";
import { GenericConfirmModal } from "./modals/GenericConfirmModal";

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
  const [confirmOpen, setConfirmOpen] = useState(false);
  const utils = api.useUtils();
  const { data, error } = api.authorized.newsletter.getStatus.useQuery();
  const send = api.authorized.newsletter.send.useMutation({
    onSuccess: (result) => {
      void utils.authorized.newsletter.getStatus.invalidate();
      if ("recipients" in result) {
        toast.success(`Digest sent to ${result.recipients} subscribers`);
      } else if (!result.send) {
        toast.info(`Nothing sent. ${skipReasons[result.reason]}`);
      }
    },
  });

  if (error) {
    return <p className="text-destructive">Failed to load the newsletter.</p>;
  }
  if (!data) return <Skeleton className="h-64 w-full rounded-xl" />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Weekly digest</h1>
        <Button onClick={() => setConfirmOpen(true)}>
          <Send />
          Send now
        </Button>
      </div>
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
          Next digest preview ({data.recipeCount} recipes from the last 7 days)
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
      <BroadcastForm subscribers={data.subscribers} />
      <GenericConfirmModal
        open={confirmOpen}
        title="Send the weekly digest now?"
        description="It goes to every subscriber, and the weekly cron then skips the next 6 days. Nothing is sent if a digest already went out in that time."
        confirmText="Send"
        handleClose={() => setConfirmOpen(false)}
        handleConfirm={() => send.mutateAsync()}
      />
    </div>
  );
};
