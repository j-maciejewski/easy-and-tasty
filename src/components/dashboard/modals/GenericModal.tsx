import { DialogContent, DialogHeader, DialogTitle } from "@/components/ui";

import { GuardedDialog } from "./GuardedDialog";

export const GenericModal = ({
  title,
  content,
  open,
  handleClose,
}: {
  title: string;
  content: React.ReactNode;
  open: boolean;
  handleClose: () => void;
}) => (
  <GuardedDialog
    open={open}
    onOpenChange={(isOpen) => {
      if (!isOpen) handleClose();
    }}
  >
    <DialogContent
      className="max-h-[calc(100%-4rem)] overflow-auto sm:max-w-md"
      aria-describedby={undefined}
    >
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
      </DialogHeader>
      {content}
    </DialogContent>
  </GuardedDialog>
);
