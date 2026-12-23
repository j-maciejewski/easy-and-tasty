"use client";

import { LoaderCircle } from "lucide-react";
import dynamic from "next/dynamic";
import { VisuallyHidden } from "radix-ui";

import { Logo } from "@/components/app";
import { LoadFailed } from "@/components/app/LoadFailed";
import { DialogContent, DialogTitle } from "@/components/ui";

const AuthModalSkeleton = () => (
  <div className="flex h-[32rem] flex-col items-center px-6 pt-6">
    <Logo title="" className="mb-2 h-10" />
    <div className="flex grow items-center">
      <LoaderCircle className="text-primary size-6 animate-spin" />
    </div>
  </div>
);

// Auth forms (zod + react-hook-form) are only needed once the dialog opens
const AuthModal = dynamic(
  () =>
    import("@/components/auth_forms/AuthModal").then(
      (m) => m.AuthModal,
      () => LoadFailed,
    ),
  { ssr: false, loading: AuthModalSkeleton },
);

export const AuthDialogContent = ({
  title,
  notice,
}: {
  title: string;
  notice?: string;
}) => (
  <DialogContent
    data-view="auth"
    aria-describedby={undefined}
    className="bg-card max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto p-0 sm:max-w-md"
  >
    <VisuallyHidden.Root>
      <DialogTitle>{title}</DialogTitle>
    </VisuallyHidden.Root>
    <AuthModal notice={notice} />
  </DialogContent>
);
