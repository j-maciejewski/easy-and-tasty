"use client";

import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import logo from "@/public/logo.png";

import { AuthFormType } from "./types";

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
  const logoImage = (
    <Image
      src={logo}
      alt="Easy and Tasty logo"
      className="mx-auto mb-2"
      height={40}
      priority
    />
  );

  return (
    <Card
      className={cn(
        "w-full",
        type === "page"
          ? "from-primary/20 mx-auto max-w-md bg-linear-to-b"
          : "border-none bg-transparent shadow-none",
      )}
      data-view="auth"
    >
      <CardHeader>
        {type === "page" ? <Link href="/">{logoImage}</Link> : logoImage}
        <CardTitle className="text-2xl">{title}</CardTitle>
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
