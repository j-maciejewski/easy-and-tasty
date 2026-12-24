import { createSignedToken, verifySignedToken } from "@/lib/signedToken";

type PreviewType = "recipe" | "article";

type PreviewPayload = {
  type: PreviewType;
  id: number;
  exp: number;
};

export const PREVIEW_TTL_SECONDS = 7 * 24 * 60 * 60;

export const createPreviewToken = (
  { type, id }: Pick<PreviewPayload, "type" | "id">,
  now = Date.now(),
) => createSignedToken("preview", { type, id }, PREVIEW_TTL_SECONDS, now);

export const verifyPreviewToken = (
  token: string | null | undefined,
  now = Date.now(),
) => {
  const payload = verifySignedToken("preview", token, now);

  return (payload?.type === "recipe" || payload?.type === "article") &&
    Number.isInteger(payload.id)
    ? (payload as PreviewPayload)
    : null;
};

export const getPreviewPath = (type: PreviewType, token: string) =>
  `/preview/${type}/${encodeURIComponent(token)}`;
