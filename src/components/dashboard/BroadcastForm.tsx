"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Send } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";

import { Button, Form } from "@/components/ui";
import { userEmailFormSchema } from "@/constants";
import { renderBroadcast } from "@/lib/newsletterEmail";
import { useTRPC } from "@/trpc/react";
import { countNoun } from "@/utils/countNoun";

import { TextField } from "./forms/shared/fields";
import { useLeaveGuard } from "./forms/shared/useLeaveGuard";
import { GenericConfirmModal } from "./modals/GenericConfirmModal";

type Values = z.infer<typeof userEmailFormSchema>;

export const BroadcastForm = ({ subscribers }: { subscribers: number }) => {
  const api = useTRPC();
  const [pending, setPending] = useState<Values | null>(null);
  const sendBroadcast = useMutation(
    api.authorized.newsletter.sendBroadcast.mutationOptions(),
  );
  const form = useForm<Values>({
    resolver: zodResolver(userEmailFormSchema),
    defaultValues: { subject: "", body: "" },
  });
  const [subject, body] = useWatch({
    control: form.control,
    name: ["subject", "body"],
  });

  const { leaveModal } = useLeaveGuard(form.formState.isDirty);

  const send = async () => {
    if (!pending) return;
    const { recipients, finished } = await sendBroadcast.mutateAsync(pending);
    if (!finished) {
      toast.warning(
        `Time ran out after ${countNoun(recipients, "subscriber")}. Send this email again in a minute to reach the rest.`,
      );
      return;
    }
    toast.success(`Email sent to ${countNoun(recipients, "subscriber")}`);
    form.reset();
  };

  return (
    <section className="space-y-4">
      <h2 className="font-display text-xl font-medium">
        Send email to all subscribers
      </h2>
      <div className="grid gap-6 lg:grid-cols-2">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(setPending)} className="space-y-6">
            <TextField control={form.control} name="subject" label="Subject" />
            <TextField
              control={form.control}
              name="body"
              label="Message"
              multiline
              description="Plain text. Leave a blank line between paragraphs."
            />
            <Button type="submit" disabled={subscribers === 0}>
              <Send />
              Send to subscribers
            </Button>
          </form>
        </Form>
        <iframe
          title="Email preview"
          sandbox=""
          srcDoc={
            renderBroadcast({ subject, body: body || "Your message" }, "#").html
          }
          className="h-[480px] w-full rounded-xl border bg-white"
        />
      </div>
      <GenericConfirmModal
        open={pending !== null}
        title={`Send "${pending?.subject}" to ${countNoun(subscribers, "subscriber")}?`}
        description="This can't be undone."
        confirmText="Send"
        handleClose={() => setPending(null)}
        handleConfirm={send}
      />
      {leaveModal}
    </section>
  );
};
