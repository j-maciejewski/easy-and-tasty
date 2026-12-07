"use client";

import { User } from "lucide-react";
import dynamic from "next/dynamic";
import { useSession } from "next-auth/react";

import { AuthDialogContent } from "@/components/auth_forms/AuthDialogContent";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";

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
          aria-label="Log in or sign up"
        >
          <Avatar className="size-10">
            <AvatarFallback>
              <User className="size-4.5" />
            </AvatarFallback>
          </Avatar>
        </Button>
      </DialogTrigger>
      <AuthDialogContent title="Log in or sign up" />
    </Dialog>
  );
};
