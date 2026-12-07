"use client";

import { AlertCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";

import { verifyEmail } from "@/actions/auth";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Path } from "@/config/paths";

import { AuthFormWrapper } from "./AuthFormWrapper";

interface VerifyEmailFormProps {
  token?: string;
}

// The token is only consumed when the user submits the form, so link scanners
// and prefetchers that GET the page can't use it up before the user's own click.
export const VerifyEmailForm = ({ token }: VerifyEmailFormProps) => {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(verifyEmail, undefined);
  const formError = token
    ? state?.errors?._form?.[0]
    : "This confirmation link is invalid or has expired.";

  useEffect(() => {
    if (state?.success) router.push(`${Path.LOGIN}?verified=true`);
  }, [state?.success, router.push]);

  if (formError) {
    return (
      <AuthFormWrapper
        type="page"
        title="Link expired"
        titleClassName="text-xl"
        description="We couldn't confirm your email address."
      >
        <Alert variant="destructive" className="mb-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            {formError} If you've already confirmed your email, you can just log
            in. Otherwise, try signing in to get a new link.
          </AlertDescription>
        </Alert>
        <Button asChild className="w-full font-semibold">
          <Link href={Path.LOGIN}>Continue to log in</Link>
        </Button>
      </AuthFormWrapper>
    );
  }

  return (
    <AuthFormWrapper
      type="page"
      title="Confirm your email"
      titleClassName="text-xl"
      description="Click the button below to confirm your email address."
    >
      <form action={formAction}>
        <input type="hidden" name="token" value={token} />
        <Button
          type="submit"
          className="w-full font-semibold"
          disabled={isPending || state?.success}
        >
          Confirm email
        </Button>
      </form>
    </AuthFormWrapper>
  );
};
