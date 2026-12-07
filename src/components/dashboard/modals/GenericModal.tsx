import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export namespace GenericModal {
  export interface Props {
    title: string;
    description?: React.ReactNode;
    content: React.ReactNode;
    open: boolean;
    handleClose: () => void;
    className?: string;
  }
}

export const GenericModal = ({
  title,
  description,
  content,
  open,
  handleClose,
  className,
}: GenericModal.Props) => {
  const isControlled = open !== undefined;

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) handleClose();
      }}
      defaultOpen={isControlled ? undefined : true}
    >
      <DialogContent
        className={
          className ?? "max-h-[calc(100%-4rem)] overflow-auto sm:max-w-md"
        }
        {...(description ? {} : { "aria-describedby": undefined })}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        {content}
      </DialogContent>
    </Dialog>
  );
};
