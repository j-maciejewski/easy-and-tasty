"use client";

import clsx from "clsx";
import { Menu, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Path } from "@/config/paths";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import logo from "@/public/logo.png";

import { AccountMenu } from "./AccountMenu";
import { MobileNavigation } from "./MobileNavigation";
import { MobileSearch } from "./MobileSearch";

interface MobileHeaderProps {
  navigation: HeaderNavigation;
}

export const MobileHeader = ({ navigation }: MobileHeaderProps) => {
  const scrollDirection = useScrollDirection();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNavigationOpen, setIsNavigationOpen] = useState(false);

  useEffect(() => {
    if (isSearchOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isSearchOpen]);

  useEffect(() => {
    if (isNavigationOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isNavigationOpen]);

  useEffect(() => {
    const eventController = new AbortController();

    window.addEventListener(
      "resize",
      () => {
        if (window.innerWidth > 768) {
          setIsSearchOpen(false);
          setIsNavigationOpen(false);
        }
      },
      { signal: eventController.signal },
    );

    return () => eventController.abort();
  }, []);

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
            <Image
              src={logo}
              alt="Easy and Tasty logo"
              height={28}
              className="h-7 w-auto"
              loading="eager"
              sizes="160px"
            />
          </Link>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              className="relative size-10 rounded-full"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open recipe search"
            >
              <Search className="absolute size-5" />
            </Button>
            <Button
              variant="ghost"
              className="relative size-10 rounded-full"
              onClick={() => setIsNavigationOpen(true)}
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
      {isSearchOpen && (
        <MobileSearch handleClose={() => setIsSearchOpen(false)} />
      )}
      {isNavigationOpen && (
        <MobileNavigation
          navigation={navigation}
          handleClose={() => setIsNavigationOpen(false)}
        />
      )}
    </>
  );
};
