"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import type { z } from "zod";

import { useDialogDirty } from "@/components/dashboard/modals";
import { Button, Form } from "@/components/ui";
import { userEmailFormSchema } from "@/constants";

import { TextField } from "./shared/fields";

type UserEmailFormValues = z.infer<typeof userEmailFormSchema>;

export const UserEmailForm = ({
  onSubmit,
}: {
  onSubmit: (values: UserEmailFormValues) => Promise<unknown>;
}) => {
  const form = useForm<UserEmailFormValues>({
    resolver: zodResolver(userEmailFormSchema),
    defaultValues: { subject: "", body: "" },
  });

  const { isDirty, isSubmitting } = form.formState;
  useDialogDirty(isDirty);

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="min-w-1 space-y-6"
      >
        <TextField control={form.control} name="subject" label="Subject" />
        <TextField
          control={form.control}
          name="body"
          label="Message"
          description="Plain text. Leave a blank line between paragraphs."
          multiline
        />
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <LoaderCircle className="animate-spin" />}
          Send email
        </Button>
      </form>
    </Form>
  );
};
