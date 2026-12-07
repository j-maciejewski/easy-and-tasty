"use client";

import { LoaderCircle } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { VisuallyHidden } from "radix-ui";

import { DialogContent, DialogTitle } from "@/components/ui/dialog";
import logo from "@/public/logo.png";

const AuthModalSkeleton = () => (
  <div className="flex h-[32rem] flex-col items-center px-6 pt-6">
    <Image src={logo} alt="" className="mb-2" height={40} />
    <div className="flex grow items-center">
      <LoaderCircle className="text-primary size-6 animate-spin" />
    </div>
  </div>
);

// Auth forms (zod + react-hook-form) are only needed once the dialog opens
const AuthModal = dynamic(
  () => import("@/components/auth_forms/AuthModal").then((m) => m.AuthModal),
  { ssr: false, loading: AuthModalSkeleton },
);

interface AuthDialogContentProps {
  title: string;
  notice?: string;
}

export const AuthDialogContent = ({
  title,
  notice,
}: AuthDialogContentProps) => (
  <DialogContent
    data-view="auth"
    aria-describedby={undefined}
    className="from-primary/20 bg-card max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto bg-linear-to-b p-0 sm:max-w-md"
  >
    <VisuallyHidden.Root>
      <DialogTitle>{title}</DialogTitle>
    </VisuallyHidden.Root>
    <AuthModal notice={notice} />
  </DialogContent>
);
