"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { redirect } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Path } from "@/config/paths";
import { cuisineFormSchema } from "@/constants/formSchemas";
import { useSlugAutofill } from "@/hooks/useSlugAutofill";
import { api } from "@/trpc/react";
import { useCuisinesActions } from "@/utils/dashboard/useCuisinesActions";

export namespace CuisineForm {
  export interface Props {
    cuisineId?: number;
    onSubmit?: () => void;
  }
}

export function CuisineForm({ cuisineId, onSubmit }: CuisineForm.Props) {
  const { handleCreateCuisine, handleUpdateCuisine } = useCuisinesActions();

  const isEditMode = cuisineId !== undefined;

  const { data, isLoading } = api.authorized.cuisine.getCuisine.useQuery(
    cuisineId!,
    {
      enabled: isEditMode,
    },
  );

  const form = useForm<z.infer<typeof cuisineFormSchema>>({
    resolver: zodResolver(cuisineFormSchema),
    // Keep unsaved edits when a background refetch updates `values`.
    resetOptions: { keepDirtyValues: true },
    values:
      isEditMode && data
        ? {
            name: data.name,
            slug: data.slug,
            description: data.description,
            published: Boolean(data.publishedAt),
          }
        : undefined,
    defaultValues: {
      name: "",
      slug: "",
      description: "",
      published: false,
    },
  });

  const { isDirty, isSubmitting } = form.formState;

  const handleSlugChange = useSlugAutofill(form, "name", !isEditMode);

  if (isEditMode && isLoading) {
    return (
      <LoaderCircle className="text-muted-foreground mx-auto my-2 animate-spin" />
    );
  }

  if (isEditMode && !data) {
    redirect(Path.DASHBOARD_CUISINES);
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit((values) =>
          isEditMode
            ? handleUpdateCuisine(cuisineId, values, onSubmit)
            : handleCreateCuisine(values, onSubmit),
        )}
        className="min-w-1 space-y-8"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="slug"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Slug</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  onChange={(event) => handleSlugChange(event, field.onChange)}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea {...field} className="resize-none" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="published"
          render={({ field }) => (
            <FormItem className="bg-card flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
              <FormLabel>Publish</FormLabel>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  className="data-[state=checked]:bg-success data-[state=unchecked]:bg-muted-foreground/35"
                />
              </FormControl>
            </FormItem>
          )}
        />

        <Button
          type="submit"
          disabled={isSubmitting || (isEditMode && !isDirty)}
        >
          {isSubmitting && <LoaderCircle className="animate-spin" />}
          {isEditMode ? "Save changes" : "Create cuisine"}
        </Button>
      </form>
    </Form>
  );
}
