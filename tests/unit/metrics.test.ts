import { expect, it } from "vitest";
import { metrics } from "../../src/features/dashboard/metrics";
import { tracks } from "../../src/data/mock/tracks";
it("keeps completion and grades independent", () => {
  expect(metrics(tracks[0])).toMatchObject({
    done: 7,
    percent: 70,
    grade: 92,
    projects: 5,
  });
  expect(metrics(tracks[1]).grade).toBeNull();
  expect(metrics(tracks[2]).current).toBe(-1);
});
it("excludes optional modules and handles no requirements", () => {
  const t = tracks[0];
  expect(
    metrics({
      ...t,
      modules: t.modules.map((m) => ({ ...m, required: false })),
    }).percent,
  ).toBe(0);
  expect(
    metrics({
      ...t,
      modules: [
        ...t.modules,
        { title: "Extra", required: false, completed: true },
      ],
    }).percent,
  ).toBe(70);
});
