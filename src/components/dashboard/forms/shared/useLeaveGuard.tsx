import { useRouter } from "next/navigation";
import { useState } from "react";

import { GenericConfirmModal } from "@/components/dashboard/modals";
import { useUnsavedChangesWarning } from "@/utils/dashboard";

/** Asks before leaving the page with unsaved edits. Render `leaveModal` on the page. */
export const useLeaveGuard = (isDirty: boolean) => {
  const router = useRouter();
  const [pendingLeave, setPendingLeave] = useState<(() => void) | null>(null);

  useUnsavedChangesWarning(isDirty, (href) =>
    setPendingLeave(() => () => router.push(href)),
  );

  return {
    guardLeave: (leave: () => void) => {
      if (isDirty) setPendingLeave(() => leave);
      else leave();
    },
    leaveModal: (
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
    ),
  };
};
