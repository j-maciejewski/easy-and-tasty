"use client";

import { FolderPlus } from "lucide-react";

import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui";

import { useLazyDialog } from "../useLazyDialog";
import {
  LazyCollectionPicker,
  loadCollectionPicker,
} from "./LazyCollectionPicker";

/** Opens the collection picker for a recipe the reader has saved */
export const CollectionButton = ({ recipeId }: { recipeId: number }) => {
  const { hasOpened, openDialog, triggerProps, dialogProps } =
    useLazyDialog(loadCollectionPicker);

  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            {...triggerProps}
            variant="ghost"
            className="size-10"
            aria-label="Add to a collection"
            aria-expanded={dialogProps.open}
            onClick={openDialog}
          >
            <FolderPlus className="absolute size-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Add to a collection</TooltipContent>
      </Tooltip>
      {hasOpened && (
        <LazyCollectionPicker recipeId={recipeId} {...dialogProps} />
      )}
    </>
  );
};
