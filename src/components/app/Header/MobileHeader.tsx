"use client";

import clsx from "clsx";
import { Menu, Search } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

import { Button } from "@/components/ui";
import { Path } from "@/config/paths";
import { useScrollDirection } from "@/hooks";

import { Logo } from "../Logo";
import { AccountMenu } from "./AccountMenu";
import { useMobileOverlay } from "./useMobileOverlay";

const loadSearch = () => import("./MobileSearch").then((m) => m.MobileSearch);
const loadNavigation = () =>
  import("./MobileNavigation").then((m) => m.MobileNavigation);

export const MobileHeader = ({
  navigation,
}: {
  navigation: HeaderNavigation;
}) => {
  const scrollDirection = useScrollDirection();
  const search = useMobileOverlay(loadSearch);
  const menu = useMobileOverlay(loadNavigation);
  const { close: closeSearch } = search;
  const { close: closeMenu } = menu;

  useEffect(() => {
    const eventController = new AbortController();
    window.addEventListener(
      "resize",
      () => {
        if (window.innerWidth >= 768) {
          closeSearch();
          closeMenu();
        }
      },
      { signal: eventController.signal },
    );

    return () => eventController.abort();
  }, [closeSearch, closeMenu]);

  return (
    <>
      <header
        className={clsx(
          "bg-card/90 supports-[backdrop-filter]:bg-card/75 border-border/70 fixed top-0 z-50 w-full border-b backdrop-blur-lg backdrop-saturate-150 transition-transform duration-300 md:hidden print:hidden",
          scrollDirection === "down" ? "-translate-y-full" : "translate-y-0",
        )}
      >
        <div className="mx-auto flex h-16 max-w-250 items-center justify-between px-4">
          <Link href={Path.HOME} className="flex items-center">
            <Logo className="h-7" />
          </Link>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              className="relative size-10 rounded-full"
              {...search.triggerProps}
              aria-label="Open recipe search"
            >
              <Search className="absolute size-5" />
            </Button>
            <Button
              variant="ghost"
              className="relative size-10 rounded-full"
              {...menu.triggerProps}
              aria-label="Open navigation menu"
            >
              <Menu className="absolute size-5" />
            </Button>
            <div className="ml-1">
              <AccountMenu />
            </div>
          </div>
        </div>
      </header>
      {search.Overlay && <search.Overlay {...search.overlayProps} />}
      {menu.Overlay && (
        <menu.Overlay navigation={navigation} {...menu.overlayProps} />
      )}
    </>
  );
};
