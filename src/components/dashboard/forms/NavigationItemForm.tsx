"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { useDialogDirty } from "@/components/dashboard/modals";
import { Button, Form } from "@/components/ui";

import { TextField } from "./shared/fields";

const formSchema = z.object({
  label: z.string().min(2, {
    message: "Label must be at least 2 characters.",
  }),
  href: z.string().optional(),
});

const sublinkFormSchema = formSchema.extend({
  href: z.string({ error: "Sublinks need a link." }).trim().min(1, {
    message: "Sublinks need a link.",
  }),
});

export namespace NavigationItemForm {
  export interface Props {
    data?: {
      label: string;
      href?: string;
    };
    isSublink?: boolean;
    onSubmit: (values: { label: string; href?: string }) => void;
  }
}

export function NavigationItemForm({
  onSubmit,
  data,
  isSublink = false,
}: NavigationItemForm.Props) {
  async function handleSubmit(values: z.infer<typeof formSchema>) {
    try {
      onSubmit(values);
    } catch (error) {
      toast.error(
        (error as Error)?.message ??
          "There was an error while modifying config.",
      );
    }
  }

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(isSublink ? sublinkFormSchema : formSchema),
    values: data
      ? { label: data.label, href: data.href }
      : { label: "", href: "" },
  });

  useDialogDirty(form.formState.isDirty);

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="min-w-1 space-y-6"
      >
        <TextField control={form.control} name="label" label="Label" />
        <TextField control={form.control} name="href" label="Link" />
        <Button type="submit">{data ? "Update" : "Create"}</Button>
      </form>
    </Form>
  );
}
