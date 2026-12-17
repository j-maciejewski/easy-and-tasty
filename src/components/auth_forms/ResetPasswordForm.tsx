"use client";

import { useActionState } from "react";

import { requestPasswordReset } from "@/actions/auth";
import { Button, Label, Separator } from "@/components/ui";

import { AuthFormWrapper } from "./AuthFormWrapper";
import { AuthInput } from "./AuthInput";
import { type AuthFormProps, FormAlert, VIEWS, ViewLink } from "./shared";

export const ResetPasswordForm = ({ setView, type, notice }: AuthFormProps) => {
  const [state, formAction, isPending] = useActionState(
    requestPasswordReset,
    undefined,
  );
  const error = state?.errors?._form?.[0] ?? state?.errors?.email?.[0];

  return (
    <AuthFormWrapper
      type={type}
      notice={notice}
      title="Forgot your password?"
      description="Enter the email address linked to your account."
    >
      {state?.success && (
        <FormAlert variant="success">
          If an account exists for this email, you'll receive a reset link
          shortly.
        </FormAlert>
      )}
      {error && <FormAlert variant="error">{error}</FormAlert>}
      <form className="grid gap-4" action={formAction}>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <AuthInput
            name="email"
            type="email"
            placeholder="max@example.com"
            required
          />
        </div>
        <Button
          type="submit"
          className="w-full font-semibold"
          disabled={isPending}
        >
          Send reset link
        </Button>
      </form>
      <div className="mt-4 flex items-center space-x-4 text-center text-sm">
        <div className="grow">
          <ViewLink
            text="Log in"
            view={VIEWS.LOGIN}
            type={type}
            setView={setView}
          />
        </div>
        <Separator orientation="vertical" className="h-4! w-px" />
        <div className="grow">
          <ViewLink
            text="Sign up"
            view={VIEWS.REGISTER}
            type={type}
            setView={setView}
          />
        </div>
      </div>
    </AuthFormWrapper>
  );
};
