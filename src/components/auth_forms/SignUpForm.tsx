"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";

import { register } from "@/actions/auth";
import { Button, Label } from "@/components/ui";

import { AuthFormWrapper } from "./AuthFormWrapper";
import { AuthInput } from "./AuthInput";
import {
  type AuthFormProps,
  FieldErrors,
  FormAlert,
  GoogleSignIn,
  useCallbackUrl,
  VIEWS,
  ViewLink,
} from "./shared";

export const SignUpForm = ({ setView, type, notice }: AuthFormProps) => {
  const router = useRouter();
  const callbackUrl = useCallbackUrl(type);
  const [state, formAction, isPending] = useActionState(register, undefined);
  const formError = state?.errors?._form?.[0];
  const fieldErrors = state?.errors;

  useEffect(() => {
    if (state?.success) router.push("/login?registered=true");
  }, [state?.success, router.push]);

  return (
    <AuthFormWrapper
      type={type}
      notice={notice}
      title="Sign up"
      description="Enter your details to create your account."
    >
      {formError && <FormAlert variant="error">{formError}</FormAlert>}
      <form className="grid gap-4" action={formAction}>
        <div className="grid gap-2">
          <Label htmlFor="name">Name</Label>
          <AuthInput name="name" placeholder="Max" required />
          <FieldErrors messages={fieldErrors?.name} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <AuthInput
            name="email"
            type="email"
            placeholder="max@example.com"
            required
          />
          <FieldErrors messages={fieldErrors?.email} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <AuthInput name="password" type="password" />
          <FieldErrors messages={fieldErrors?.password} />
        </div>
        <Button
          type="submit"
          className="w-full font-semibold"
          disabled={isPending}
        >
          Create an account
        </Button>
      </form>
      <GoogleSignIn callbackUrl={callbackUrl} />
      <div className="mt-4 text-center text-sm">
        Already have an account?{" "}
        <ViewLink
          text="Log in"
          view={VIEWS.LOGIN}
          type={type}
          setView={setView}
        />
      </div>
    </AuthFormWrapper>
  );
};
