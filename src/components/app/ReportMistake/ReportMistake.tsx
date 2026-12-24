"use client";

import { Flag } from "lucide-react";
import dynamic from "next/dynamic";

import { Button } from "@/components/ui";

import { LoadFailed } from "../LoadFailed";
import { useLazyDialog } from "../useLazyDialog";

// Fetched on intent and rendered on click, like cook mode
const loadDialog = () => import("./ReportMistakeDialog");
const ReportMistakeDialog = dynamic(() =>
  loadDialog().then(
    (m) => m.default,
    () => LoadFailed,
  ),
);

export const ReportMistake = ({ recipeId }: { recipeId: number }) => {
  const { hasOpened, openDialog, triggerProps, dialogProps } =
    useLazyDialog(loadDialog);

  return (
    <div className="mt-6 print:hidden">
      <Button
        {...triggerProps}
        variant="link"
        className="text-muted-foreground hover:text-foreground h-auto px-0! py-1 font-normal"
        aria-expanded={dialogProps.open}
        onClick={openDialog}
      >
        <Flag aria-hidden />
        Report a mistake
      </Button>
      {hasOpened && (
        <ReportMistakeDialog recipeId={recipeId} {...dialogProps} />
      )}
    </div>
  );
};
