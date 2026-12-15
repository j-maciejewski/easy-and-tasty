import React from "react";

import { GenericConfirmModal } from "@/components/dashboard/modals/GenericConfirmModal";
import { GenericModal } from "@/components/dashboard/modals/GenericModal";

type FormActionType = "add" | "edit";
type ConfirmActionType = "publish" | "unpublish" | "delete";

// Unlike Extract, the intersection also narrows members whose `type` is a
// union, e.g. `{ type: "publish" | "edit"; id: number }`.
type ActionOfType<TAction, TType extends string> = TAction & { type: TType };

interface FormConfig<TAction, TFormProps> {
  addTitle?: string;
  editTitle?: string;
  modalClassName?: string;
  // NoInfer: infer TFormProps from getFormProps only, then check the form
  // component accepts those props plus onSubmit.
  form: React.ComponentType<
    NoInfer<TFormProps> & { onSubmit: () => void | Promise<void> }
  >;
  getFormProps: (action: ActionOfType<TAction, FormActionType>) => TFormProps;
}

interface ConfirmConfig<TAction> {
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
  onConfirm: (action: ActionOfType<TAction, ConfirmActionType>) => unknown;
}

const confirmDefaults = {
  publish: { confirmText: "Publish", confirmVariant: "default" },
  unpublish: { confirmText: "Unpublish", confirmVariant: "default" },
  delete: { confirmText: "Delete", confirmVariant: "destructive" },
} as const;

interface TableModalsConfig<TAction, TFormProps> {
  form?: FormConfig<TAction, TFormProps>;
  publish?: ConfirmConfig<TAction>;
  unpublish?: ConfirmConfig<TAction>;
  delete?: ConfirmConfig<TAction>;
}

interface TableModalsProps<TAction, TFormProps> {
  action: TAction | null;
  onClose: () => void;
  config: TableModalsConfig<TAction, TFormProps>;
}

const isActionOfType = <TAction extends { type: string }, TType extends string>(
  action: TAction,
  types: readonly TType[],
): action is ActionOfType<TAction, TType> =>
  (types as readonly string[]).includes(action.type);

export const TableModals = <TAction extends { type: string }, TFormProps>({
  action,
  onClose,
  config,
}: TableModalsProps<TAction, TFormProps>) => {
  if (!action) return null;

  if (isActionOfType(action, ["add", "edit"] as const)) {
    const formConfig = config.form;
    if (!formConfig) return null;

    const FormComponent = formConfig.form;
    const formProps = formConfig.getFormProps(action);
    const title =
      action.type === "add"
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

  if (isActionOfType(action, ["publish", "unpublish", "delete"] as const)) {
    const type: ConfirmActionType = action.type;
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
