import uploaded from "./images.json";

const urls: Record<string, string> = uploaded;

/** Paths are relative to drizzle/seed/mock; `bun db:upload-seed-images` uploads new files */
export const hasSeedImage = (path: string) => path in urls;

export const seedImage = (path: string) => {
  const url = urls[path];
  if (!url)
    throw new Error(`${path} isn't uploaded: run bun db:upload-seed-images`);
  return url;
};
