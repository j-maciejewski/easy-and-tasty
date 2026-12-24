"use client";

import { Flag } from "lucide-react";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";

import { Button } from "@/components/ui";

import { LoadFailed } from "../LoadFailed";

// Fetched on intent and rendered on click, like cook mode
const loadDialog = () => import("./ReportMistakeDialog");
const ReportMistakeDialog = dynamic(() =>
  loadDialog().then(
    (m) => m.default,
    () => LoadFailed,
  ),
);

export const ReportMistake = ({ recipeId }: { recipeId: number }) => {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const preload = () => void loadDialog().catch(() => {});

  return (
    <div className="mt-6 print:hidden">
      <Button
        ref={buttonRef}
        variant="link"
        className="text-muted-foreground hover:text-foreground h-auto px-0! py-1 font-normal"
        aria-haspopup="dialog"
        aria-expanded={open}
        onPointerEnter={preload}
        onFocus={preload}
        onTouchStart={preload}
        onClick={() => {
          setHasOpened(true);
          setOpen(true);
        }}
      >
        <Flag aria-hidden />
        Report a mistake
      </Button>
      {hasOpened && (
        <ReportMistakeDialog
          recipeId={recipeId}
          open={open}
          onOpenChange={setOpen}
          returnFocus={() => buttonRef.current?.focus()}
        />
      )}
    </div>
  );
};
