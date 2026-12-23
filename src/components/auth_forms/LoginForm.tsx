"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState } from "react";

import { resendVerificationEmail } from "@/actions/auth";
import { Button, Label } from "@/components/ui";
import { refreshSession } from "@/hooks";
import { useTRPC } from "@/trpc/react";

import { AuthFormWrapper } from "./AuthFormWrapper";
import { AuthInput } from "./AuthInput";
import { AuthLink } from "./AuthLink";
import {
  type AuthFormProps,
  FormAlert,
  GoogleSignIn,
  useCallbackUrl,
  VIEWS,
  ViewLink,
} from "./shared";

const OAUTH_ERROR_MESSAGES: Record<string, string> = {
  OAuthAccountNotLinked:
    "This email is already registered with a password. Log in with your password, or reset it.",
  AccessDenied: "Access was denied. Please try again.",
};

const SUCCESS_MESSAGES: Record<string, string> = {
  registered: "Check your inbox to confirm your email, then sign in.",
  reset: "Your password has been updated. You can now sign in.",
  verified: "Your email has been confirmed. You can now sign in.",
};

const getAuthErrorMessage = (code: string | null): string | null => {
  if (!code) return null;
  return (
    OAUTH_ERROR_MESSAGES[code] ??
    "We couldn't sign you in. Please try again or use another sign-in method."
  );
};

export const LoginForm = ({ setView, type, notice }: AuthFormProps) => {
  const api = useTRPC();
  const router = useRouter();
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const callbackUrl = useCallbackUrl(type);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(() =>
    getAuthErrorMessage(searchParams.get("error")),
  );
  const [unverifiedEmail, setUnverifiedEmail] = useState<string | null>(null);
  const [verificationResent, setVerificationResent] = useState(false);

  const handleCredentialsLogIn = async (
    e: React.SubmitEvent<HTMLFormElement>,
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
      void queryClient.invalidateQueries(api.public.comment.pathFilter());
      void refreshSession();
      // The modal needs no closing: it is only rendered while signed out
      if (callbackUrl) router.push(callbackUrl);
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

  return (
    <AuthFormWrapper
      type={type}
      notice={notice}
      title="Log in"
      description="Enter your email and password"
    >
      {Object.entries(SUCCESS_MESSAGES).map(
        ([param, message]) =>
          searchParams.get(param) === "true" && (
            <FormAlert key={param} variant="success">
              {message}
            </FormAlert>
          ),
      )}
      {unverifiedEmail && (
        <FormAlert variant="info">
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
        </FormAlert>
      )}
      {error && <FormAlert variant="error">{error}</FormAlert>}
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
            <ViewLink
              text="Forgot password?"
              className="ml-auto inline-block text-sm underline"
              view={VIEWS.FORGOT_PASSWORD}
              type={type}
              setView={setView}
            />
          </div>
          <AuthInput id="password" name="password" type="password" required />
        </div>
        <Button
          type="submit"
          className="w-full font-semibold"
          disabled={isLoading}
        >
          Log in
        </Button>
      </form>
      <GoogleSignIn callbackUrl={callbackUrl} disabled={isLoading} />
      <div className="mt-4 text-center text-sm">
        Don't have an account?{" "}
        <ViewLink
          text="Sign up"
          view={VIEWS.REGISTER}
          type={type}
          setView={setView}
        />
      </div>
    </AuthFormWrapper>
  );
};
