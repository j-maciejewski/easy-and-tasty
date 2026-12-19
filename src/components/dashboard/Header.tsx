"use client";

import { ExternalLink } from "lucide-react";
import Link from "next/link";

import { ToggleThemeButton } from "@/components/app";
import { Button, Separator, SidebarTrigger } from "@/components/ui";
import { Path } from "@/config/paths";

import { Breadcrumbs } from "./Breadcrumbs";

export const Header = () => {
  return (
    <header className="bg-background/95 supports-backdrop-filter:bg-background/80 sticky top-0 z-10 border-b backdrop-blur">
      <div className="flex h-14 items-center gap-2 px-4 sm:px-6">
        <SidebarTrigger className="text-muted-foreground hover:text-foreground -ml-2 size-8" />
        <Separator
          orientation="vertical"
          className="mr-2 ml-1 data-[orientation=vertical]:h-5"
        />
        <div className="mr-auto min-w-0">
          <Breadcrumbs />
        </div>
        <Button
          variant="ghost"
          size="sm"
          asChild
          className="text-muted-foreground hover:text-foreground"
        >
          <Link href={Path.HOME} target="_blank" rel="noopener noreferrer">
            <ExternalLink />
            <span className="hidden sm:inline">View site</span>
          </Link>
        </Button>
        <ToggleThemeButton />
      </div>
    </header>
  );
};
