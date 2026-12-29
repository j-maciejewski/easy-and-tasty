"use client";

import { User } from "lucide-react";

import { EmptyState, HiddenRecipesLine } from "@/components/app";
import { Skeleton } from "@/components/ui";
import { Path } from "@/config/paths";
import { useSession } from "@/hooks";

import { DigestSwitch } from "./DigestSwitch";
import { ProfileForm } from "./ProfileForm";
import { UnitsSetting } from "./UnitsSetting";

const headingClassName =
  "font-display mb-4 text-2xl font-medium tracking-tight";

export const AccountSettings = () => {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <Skeleton className="h-96 max-w-xl rounded-3xl" />;
  }

  if (!session) {
    return (
      <EmptyState
        icon={User}
        title="Sign in to see your account"
        description="Change your name, pick an avatar, set your units and choose which emails you get."
        action={{ label: "Sign in", href: Path.LOGIN }}
      />
    );
  }

  return (
    <div className="max-w-xl space-y-12">
      <section aria-labelledby="profile-heading">
        <h2 id="profile-heading" className={headingClassName}>
          Profile
        </h2>
        <ProfileForm user={session.user} />
      </section>
      <section aria-labelledby="preferences-heading">
        <h2 id="preferences-heading" className={headingClassName}>
          Preferences
        </h2>
        <DigestSwitch />
        <UnitsSetting />
        <div className="mt-6">
          <h3 className="font-medium">Ingredients you don't eat</h3>
          <HiddenRecipesLine offer />
        </div>
      </section>
    </div>
  );
};
