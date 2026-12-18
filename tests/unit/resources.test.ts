import { expect, it } from "vitest";
import { resources } from "../../src/data/mock/lessons";
import { tracks } from "../../src/data/mock/tracks";

it("maps each module to an HTTPS learning resource", () => {
  for (const track of tracks) {
    const links = resources[track.id];
    expect(links).toHaveLength(track.modules.length);
    for (const link of links) {
      expect(new URL(link.url).protocol).toBe("https:");
      expect(link.title.trim()).not.toBe("");
      expect(link.provider.trim()).not.toBe("");
    }
  }
});
