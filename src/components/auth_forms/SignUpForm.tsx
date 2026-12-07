"use client";

import { AlertCircle } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useActionState, useEffect, useState } from "react";

import { register } from "@/actions/auth";
import { Google } from "@/components/icons/Google";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Path } from "@/config/paths";
import { safeCallbackUrl } from "@/lib/utils";

import { AuthFormWrapper } from "./AuthFormWrapper";
import { AuthInput } from "./AuthInput";
import { AuthLink } from "./AuthLink";
import { AuthFormProps, VIEWS } from "./types";

export const SignUpForm = ({ setView, type }: AuthFormProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultCallbackUrl = type === "page" ? Path.POST_LOGIN : Path.HOME;
  const callbackUrl = safeCallbackUrl(
    searchParams.get("from") || searchParams.get("callbackUrl"),
    defaultCallbackUrl,
  );
  const [state, formAction, isPending] = useActionState(register, undefined);
  const formError = state?.errors?._form?.[0];
  const fieldErrors = state?.errors;

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      await signIn("google", { callbackUrl });
    } catch (error) {
      console.error("Error signing in:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (state?.success) router.push("/login?registered=true");
  }, [state?.success, router.push]);

  return (
    <AuthFormWrapper
      type={type}
      title="Sign up"
      titleClassName="text-xl"
      description="Enter your details to create your account."
    >
      {formError && (
        <Alert variant="destructive" className="mb-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{formError}</AlertDescription>
        </Alert>
      )}
      <form className="grid gap-4" action={formAction}>
        <div className="grid gap-2">
          <Label htmlFor="name">Name</Label>
          <AuthInput name="name" placeholder="Max" required />
          {fieldErrors?.name?.map((message) => (
            <p key={message} className="text-destructive text-sm">
              {message}
            </p>
          ))}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <AuthInput
            name="email"
            type="email"
            placeholder="max@example.com"
            required
          />
          {fieldErrors?.email?.map((message) => (
            <p key={message} className="text-destructive text-sm">
              {message}
            </p>
          ))}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <AuthInput name="password" type="password" />
          {fieldErrors?.password?.map((message) => (
            <p key={message} className="text-destructive text-sm">
              {message}
            </p>
          ))}
        </div>
        <Button
          type="submit"
          className="w-full font-semibold"
          disabled={isPending}
        >
          Create an account
        </Button>
      </form>
      <div className="text-muted-foreground my-4 flex items-center gap-3 text-xs tracking-wide">
        <Separator className="flex-1" />
        <span>or</span>
        <Separator className="flex-1" />
      </div>
      <Button
        type="button"
        variant="outline"
        className="flex w-full items-center justify-center gap-2"
        onClick={handleGoogleSignIn}
        disabled={isLoading}
      >
        <Google className="h-5 w-5" />
        Continue with Google
      </Button>
      <div className="mt-4 text-center text-sm">
        Already have an account?{" "}
        <AuthLink
          text="Log in"
          {...(type === "modal"
            ? { callback: () => setView!(VIEWS.LOGIN) }
            : { href: "/login" })}
        />
      </div>
    </AuthFormWrapper>
  );
};
