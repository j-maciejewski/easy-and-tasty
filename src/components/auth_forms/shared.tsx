"use client";

import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import {
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useState,
} from "react";

import { Google } from "@/components/icons";
import { Alert, AlertDescription, Button, Separator } from "@/components/ui";
import { Path } from "@/config/paths";
import { safeCallbackUrl } from "@/lib/utils";

import { AuthLink } from "./AuthLink";

export enum VIEWS {
  LOGIN = "login",
  REGISTER = "register",
  FORGOT_PASSWORD = "forgot_password",
}

export type AuthFormType = "modal" | "page";

export interface AuthFormProps {
  type: AuthFormType;
  setView?: Dispatch<SetStateAction<VIEWS>>;
  notice?: string;
}

const VIEW_HREFS: Record<VIEWS, string> = {
  [VIEWS.LOGIN]: "/login",
  [VIEWS.REGISTER]: "/sign-up",
  [VIEWS.FORGOT_PASSWORD]: "/reset-password",
};

/** Switches the modal's view, or links to the matching page */
export const ViewLink = ({
  text,
  view,
  type,
  setView,
  className,
}: AuthFormProps & { text: string; view: VIEWS; className?: string }) => (
  <AuthLink
    text={text}
    className={className}
    {...(type === "modal"
      ? { callback: () => setView!(view) }
      : { href: VIEW_HREFS[view] })}
  />
);

/** Undefined in the modal: the reader stays on the page they opened it from */
export const useCallbackUrl = (type: AuthFormType) => {
  const searchParams = useSearchParams();
  if (type === "modal") return undefined;
  return safeCallbackUrl(
    searchParams.get("from") || searchParams.get("callbackUrl"),
    Path.POST_LOGIN,
  );
};

const ALERT_STYLES = {
  success: {
    icon: CheckCircle2,
    className:
      "mb-4 border-green-700 text-green-700 dark:border-green-400 dark:text-green-400",
  },
  info: { icon: AlertCircle, className: "mb-4" },
  error: { icon: AlertCircle, className: "mb-4" },
} as const;

export const FormAlert = ({
  variant,
  children,
}: {
  variant: keyof typeof ALERT_STYLES;
  children: ReactNode;
}) => {
  const { icon: Icon, className } = ALERT_STYLES[variant];
  return (
    <Alert
      variant={variant === "error" ? "destructive" : undefined}
      className={className}
    >
      <Icon className="h-4 w-4" />
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  );
};

export const FieldErrors = ({ messages }: { messages?: string[] }) =>
  messages?.map((message) => (
    <p key={message} className="text-destructive text-sm">
      {message}
    </p>
  ));

export const GoogleSignIn = ({
  callbackUrl,
  disabled,
}: {
  /** next-auth returns to the current URL when undefined */
  callbackUrl: string | undefined;
  disabled?: boolean;
}) => {
  const [isLoading, setIsLoading] = useState(false);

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
    <>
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
        disabled={isLoading || disabled}
      >
        <Google className="h-5 w-5" />
        Continue with Google
      </Button>
    </>
  );
};
