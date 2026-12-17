"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";

import { resetPassword } from "@/actions/auth";
import { Button, Label } from "@/components/ui";
import { Path } from "@/config/paths";

import { AuthFormWrapper } from "./AuthFormWrapper";
import { AuthInput } from "./AuthInput";
import { AuthLink } from "./AuthLink";
import { FieldErrors, FormAlert } from "./shared";

export const NewPasswordForm = ({ token }: { token: string }) => {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    resetPassword,
    undefined,
  );
  const formError = state?.errors?._form?.[0];

  useEffect(() => {
    if (state?.success) router.push(`${Path.LOGIN}?reset=true`);
  }, [state?.success, router.push]);

  return (
    <AuthFormWrapper
      type="page"
      title="Set a new password"
      description="Choose a new password for your account."
    >
      {formError && (
        <FormAlert variant="error">
          {formError}{" "}
          <AuthLink text="Request a new link" href={Path.RESET_PASSWORD} />
        </FormAlert>
      )}
      <form className="grid gap-4" action={formAction}>
        <input type="hidden" name="token" value={token} />
        <div className="grid gap-2">
          <Label htmlFor="password">New password</Label>
          <AuthInput name="password" type="password" required />
          <FieldErrors messages={state?.errors?.password} />
        </div>
        <Button
          type="submit"
          className="w-full font-semibold"
          disabled={isPending}
        >
          Update password
        </Button>
      </form>
      <div className="mt-4 text-center text-sm">
        <AuthLink text="Back to log in" href={Path.LOGIN} />
      </div>
    </AuthFormWrapper>
  );
};
