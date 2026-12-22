import { Menu } from "lucide-react";

import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui";

export interface TableAction {
  label: string;
  onClick: () => void;
  variant?: "default" | "destructive";
}

export const TableDropdownActions = ({
  label,
  actions,
}: {
  /** Names the row the menu belongs to. */
  label: string;
  actions: TableAction[];
}) => (
  <DropdownMenu modal={false}>
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" className="h-8 w-8 p-0">
        <span className="sr-only">Open menu for {label}</span>
        <Menu className="h-4 w-4" />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      {actions.map((action, index) => (
        <DropdownMenuItem
          key={index}
          onClick={action.onClick}
          className={
            action.variant === "destructive"
              ? "text-destructive focus:text-destructive"
              : ""
          }
        >
          {action.label}
        </DropdownMenuItem>
      ))}
    </DropdownMenuContent>
  </DropdownMenu>
);
