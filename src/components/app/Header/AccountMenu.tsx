"use client";

import { User } from "lucide-react";
import dynamic from "next/dynamic";

import { AuthDialogContent } from "@/components/auth_forms";
import {
  Avatar,
  AvatarFallback,
  Button,
  Dialog,
  DialogTrigger,
} from "@/components/ui";
import { useSession } from "@/hooks";

const AvatarPlaceholder = () => (
  <div className="skeleton size-10 rounded-full" />
);

// The dropdown (radix menu + floating-ui) is only shown to signed-in users
const AvatarDropdown = dynamic(
  () =>
    import("./SignedInMenu").then(
      (m) => m.SignedInMenu,
      () => AvatarPlaceholder,
    ),
  { ssr: false, loading: AvatarPlaceholder },
);

export const AccountMenu = () => {
  const session = useSession();

  if (session.status === "loading") {
    return <AvatarPlaceholder />;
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
