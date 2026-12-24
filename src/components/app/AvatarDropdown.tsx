import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Bookmark,
  LayoutDashboardIcon as Dashboard,
  EyeOff,
  History,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { Session } from "next-auth";
import { signOut } from "next-auth/react";
import { startTransition, useState } from "react";

import {
  LazyAvoidPicker,
  loadAvoidPicker,
} from "@/components/app/AvoidedIngredients/LazyAvoidPicker";
import { preloadOnIntent } from "@/components/app/preloadOnIntent";
import { toast } from "@/components/app/toast";
import {
  Avatar,
  AvatarFallback,
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui";
import { clearOfflinePages } from "@/lib/pwa";
import { cn } from "@/lib/utils";
import { useTRPC } from "@/trpc/react";

const itemClassName =
  "focus:bg-muted focus:text-foreground gap-3 rounded-xl px-3 py-2.5 font-medium";

const links = [
  { href: "/dashboard", icon: Dashboard, label: "Dashboard", staffOnly: true },
  { href: "/bookmarks", icon: Bookmark, label: "Saved recipes" },
  { href: "/recently-viewed", icon: History, label: "Recently viewed" },
];

export const AvatarDropdown = ({ user }: { user: Session["user"] }) => {
  const api = useTRPC();
  const [open, setOpen] = useState(false);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const queryClient = useQueryClient();
  // Fetched on first open rather than on every page load
  const { data: isSubscribed } = useQuery(
    api.authenticated.user.isSubscribedToDigest.queryOptions(undefined, {
      enabled: open,
    }),
  );
  const setDigest = useMutation(
    api.authenticated.user.setDigestSubscription.mutationOptions({
      onSuccess: (_, subscribed) => {
        queryClient.setQueryData(
          api.authenticated.user.isSubscribedToDigest.queryKey(),
          subscribed,
        );
        toast.success(
          subscribed
            ? "You'll get new recipes by email every week"
            : "Weekly email turned off",
        );
      },
      onError: () => toast.error("Couldn't update your email settings"),
    }),
  );

  const avatar = (
    <Avatar className="size-10">
      <AvatarFallback className="bg-primary/10 text-primary font-display font-medium">
        {user.name ? user.name.charAt(0).toUpperCase() : ""}
      </AvatarFallback>
    </Avatar>
  );

  return (
    <>
      <DropdownMenu modal={false} open={open} onOpenChange={setOpen}>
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
            className={itemClassName}
            {...preloadOnIntent(loadAvoidPicker)}
            onSelect={() => startTransition(() => setIsPickerOpen(true))}
          >
            <EyeOff />
            Hide what I can't eat
          </DropdownMenuItem>
          <DropdownMenuCheckboxItem
            className={cn(itemClassName, "pl-9")}
            checked={isSubscribed ?? false}
            disabled={isSubscribed === undefined || setDigest.isPending}
            onSelect={(event) => event.preventDefault()}
            onCheckedChange={(checked) => setDigest.mutate(checked)}
          >
            Weekly recipe email
          </DropdownMenuCheckboxItem>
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
      {isPickerOpen && (
        <LazyAvoidPicker onClose={() => setIsPickerOpen(false)} />
      )}
    </>
  );
};
