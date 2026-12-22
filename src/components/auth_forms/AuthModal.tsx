"use client";

import { useState } from "react";

import { TRPCReactProvider } from "@/trpc/react";

import { LoginForm } from "./LoginForm";
import { ResetPasswordForm } from "./ResetPasswordForm";
import { SignUpForm } from "./SignUpForm";
import { VIEWS } from "./shared";

export const AuthModal = ({ notice }: { notice?: string }) => {
  const [view, setView] = useState<VIEWS>(VIEWS.LOGIN);

  const View =
    view === VIEWS.REGISTER
      ? SignUpForm
      : view === VIEWS.FORGOT_PASSWORD
        ? ResetPasswordForm
        : LoginForm;

  return (
    <TRPCReactProvider>
      <View type="modal" setView={setView} notice={notice} />
    </TRPCReactProvider>
  );
};
