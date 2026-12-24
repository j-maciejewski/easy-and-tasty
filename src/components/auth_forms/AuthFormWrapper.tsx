"use client";

import Link from "next/link";
import { ReactNode } from "react";

import { Logo } from "@/components/app";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { cn } from "@/lib/utils";

import { AuthFormType } from "./shared";

interface AuthFormWrapperProps {
  type: AuthFormType;
  title: string;
  description: string;
  notice?: string;
  children: ReactNode;
}

export const AuthFormWrapper = ({
  type,
  title,
  description,
  notice,
  children,
}: AuthFormWrapperProps) => {
  const logoImage = <Logo className="mx-auto mb-2 h-10" />;

  return (
    <Card
      className={cn(
        "w-full",
        type === "page"
          ? "mx-auto max-w-md"
          : "border-none bg-transparent shadow-none",
      )}
      data-view="auth"
    >
      <CardHeader>
        {type === "page" ? <Link href="/">{logoImage}</Link> : logoImage}
        <CardTitle className="text-2xl">
          {type === "page" ? <h1>{title}</h1> : title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {notice && (
          <p className="bg-primary/10 text-foreground mb-4 rounded-md px-3 py-2 text-sm">
            {notice}
          </p>
        )}
        {children}
      </CardContent>
    </Card>
  );
};
