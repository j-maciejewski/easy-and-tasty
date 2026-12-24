"use client";

import { Printer } from "lucide-react";

import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui";

export const PrintButton = () => (
  <Tooltip>
    <TooltipTrigger asChild>
      <Button
        variant="ghost"
        className="size-10"
        aria-label="Print recipe"
        onClick={() => window.print()}
      >
        <Printer className="absolute size-4" />
      </Button>
    </TooltipTrigger>
    <TooltipContent>Print recipe</TooltipContent>
  </Tooltip>
);
