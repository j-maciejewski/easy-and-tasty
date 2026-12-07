import React from "react";

import { GenericConfirmModal } from "@/components/dashboard/modals/GenericConfirmModal";
import { GenericModal } from "@/components/dashboard/modals/GenericModal";

// biome-ignore lint/suspicious/noExplicitAny: explanation
interface FormConfig<TFormProps = any> {
  addTitle?: string;
  editTitle?: string;
  modalClassName?: string;
  form: React.ComponentType<
    TFormProps & { onSubmit: () => void | Promise<void> }
  >;
  // biome-ignore lint/suspicious/noExplicitAny: explanation
  getFormProps?: (action: any) => TFormProps;
}

interface ConfirmConfig {
  title: string;
  description?: string;
  /** Defaults to "Publish" / "Unpublish" / "Delete" based on the action. */
  confirmText?: string;
  /** Defaults to "destructive" for delete, "default" otherwise. */
  confirmVariant?: "default" | "destructive";
  /**
   * Return a promise to keep the dialog open (with a pending state) until the
   * action finishes; a rejected promise keeps it open and shows a toast.
   */
  // biome-ignore lint/suspicious/noExplicitAny: explanation
  onConfirm: (action: any) => unknown;
}

const confirmDefaults = {
  publish: { confirmText: "Publish", confirmVariant: "default" },
  unpublish: { confirmText: "Unpublish", confirmVariant: "default" },
  delete: { confirmText: "Delete", confirmVariant: "destructive" },
} as const;

interface TableModalsConfig {
  form?: FormConfig;
  publish?: ConfirmConfig;
  unpublish?: ConfirmConfig;
  delete?: ConfirmConfig;
}

interface TableModalsProps<TAction> {
  action: TAction | null;
  onClose: () => void;
  config: TableModalsConfig;
}

export const TableModals = <TAction extends { type: string }>({
  action,
  onClose,
  config,
}: TableModalsProps<TAction>) => {
  if (!action) return null;

  const type = action.type as keyof TableModalsConfig | "add" | "edit";

  // Form modals (add/edit)
  if (type === "add" || type === "edit") {
    const formConfig = config.form;
    if (!formConfig) return null;

    const FormComponent = formConfig.form;
    const formProps = formConfig.getFormProps?.(action) ?? {};
    const title =
      type === "add"
        ? formConfig.addTitle || "Add"
        : formConfig.editTitle || "Edit";

    return (
      <GenericModal
        title={title}
        open={true}
        handleClose={onClose}
        className={formConfig.modalClassName}
        content={<FormComponent {...formProps} onSubmit={onClose} />}
      />
    );
  }

  if (type === "publish" || type === "unpublish" || type === "delete") {
    const confirmConfig = config[type];
    if (!confirmConfig) return null;

    return (
      <GenericConfirmModal
        title={confirmConfig.title}
        description={confirmConfig.description}
        confirmText={
          confirmConfig.confirmText ?? confirmDefaults[type].confirmText
        }
        confirmVariant={
          confirmConfig.confirmVariant ?? confirmDefaults[type].confirmVariant
        }
        open={true}
        handleClose={onClose}
        handleConfirm={() => confirmConfig.onConfirm(action)}
      />
    );
  }

  return null;
};
