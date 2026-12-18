import type { Track } from "../../data/mock/tracks";
export function metrics(t: Track) {
  const required = t.modules.filter((m) => m.required);
  const done = required.filter((m) => m.completed).length;
  const current = t.modules.findIndex((m) => m.required && !m.completed);
  const grades = t.submissions.flatMap((s) =>
    s.grade === undefined ? [] : [s.grade],
  );
  const projects = new Set(
    [...t.submissions, ...t.deadlines].map((item) => item.module),
  ).size;
  return {
    done,
    total: required.length,
    current,
    percent: required.length ? Math.round((done * 100) / required.length) : 0,
    projects,
    grade: grades.length
      ? Math.round(grades.reduce((a, b) => a + b, 0) / grades.length)
      : null,
  };
}
