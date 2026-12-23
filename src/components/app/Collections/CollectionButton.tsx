"use client";

import { FolderPlus } from "lucide-react";
import { useRef, useState } from "react";

import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui";

import {
  LazyCollectionPicker,
  preloadCollectionPicker,
} from "./LazyCollectionPicker";

/** Opens the collection picker for a recipe the reader has saved */
export const CollectionButton = ({
  recipeId,
  className,
}: {
  recipeId: number;
  className?: string;
}) => {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            ref={buttonRef}
            variant="ghost"
            className={className}
            aria-label="Add to a collection"
            aria-haspopup="dialog"
            aria-expanded={open}
            onPointerEnter={preloadCollectionPicker}
            onFocus={preloadCollectionPicker}
            onTouchStart={preloadCollectionPicker}
            onClick={() => {
              setHasOpened(true);
              setOpen(true);
            }}
          >
            <FolderPlus className="absolute size-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Add to a collection</TooltipContent>
      </Tooltip>
      {hasOpened && (
        <LazyCollectionPicker
          recipeId={recipeId}
          open={open}
          onOpenChange={setOpen}
          returnFocus={() => buttonRef.current?.focus()}
        />
      )}
    </>
  );
};
