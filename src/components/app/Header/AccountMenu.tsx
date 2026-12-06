"use client";

import { User } from "lucide-react";
import dynamic from "next/dynamic";
import { useSession } from "next-auth/react";
import { VisuallyHidden } from "radix-ui";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

// Auth forms (zod + react-hook-form) are only needed once the dialog opens
const AuthModal = dynamic(
  () => import("@/components/auth_forms/AuthModal").then((m) => m.AuthModal),
  { ssr: false, loading: () => <div className="h-96 w-[22rem]" /> },
);

// The dropdown (radix menu + floating-ui) is only shown to signed-in users
const AvatarDropdown = dynamic(
  () => import("@/components/app/AvatarDropdown").then((m) => m.AvatarDropdown),
  {
    ssr: false,
    loading: () => (
      <div className="bg-muted size-10 animate-pulse rounded-full" />
    ),
  },
);

export const AccountMenu = () => {
  const session = useSession();

  if (session.status === "loading") {
    return <div className="bg-muted size-10 animate-pulse rounded-full" />;
  }

  if (session.status === "authenticated") {
    return <AvatarDropdown user={session.data.user} />;
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          className="hover:ring-primary/20 data-[state=open]:ring-primary/30 relative size-10 rounded-full p-0 ring-0 transition-shadow hover:ring-4 data-[state=open]:ring-4"
          aria-label="Open authentication dialog"
        >
          <Avatar className="size-10">
            <AvatarFallback>
              <User className="size-4.5" />
            </AvatarFallback>
          </Avatar>
        </Button>
      </DialogTrigger>
      <DialogContent className="w-fit p-0 *:data-[slot=card]:border-none">
        <VisuallyHidden.Root>
          <DialogTitle>Authentication Modal</DialogTitle>
        </VisuallyHidden.Root>
        <AuthModal />
      </DialogContent>
    </Dialog>
  );
};
