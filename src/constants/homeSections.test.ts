import { describe, expect, it } from "vitest";

import { getYoutubeId } from "./homeSections";

describe("getYoutubeId", () => {
  it.each([
    "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    "https://youtube.com/watch?feature=share&v=jNQXAC9IVRw",
    "https://youtu.be/jNQXAC9IVRw?t=10",
    "https://www.youtube.com/shorts/jNQXAC9IVRw",
    "https://www.youtube.com/embed/jNQXAC9IVRw",
  ])("reads the id from %s", (url) => {
    expect(getYoutubeId(url)).toBe("jNQXAC9IVRw");
  });

  it.each(["https://vimeo.com/123", "not a url", "https://youtube.com/"])(
    "rejects %s",
    (url) => {
      expect(getYoutubeId(url)).toBeUndefined();
    },
  );
});
