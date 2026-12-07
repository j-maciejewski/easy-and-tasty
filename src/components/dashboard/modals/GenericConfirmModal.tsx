"use client";

import { LoaderCircle } from "lucide-react";
import { type MouseEvent, useState } from "react";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export namespace GenericConfirmModal {
  export interface Props {
    title: string;
    description?: string;
    open: boolean;
    closeText?: string;
    confirmText?: string;
    confirmVariant?: "default" | "destructive";
    handleClose: () => void;
    /**
     * May return a promise. If it does, the dialog stays open with a pending
     * state until it settles: it closes (via `handleClose`) on resolve, and
     * stays open with an error toast on reject. A synchronous handler closes
     * the dialog immediately, as before.
     */
    handleConfirm: () => unknown;
  }
}

const isPromiseLike = (value: unknown): value is PromiseLike<unknown> =>
  typeof (value as PromiseLike<unknown> | null)?.then === "function";

export const GenericConfirmModal = ({
  title,
  description,
  open,
  handleClose,
  handleConfirm,
  closeText = "Cancel",
  confirmText = "Confirm",
  confirmVariant = "default",
}: GenericConfirmModal.Props) => {
  const [isPending, setIsPending] = useState(false);

  const onConfirm = async (event: MouseEvent<HTMLButtonElement>) => {
    const result = handleConfirm();
    if (!isPromiseLike(result)) return;

    // Keep the dialog open while the action runs.
    event.preventDefault();
    setIsPending(true);
    try {
      await result;
      handleClose();
    } catch (error) {
      toast.error(
        error instanceof Error && error.message
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsPending(false);
    }
  };

  return (
    <AlertDialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen && !isPending) handleClose();
      }}
      defaultOpen={open !== undefined ? undefined : true}
    >
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          {description && (
            <AlertDialogDescription>{description}</AlertDialogDescription>
          )}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={handleClose} disabled={isPending}>
            {closeText}
          </AlertDialogCancel>
          <AlertDialogAction
            variant={confirmVariant}
            onClick={onConfirm}
            disabled={isPending}
            aria-busy={isPending}
          >
            {isPending && <LoaderCircle className="animate-spin" />}
            {confirmText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
