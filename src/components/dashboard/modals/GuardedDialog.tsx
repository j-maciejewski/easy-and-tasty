"use client";

import {
  createContext,
  type ReactNode,
  type RefObject,
  use,
  useEffect,
  useRef,
  useState,
} from "react";

import { Dialog } from "@/components/ui";

import { GenericConfirmModal } from "./GenericConfirmModal";

const DirtyRefContext = createContext<RefObject<boolean> | null>(null);

/** Tells the surrounding `GuardedDialog`, if any, that a form in it has unsaved edits. */
export const useDialogDirty = (isDirty: boolean) => {
  const dirtyRef = use(DirtyRefContext);

  useEffect(() => {
    if (!dirtyRef) return;

    dirtyRef.current = isDirty;
    return () => {
      dirtyRef.current = false;
    };
  }, [dirtyRef, isDirty]);
};

/** A `Dialog` that asks before the user closes it with unsaved edits inside. */
export const GuardedDialog = ({
  open,
  onOpenChange,
  isDirty = false,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isDirty?: boolean;
  children: ReactNode;
}) => {
  const formDirtyRef = useRef(false);
  const [isConfirming, setIsConfirming] = useState(false);

  // A save that finishes while the question is open closes the dialog under it.
  if (!open && isConfirming) setIsConfirming(false);

  return (
    <DirtyRefContext value={formDirtyRef}>
      <Dialog
        open={open}
        onOpenChange={(isOpen) => {
          if (!isOpen && (isDirty || formDirtyRef.current))
            setIsConfirming(true);
          else onOpenChange(isOpen);
        }}
      >
        {children}
      </Dialog>
      <GenericConfirmModal
        title="Discard unsaved changes?"
        description="Your changes will be lost if you close this dialog."
        confirmText="Discard"
        closeText="Keep editing"
        open={isConfirming}
        handleClose={() => setIsConfirming(false)}
        handleConfirm={() => onOpenChange(false)}
      />
    </DirtyRefContext>
  );
};
