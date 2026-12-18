import type { Track, Submission } from "@/data/mock/tracks";
export type Attempt = { file: File | null; modified: number } | null;
export type Changes = Record<string, Attempt>;
export function activityPath(track: Track, n: number) {
  return "/tracks/" + track.id + "/activities/" + n;
}
export function projectName(track: Track, n: number) {
  return (
    track.submissions.find((s) => s.module === n)?.name ??
    track.deadlines.find((d) => d.module === n)?.name ??
    track.modules[n - 1].title
  );
}
export function withChanges(source: Track, changes: Changes): Track {
  const submissions: Submission[] = [];
  source.modules.forEach((_, i) => {
    const number = i + 1;
    const attempt = changes[activityPath(source, number)];
    if (attempt?.file)
      submissions.push({
        module: number,
        name: projectName(source, number),
        status: "Submitted",
        date: new Date(attempt.modified).toLocaleDateString("en-US", {
          timeZone: "Asia/Manila",
          month: "short",
          day: "2-digit",
        }),
      });
  });
  submissions.sort(
    (a, b) =>
      (changes[activityPath(source, b.module)]?.modified ?? 0) -
      (changes[activityPath(source, a.module)]?.modified ?? 0),
  );
  return {
    ...source,
    submissions: [
      ...submissions,
      ...source.submissions.filter(
        (s) => !(activityPath(source, s.module) in changes),
      ),
    ],
  };
}
const day = 86400000;
export function schedule(source: Track, n: number, today: string) {
  const seeded = source.submissions.find((s) => s.module === n);
  const deadline = source.deadlines.find((d) => d.module === n);
  const now = new Date(today);
  const midnight = Date.parse(
    new Date(now.getTime() + 8 * 3600000).toISOString().slice(0, 10) +
      "T00:00:00+08:00",
  );
  let due = midnight + (deadline?.days ?? 6) * day + 16 * 3600000;
  if (seeded) {
    const [month, date] = seeded.date.split(" ");
    const period = new Date(
      Date.UTC(
        now.getUTCFullYear(),
        month === "Nov" ? 10 : 11,
        Number(date),
        8,
      ),
    );
    if (period > now) period.setUTCFullYear(period.getUTCFullYear() - 1);
    due = period.getTime();
  }
  return {
    opened: due - 7 * day,
    due,
    submitted: seeded ? due - 4 * 3600000 : undefined,
  };
}
