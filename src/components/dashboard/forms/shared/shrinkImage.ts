// Vercel rejects request bodies over 4.5 MB before the upload route runs
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
// The route stores images at this size anyway
const MAX_IMAGE_SIZE = 1600;

/** Downscales PNGs and JPEGs that are too big to upload; other files pass through. */
export async function shrinkImage(file: File) {
  if (
    file.size <= MAX_UPLOAD_BYTES ||
    !["image/png", "image/jpeg"].includes(file.type)
  )
    return file;

  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(
      1,
      MAX_IMAGE_SIZE / Math.max(bitmap.width, bitmap.height),
    );
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);

    const context = canvas.getContext("2d");
    if (!context) return file;
    context.imageSmoothingQuality = "high";
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    // JPEG has no transparency, so PNGs become WebP
    const type = file.type === "image/png" ? "image/webp" : "image/jpeg";
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, type, 0.92),
    );

    return blob && blob.size < file.size
      ? new File([blob], file.name, { type: blob.type })
      : file;
  } catch {
    return file;
  }
}
