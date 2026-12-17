import { toast } from "sonner";

export type UploadedImage = { name: string; url: string };

type UploadResponse =
  { data: UploadedImage; error: null } | { data: null; error: string };

export async function uploadImage(file: File) {
  const toastId = toast.loading(`Uploading ${file.name}...`);

  try {
    const formData = new FormData();
    formData.append("file", file);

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
