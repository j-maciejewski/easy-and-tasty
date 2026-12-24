import {
  Bookmark,
  LayoutDashboardIcon as Dashboard,
  History,
  LogOut,
  Settings,
} from "lucide-react";
import Link from "next/link";
import { Session } from "next-auth";
import { signOut } from "next-auth/react";

import {
  Avatar,
  AvatarFallback,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui";
import { Path } from "@/config/paths";
import { DEFAULT_AVATAR } from "@/constants/avatars";
import { clearOfflinePages } from "@/lib/pwa";

const itemClassName =
  "focus:bg-muted focus:text-foreground gap-3 rounded-xl px-3 py-2.5 font-medium";

const links = [
  { href: "/dashboard", icon: Dashboard, label: "Dashboard", staffOnly: true },
  { href: "/bookmarks", icon: Bookmark, label: "Saved recipes" },
  { href: "/recently-viewed", icon: History, label: "Recently viewed" },
  { href: Path.ACCOUNT, icon: Settings, label: "Your account" },
];

export const AvatarDropdown = ({ user }: { user: Session["user"] }) => {
  const avatar = (
    <Avatar className="size-10">
      <AvatarFallback className="bg-primary/10 text-xl">
        {user.avatar ?? DEFAULT_AVATAR}
      </AvatarFallback>
    </Avatar>
  );

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="data-[state=open]:ring-primary/30 hover:ring-primary/20 relative size-10 rounded-full p-0 ring-0 transition-shadow hover:ring-4 data-[state=open]:ring-4"
          aria-label="Open user menu"
        >
          {avatar}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="border-border/70 w-64 rounded-2xl p-2 shadow-[0_18px_40px_-20px_rgb(42_33_28/0.4)]"
        align="end"
        sideOffset={8}
        forceMount
      >
        <DropdownMenuLabel className="flex items-center gap-3 px-3 py-2.5 font-normal">
          {avatar}
          <div className="flex min-w-0 flex-col gap-1">
            <p className="font-display truncate text-sm leading-none font-medium">
              {user.name}
            </p>
            <p className="text-muted-foreground truncate text-xs leading-none">
              {user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="mx-1 my-1.5" />
        {links.map(
          ({ href, icon: Icon, label, staffOnly }) =>
            (!staffOnly || user.role !== "viewer") && (
              <DropdownMenuItem key={href} asChild className={itemClassName}>
                <Link href={href}>
                  <Icon />
                  {label}
                </Link>
              </DropdownMenuItem>
            ),
        )}
        <DropdownMenuSeparator className="mx-1 my-1.5" />
        <DropdownMenuItem
          variant="destructive"
          className={itemClassName}
          onClick={async () => {
            await clearOfflinePages();
            await signOut();
          }}
        >
          <LogOut />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
