import { afterEach, expect, it, vi } from "vitest";

import { shrinkImage } from "./shrinkImage";

const makeFile = (megabytes: number, type: string) =>
  new File([new Uint8Array(megabytes * 1024 * 1024)], "photo", { type });

const stubCanvas = () => {
  const canvas = {
    width: 0,
    height: 0,
    getContext: () => ({ drawImage: vi.fn() }),
    toBlob: (resolve: (blob: Blob) => void, type: string) =>
      resolve(new Blob(["small"], { type })),
  };
  vi.stubGlobal("document", { createElement: () => canvas });
  vi.stubGlobal("createImageBitmap", async () => ({
    width: 4000,
    height: 3000,
    close: vi.fn(),
  }));
  return canvas;
};

afterEach(() => vi.unstubAllGlobals());

it("scales files over the body cap down to 1600px, keeping PNG transparency", async () => {
  const canvas = stubCanvas();

  expect((await shrinkImage(makeFile(5, "image/jpeg"))).type).toBe(
    "image/jpeg",
  );
  expect([canvas.width, canvas.height]).toEqual([1600, 1200]);
  expect((await shrinkImage(makeFile(5, "image/png"))).type).toBe("image/webp");
});

it("leaves small files, GIFs and undecodable files alone", async () => {
  stubCanvas();
  const small = makeFile(1, "image/jpeg");
  const gif = makeFile(5, "image/gif");
  expect(await shrinkImage(small)).toBe(small);
  expect(await shrinkImage(gif)).toBe(gif);

  vi.stubGlobal("createImageBitmap", () => Promise.reject(new Error("bad")));
  const broken = makeFile(5, "image/jpeg");
  expect(await shrinkImage(broken)).toBe(broken);
});
