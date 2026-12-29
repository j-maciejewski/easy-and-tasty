"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import type { z } from "zod";

import { useDialogDirty } from "@/components/dashboard/modals";
import { Button, Form } from "@/components/ui";
import { seoFormSchema } from "@/constants";
import { useTRPC } from "@/trpc/react";
import { runAction } from "@/utils/dashboard";

import { ImageField, TextField } from "./shared/fields";

export namespace EditSeoForm {
  export interface Props {
    data?: Omit<Seo, "pageType">;
    pageType: Seo["pageType"];
    onSubmit?: () => void;
  }
}

export function EditSeoForm({ onSubmit, data, pageType }: EditSeoForm.Props) {
  const api = useTRPC();
  const queryClient = useQueryClient();
  const updateSeoConfig = useMutation(
    api.authorized.seo.updateSeoConfig.mutationOptions(),
  );

  const handleSubmit = (values: z.infer<typeof seoFormSchema>) =>
    runAction(
      async () => {
        await updateSeoConfig.mutateAsync({ ...values, pageType });
        await queryClient.invalidateQueries(
          api.authorized.seo.getSeoConfig.pathFilter(),
        );
      },
      "Config was modified.",
      "There was an error while modifying config.",
      onSubmit,
    );

  const form = useForm<z.infer<typeof seoFormSchema>>({
    resolver: zodResolver(seoFormSchema),
    // Keep unsaved edits when a background refetch updates `values`.
    resetOptions: { keepDirtyValues: true },
    values: {
      title: data?.title ?? "",
      description: data?.description ?? "",
      image: data?.image ?? "",
    },
  });

  const { isDirty, isSubmitting } = form.formState;
  useDialogDirty(isDirty);

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="min-w-1 space-y-6"
      >
        <TextField control={form.control} name="title" label="Title" />
        <TextField
          control={form.control}
          name="description"
          label="Description"
          multiline
        />
        <ImageField control={form.control} name="image" alt="seo" />

        <Button type="submit" disabled={isSubmitting || !isDirty}>
          {isSubmitting && <LoaderCircle className="animate-spin" />}
          Save changes
        </Button>
      </form>
    </Form>
  );
}
