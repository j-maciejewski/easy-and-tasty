import { after } from "next/server";
import { getServerSession } from "next-auth";
import sharp from "sharp";
import { UTApi } from "uploadthing/server";

import { authOptions } from "@/lib/auth";
import { isStaff } from "@/lib/roles";
import { revalidateMedia } from "@/server/revalidate";

const MAX_IMAGE_SIZE = 1600;
const MAX_FILE_BYTES = 10 * 1024 * 1024;
// Caps decoded pixels so a small, highly compressed file can't make sharp
// allocate gigabytes ("decompression bomb"). 40 MP covers any real photo.
const MAX_INPUT_PIXELS = 40_000_000;
const PASSTHROUGH_TYPES = ["image/gif", "image/svg+xml"];

const errorResponse = (error: string, status: number) =>
  Response.json({ data: null, error }, { status });

// Large originals are slow to fetch from the CDN and can exceed the
// Next.js image optimizer's 7s upstream timeout, so store them small.
async function compressImage(file: File) {
  if (PASSTHROUGH_TYPES.includes(file.type)) return file;

  const buffer = await sharp(Buffer.from(await file.arrayBuffer()), {
    limitInputPixels: MAX_INPUT_PIXELS,
  })
    .rotate()
    .resize({
      width: MAX_IMAGE_SIZE,
      height: MAX_IMAGE_SIZE,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 80 })
    .toBuffer();

  return new File(
    [new Uint8Array(buffer)],
    `${file.name.replace(/\.[^.]+$/, "")}.webp`,
    { type: "image/webp" },
  );
}

export async function POST(req: Request) {
  // The proxy matcher skips /api, so this route must authorize itself.
  const session = await getServerSession(authOptions);

  if (!session) return errorResponse("You must be logged in", 401);
  if (!isStaff(session.user.role))
    return errorResponse("You don't have permission to upload files", 403);

  // Reject obviously oversized bodies before buffering them.
  const contentLength = Number(req.headers.get("content-length"));
  if (contentLength > MAX_FILE_BYTES + 64 * 1024)
    return errorResponse("File is larger than 10 MB", 413);

  let file: FormDataEntryValue | null;
  try {
    file = (await req.formData()).get("file");
  } catch {
    return errorResponse("Invalid form data", 400);
  }

  if (!(file instanceof File)) return errorResponse("No file provided", 400);
  if (!file.type.startsWith("image/"))
    return errorResponse("Only image files can be uploaded", 415);
  if (file.size > MAX_FILE_BYTES)
    return errorResponse("File is larger than 10 MB", 413);

  let upload: File;
  try {
    upload = await compressImage(file);
  } catch {
    return errorResponse("Image could not be processed", 422);
  }

  try {
    const response = await new UTApi().uploadFiles(upload);

    if (response.error) {
      console.error("UploadThing upload failed", response.error);
      return errorResponse("Upload failed, please try again", 502);
    }

    revalidateMedia();

    // Fetch once so the CDN caches the file before the first page view asks for it
    const { ufsUrl } = response.data;
    after(() =>
      fetch(ufsUrl, { signal: AbortSignal.timeout(30_000) }).catch(() => null),
    );

    return Response.json({
      data: { name: response.data.name, url: response.data.ufsUrl },
      error: null,
    });
  } catch (error) {
    console.error("UploadThing upload failed", error);
    return errorResponse("Upload failed, please try again", 500);
  }
}
