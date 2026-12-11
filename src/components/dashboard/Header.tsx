"use client";

import { ExternalLink } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Path } from "@/config/paths";

import { Breadcrumbs } from "./Breadcrumbs";
import { ToggleThemeButton } from "./ToggleThemeButton";

export const Header = () => {
  return (
    <header className="bg-background border-b">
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
