"use client";

import { Printer } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface PrintButtonProps {
  type: "recipe" | "article";
}

export const PrintButton = ({ type }: PrintButtonProps) => (
  <Tooltip>
    <TooltipTrigger asChild>
      <Button
        variant="ghost"
        className="size-10"
        aria-label={`Print ${type}`}
        onClick={() => window.print()}
      >
        <Printer className="absolute size-4" />
      </Button>
    </TooltipTrigger>
    <TooltipContent>Print {type}</TooltipContent>
  </Tooltip>
);
