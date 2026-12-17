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

import { GenericConfirmModal } from "@/components/dashboard/modals";
import { StatusBadge } from "@/components/dashboard/tables/shared/StatusBadge";
import { Button } from "@/components/ui";
import {
  useReturnTo,
  useUnsavedChangesWarning,
  withReturnTo,
} from "@/utils/dashboard";

import { PreviewActions, type PreviewTarget } from "./PreviewActions";

interface UseEditorSubmitOptions<V extends FieldValues> {
  form: UseFormReturn<V>;
  id?: number;
  listPath: string;
  getEditPath: (id: number) => string;
  onCreate: (values: V, onSuccess: (id?: number) => void) => unknown;
  onUpdate: (id: number, values: V, onSuccess: () => void) => unknown;
  onSubmit?: () => void;
}

// Creating navigates to the new entity's editor, keeping the list it came from
// as the return target.
export function useEditorSubmit<V extends FieldValues>({
  form,
  id,
  listPath,
  getEditPath,
  onCreate,
  onUpdate,
  onSubmit,
}: UseEditorSubmitOptions<V>) {
  const router = useRouter();
  const returnTo = useReturnTo(listPath);

  return {
    onCancel: () => router.push(returnTo),
    onSubmit: form.handleSubmit(async (values) => {
      const done = () => {
        form.reset(values);
        onSubmit?.();
      };

      if (id !== undefined) {
        await onUpdate(id, values, done);
      } else {
        await onCreate(values, (newId) => {
          done();
          router.replace(
            newId ? withReturnTo(getEditPath(newId), returnTo) : returnTo,
          );
        });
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
  onCancel: () => void;
  onSubmit: React.FormEventHandler<HTMLFormElement>;
  children: React.ReactNode;
  sidebar: React.ReactNode;
}

export const EditorLayout = ({
  title,
  isPublished,
  viewHref,
  preview,
  submitLabel = "Save",
  onCancel,
  onSubmit,
  children,
  sidebar,
}: EditorLayoutProps) => {
  const router = useRouter();
  const { isDirty, isSubmitting } = useFormState();
  const [pendingLeave, setPendingLeave] = useState<(() => void) | null>(null);

  useUnsavedChangesWarning(isDirty, (href) =>
    setPendingLeave(() => () => router.push(href)),
  );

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

  const handleCancel = () => {
    if (isDirty) setPendingLeave(() => onCancel);
    else onCancel();
  };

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

        <div className="grid items-start gap-6 lg:grid-cols-3">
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
            onClick={handleCancel}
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

      <GenericConfirmModal
        title="Discard unsaved changes?"
        description="Your changes will be lost if you leave this page."
        confirmText="Discard"
        closeText="Keep editing"
        open={pendingLeave !== null}
        handleClose={() => setPendingLeave(null)}
        handleConfirm={() => {
          pendingLeave?.();
          setPendingLeave(null);
        }}
      />
    </>
  );
};
