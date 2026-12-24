"use client";

import { ExternalLink, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  type FieldValues,
  type UseFormReturn,
  useFormState,
} from "react-hook-form";

import { StatusBadge } from "@/components/dashboard/tables/shared/StatusBadge";
import { Button } from "@/components/ui";
import { useReturnTo, withReturnTo } from "@/utils/dashboard";

import { PreviewActions, type PreviewTarget } from "./PreviewActions";
import { useLeaveGuard } from "./useLeaveGuard";

interface UseEditorSubmitOptions<V extends FieldValues> {
  form: UseFormReturn<V>;
  id?: number;
  /** Version of the loaded item; the server rejects a save based on an older one. */
  updatedAt?: Date | null;
  listPath: string;
  getEditPath: (id: number) => string;
  onCreate: (values: V, onSuccess: (id?: number) => void) => unknown;
  onUpdate: (
    id: number,
    values: V & { updatedAt: Date | null },
    onSuccess: (saved: { updatedAt: Date }) => void,
  ) => unknown;
  onSubmit?: () => void;
}

// Creating navigates to the new entity's editor, keeping the list it came from
// as the return target.
export function useEditorSubmit<V extends FieldValues>({
  form,
  id,
  updatedAt = null,
  listPath,
  getEditPath,
  onCreate,
  onUpdate,
  onSubmit,
}: UseEditorSubmitOptions<V>) {
  const router = useRouter();
  const returnTo = useReturnTo(listPath);
  const { isDirty } = useFormState({ control: form.control });
  const [version, setVersion] = useState(updatedAt);
  const [fetchedVersion, setFetchedVersion] = useState(updatedAt);
  const [isCreating, setIsCreating] = useState(false);

  // A refetch keeps unsaved edits, so they still belong to the version they started from.
  if (updatedAt?.getTime() !== fetchedVersion?.getTime()) {
    setFetchedVersion(updatedAt);
    if (!isDirty) setVersion(updatedAt);
  }

  return {
    isCreating,
    onCancel: () => router.push(returnTo),
    onSubmit: form.handleSubmit(async (values) => {
      const submitted = JSON.stringify(form.getValues());
      const done = () => {
        // Text typed while the save was in flight stays, as a new unsaved edit.
        form.reset(values, {
          // Override the form's `resetOptions`, which would keep the saved edits dirty.
          keepDirty: false,
          keepDirtyValues: false,
          keepValues: JSON.stringify(form.getValues()) !== submitted,
        });
        onSubmit?.();
      };

      if (id !== undefined) {
        await onUpdate(id, { ...values, updatedAt: version }, (saved) => {
          setVersion(saved.updatedAt);
          done();
        });
      } else {
        setIsCreating(true);
        let isCreated = false;
        await onCreate(values, (newId) => {
          isCreated = true;
          done();
          router.replace(
            newId ? withReturnTo(getEditPath(newId), returnTo) : returnTo,
          );
        });
        if (!isCreated) setIsCreating(false);
      }
    }),
  };
}

interface EditorLayoutProps {
  title: string;
  isPublished?: boolean;
  viewHref?: string;
  preview?: PreviewTarget;
  submitLabel?: string;
  isCreating: boolean;
  onCancel: () => void;
  onSubmit: React.SubmitEventHandler<HTMLFormElement>;
  children: React.ReactNode;
  sidebar: React.ReactNode;
}

export const EditorLayout = ({
  title,
  isPublished,
  viewHref,
  preview,
  submitLabel = "Save",
  isCreating,
  onCancel,
  onSubmit,
  children,
  sidebar,
}: EditorLayoutProps) => {
  const { isDirty, isSubmitting } = useFormState();
  const { guardLeave, leaveModal } = useLeaveGuard(isDirty);

  const formRef = useRef<HTMLFormElement>(null);
  const canSubmitRef = useRef(false);
  canSubmitRef.current = isDirty && !isSubmitting;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "s")
        return;
      event.preventDefault();
      if (canSubmitRef.current) formRef.current?.requestSubmit();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <form ref={formRef} onSubmit={onSubmit} className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <h1 className="font-display truncate text-2xl font-medium">
              {title}
            </h1>
            {isPublished !== undefined && (
              <StatusBadge isPublished={isPublished} />
            )}
          </div>
          {(preview || viewHref) && (
            <div className="flex flex-wrap items-center gap-2">
              {preview && <PreviewActions {...preview} isDirty={isDirty} />}
              {viewHref && (
                <Button asChild variant="outline" size="sm">
                  {/* Opens a new tab, so a prefetch is wasted work: it would
                      render the public page before the edit being made. */}
                  <Link
                    href={viewHref}
                    target="_blank"
                    rel="noopener"
                    prefetch={false}
                  >
                    <ExternalLink />
                    View on site
                  </Link>
                </Button>
              )}
            </div>
          )}
        </div>

        {/* The new item's own page replaces this one, losing anything typed meanwhile */}
        <div
          inert={isCreating}
          className="grid items-start gap-6 lg:grid-cols-3"
        >
          <div className="min-w-0 space-y-6 lg:col-span-2">{children}</div>
          <div className="min-w-0 space-y-6">{sidebar}</div>
        </div>

        <div className="bg-background/95 supports-[backdrop-filter]:bg-background/80 sticky bottom-0 z-10 -mx-6 flex items-center justify-end gap-2 border-t px-6 py-4 backdrop-blur">
          {isDirty && (
            <span className="text-muted-foreground mr-auto text-sm">
              Unsaved changes
            </span>
          )}
          <Button
            type="button"
            variant="outline"
            onClick={() => guardLeave(onCancel)}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={!isDirty || isSubmitting}>
            {isSubmitting && <LoaderCircle className="animate-spin" />}
            {submitLabel}
          </Button>
        </div>
      </form>

      {leaveModal}
    </>
  );
};
