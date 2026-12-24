import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Session } from "next-auth";
import { type FormEvent, useState } from "react";

import { toast } from "@/components/app/toast";
import { Button, Input, Label } from "@/components/ui";
import {
  AVATAR_EMOJIS,
  AVATARS,
  type AvatarEmoji,
  DEFAULT_AVATAR,
} from "@/constants/avatars";
import { USER_NAME_MAX, USER_NAME_MIN } from "@/constants/site";
import { refreshSession } from "@/hooks/useSession";
import { useTRPC } from "@/trpc/react";

export const ProfileForm = ({ user }: { user: Session["user"] }) => {
  const api = useTRPC();
  const queryClient = useQueryClient();
  const [name, setName] = useState(user.name ?? "");
  const [avatar, setAvatar] = useState<AvatarEmoji>(
    user.avatar ?? DEFAULT_AVATAR,
  );
  const update = useMutation(
    api.authenticated.user.updateProfile.mutationOptions({
      onSuccess: async () => {
        toast.success("Profile saved");
        // Comments and the dashboard sidebar show the name too
        void queryClient.invalidateQueries();
        await refreshSession();
      },
      onError: () => toast.error("Couldn't save your profile"),
    }),
  );
  const isNameValid = name.trim().length >= USER_NAME_MIN;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (update.isPending || !isNameValid) return;
    update.mutate({ name, avatar });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={USER_NAME_MAX}
          autoComplete="name"
          required
          aria-describedby="name-description"
        />
        <p id="name-description" className="text-muted-foreground text-sm">
          At least {USER_NAME_MIN} characters. Your name and avatar are shown
          next to your comments.
        </p>
      </div>
      <fieldset>
        <legend className="mb-2 text-sm font-medium">Avatar</legend>
        <div className="grid grid-cols-6 gap-2 sm:grid-cols-8">
          {AVATAR_EMOJIS.map((emoji) => (
            <label
              key={emoji}
              className="bg-muted hover:bg-primary/10 has-checked:bg-primary/10 has-checked:ring-primary has-focus-visible:outline-ring relative flex aspect-square cursor-pointer items-center justify-center rounded-2xl text-2xl outline-offset-4 has-checked:ring-2 has-focus-visible:outline-2"
            >
              <input
                type="radio"
                name="avatar"
                value={emoji}
                aria-label={AVATARS[emoji]}
                checked={avatar === emoji}
                onChange={() => setAvatar(emoji)}
                className="sr-only"
              />
              <span aria-hidden>{emoji}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <Button
        type="submit"
        size="lg"
        className="rounded-xl px-6"
        disabled={!isNameValid}
        aria-busy={update.isPending}
      >
        Save profile
      </Button>
    </form>
  );
};
