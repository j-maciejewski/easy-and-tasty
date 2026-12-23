import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { useTRPC } from "@/trpc/react";

import { shrinkImage } from "./shrinkImage";

export type UploadedImage = { name: string; url: string };

type UploadResponse =
  { data: UploadedImage; error: null } | { data: null; error: string };

async function uploadImage(file: File) {
  const toastId = toast.loading(`Uploading ${file.name}...`);

  try {
    const formData = new FormData();
    formData.append("file", await shrinkImage(file));

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });
    const message = (await response
      .json()
      .catch(() => null)) as UploadResponse | null;

    if (response.ok && message?.data) {
      toast.dismiss(toastId);
      return message.data;
    }

    toast.error(message?.error ?? `Couldn't upload ${file.name}`, {
      id: toastId,
    });
  } catch {
    toast.error(`Couldn't upload ${file.name}`, { id: toastId });
  }

  return null;
}

/** Uploads a file and refreshes the media library, so the picker lists it. */
export const useUploadImage = () => {
  const api = useTRPC();
  const queryClient = useQueryClient();

  return async (file: File) => {
    const image = await uploadImage(file);
    if (image)
      void queryClient.invalidateQueries(
        api.authorized.media.getMedia.pathFilter(),
      );
    return image;
  };
};
