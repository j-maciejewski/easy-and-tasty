"use client";

import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState } from "react";

import { resendVerificationEmail } from "@/actions/auth";
import { Google } from "@/components/icons/Google";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Path } from "@/config/paths";
import { safeCallbackUrl } from "@/lib/utils";
import { api } from "@/trpc/react";

import { AuthFormWrapper } from "./AuthFormWrapper";
import { AuthInput } from "./AuthInput";
import { AuthLink } from "./AuthLink";
import { AuthFormProps, VIEWS } from "./types";

const OAUTH_ERROR_MESSAGES: Record<string, string> = {
  OAuthAccountNotLinked:
    "This email is already registered with a password. Log in with your password, or reset it.",
  AccessDenied: "Access was denied. Please try again.",
};

const getAuthErrorMessage = (code: string | null): string | null => {
  if (!code) return null;
  return (
    OAUTH_ERROR_MESSAGES[code] ??
    "We couldn't sign you in. Please try again or use another sign-in method."
  );
};

export const LoginForm = ({ setView, type, notice }: AuthFormProps) => {
  const router = useRouter();
  const utils = api.useUtils();
  const searchParams = useSearchParams();
  const defaultCallbackUrl = type === "page" ? Path.POST_LOGIN : Path.HOME;
  const callbackUrl = safeCallbackUrl(
    searchParams.get("from") || searchParams.get("callbackUrl"),
    defaultCallbackUrl,
  );

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(() =>
    getAuthErrorMessage(searchParams.get("error")),
  );
  const [unverifiedEmail, setUnverifiedEmail] = useState<string | null>(null);
  const [verificationResent, setVerificationResent] = useState(false);
  const registered = searchParams.get("registered") === "true";
  const passwordReset = searchParams.get("reset") === "true";
  const emailVerified = searchParams.get("verified") === "true";

  const handleCredentialsLogIn = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setUnverifiedEmail(null);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error === "EmailNotVerified") {
        setUnverifiedEmail(email);
        setVerificationResent(false);
        return;
      }

      if (result?.error === "TooManyAttempts") {
        setError("Too many sign-in attempts. Please try again later.");
        return;
      }

      if (result?.error) {
        setError("Invalid email or password.");
        return;
      }

      // Comment queries resolve like state from the session cookie, not
      // their input, so cached results from before sign-in are stale.
      void utils.public.comment.invalidate();
      router.push(callbackUrl);
      router.refresh();
    } catch (_error) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendVerification = async () => {
    if (!unverifiedEmail) return;
    setIsLoading(true);

    const result = await resendVerificationEmail(unverifiedEmail);

    if (result?.success) {
      setVerificationResent(true);
    } else {
      setError(result?.errors?._form?.[0] ?? null);
    }
    setIsLoading(false);
  };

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

  return (
    <AuthFormWrapper
      type={type}
      notice={notice}
      title="Log in"
      description="Enter your email and password"
    >
      {registered && (
        <Alert className="mb-4 border-green-500 text-green-500">
          <CheckCircle2 className="h-4 w-4" />
          <AlertDescription>
            Account created successfully. Check your inbox to confirm your
            email, then sign in.
          </AlertDescription>
        </Alert>
      )}
      {passwordReset && (
        <Alert className="mb-4 border-green-500 text-green-500">
          <CheckCircle2 className="h-4 w-4" />
          <AlertDescription>
            Your password has been updated. You can now sign in.
          </AlertDescription>
        </Alert>
      )}
      {emailVerified && (
        <Alert className="mb-4 border-green-500 text-green-500">
          <CheckCircle2 className="h-4 w-4" />
          <AlertDescription>
            Your email has been confirmed. You can now sign in.
          </AlertDescription>
        </Alert>
      )}
      {unverifiedEmail && (
        <Alert className="mb-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            {verificationResent ? (
              "We've sent you a new confirmation link."
            ) : (
              <span>
                Please confirm your email before signing in.{" "}
                <AuthLink
                  text="Resend confirmation email"
                  callback={handleResendVerification}
                />
              </span>
            )}
          </AlertDescription>
        </Alert>
      )}
      {error && (
        <Alert variant="destructive" className="mb-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <form className="grid gap-4" onSubmit={handleCredentialsLogIn}>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <AuthInput
            id="email"
            name="email"
            type="email"
            placeholder="max@example.com"
            required
          />
        </div>
        <div className="grid gap-2">
          <div className="flex items-center">
            <Label htmlFor="password">Password</Label>
            <AuthLink
              text="Forgot password?"
              className="ml-auto inline-block text-sm underline"
              {...(type === "modal"
                ? { callback: () => setView!(VIEWS.FORGOT_PASSWORD) }
                : { href: "/reset-password" })}
            />
          </div>
          <AuthInput id="password" name="password" type="password" required />
        </div>
        <Button type="submit" className="w-full font-semibold">
          Log in
        </Button>
      </form>
      <div className="text-muted-foreground my-4 flex items-center gap-3 text-xs">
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
        Don't have an account?{" "}
        <AuthLink
          text="Sign up"
          {...(type === "modal"
            ? { callback: () => setView!(VIEWS.REGISTER) }
            : { href: "/sign-up" })}
        />
      </div>
    </AuthFormWrapper>
  );
};
