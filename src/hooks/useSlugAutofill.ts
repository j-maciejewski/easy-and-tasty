import { type ChangeEvent, useCallback, useEffect, useRef } from "react";
import type {
  FieldValues,
  Path,
  PathValue,
  UseFormReturn,
} from "react-hook-form";

import { slugify } from "@/utils/slugify";

// Callers route the slug input's onChange through the returned handler so
// manual edits stop auto-fill; clearing the field resumes it.
export function useSlugAutofill<T extends FieldValues & { slug: string }>(
  form: UseFormReturn<T>,
  sourceField: Path<T>,
  enabled: boolean,
) {
  const slugEditedManually = useRef(false);

  useEffect(() => {
    if (!enabled) return;

    const subscription = form.watch((values, { name }) => {
      if (name !== sourceField || slugEditedManually.current) return;

      const source = values[sourceField];
      form.setValue(
        "slug" as Path<T>,
        slugify(typeof source === "string" ? source : "") as PathValue<
          T,
          Path<T>
        >,
        { shouldValidate: form.formState.isSubmitted },
      );
    });

    return () => subscription.unsubscribe();
  }, [enabled, form, sourceField]);

  return useCallback(
    (
      event: ChangeEvent<HTMLInputElement>,
      onChange: (event: ChangeEvent<HTMLInputElement>) => void,
    ) => {
      slugEditedManually.current = event.target.value !== "";
      onChange(event);
    },
    [],
  );
}
