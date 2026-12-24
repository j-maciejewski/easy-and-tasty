"use client";

import { use } from "react";

import { Input } from "@/components/ui";
import { AuthData, AuthDataContext } from "@/context";

export const AuthInput = (props: React.ComponentProps<typeof Input>) => {
  const { authData, handleChangeAuthData } = use(AuthDataContext)!;

  return (
    <Input
      id={props.name}
      className="border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring flex h-10 w-full rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
      value={authData[props.name as keyof AuthData]}
      onChange={handleChangeAuthData}
      {...props}
    />
  );
};
