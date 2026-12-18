import {
  Check,
  ChevronRight,
  ArrowRight,
  Cloud,
  CodeXml,
  BrainCircuit,
  BookOpen,
  FileText,
  Award,
} from "lucide-react";
import { PieChart, Pie } from "recharts";
import { Button } from "@/components/ui/button";
import { tracks, type Track, type Submission } from "@/data/mock/tracks";
import { metrics } from "./metrics";
export function TrackIcon({ id }: { id: string }) {
  const Icon = id === "cloud" ? Cloud : id === "web" ? CodeXml : BrainCircuit;
  return (
    <span className={"tile " + id}>
      <Icon size={23} />
    </span>
  );
}
export function TrackSelector({
  track,
  select,
}: {
  track: Track;
  select: (t: Track) => void;
}) {
  return (
    <section>
      <h2>My Tracks</h2>
      {tracks.map((t) => (
        <button
          key={t.id}
          className="track"
          aria-pressed={track === t}
          onClick={() => select(t)}
        >
          <TrackIcon id={t.id} />
          {t.name}
          <ChevronRight className="ml-auto" size={16} />
        </button>
      ))}
    </section>
  );
}
export function ActiveTrack({
  track: t,
  roadmap,
  continueLesson,
}: {
  track: Track;
  roadmap: () => void;
  continueLesson: () => void;
}) {
  const { current, percent, done, total } = metrics(t);
  return (
    <section className={"active " + t.id}>
      <div className="flex items-center gap-3">
        <TrackIcon id={t.id} />
        <h2>{t.name}</h2>
      </div>
      <div className="lesson">
        <strong>
          {current < 0
            ? "Track completed"
            : "Module " + (current + 1) + " · " + t.modules[current].title}
        </strong>
        <p>{t.description}</p>
      </div>
      <div className="flex items-center justify-between">
        <span>
          {done} of {total} modules completed
        </span>
        <b className="text-blue-700 text-base">{percent}%</b>
      </div>
      <progress value={percent} max="100" aria-label="Track completion" />
      <div className="flex gap-3">
        <Button onClick={continueLesson}>
          {current < 0 ? "Review Lessons" : "Continue Learning"}
          <ArrowRight size={17} />
        </Button>
        <Button variant="outline" onClick={roadmap}>
          View Track
        </Button>
      </div>
    </section>
  );
}
export function TrackOverview({ track: t }: { track: Track }) {
  const { percent, done, total, projects, grade } = metrics(t);
  const items = [
    {
      label: "Modules",
      icon: BookOpen,
      color: "#2175ed",
      value: percent,
      detail: done + " of " + total + " completed",
    },
    {
      label: "Projects",
      icon: FileText,
      color: "#00a2ba",
      value: projects ? Math.round((100 * t.submissions.length) / projects) : 0,
      detail: t.submissions.length + " of " + projects + " submitted",
    },
    {
      label: "Avg. Grade",
      icon: Award,
      color: "#7966df",
      value: grade,
      detail: grade === null ? "No grades yet" : "Graded projects",
    },
  ];
  return (
    <section>
      <h2>Track Overview</h2>
      <div className="stats">
        {items.map(({ label, icon: Icon, color, value, detail }) => (
          <div key={label}>
            <div className="metric-ring">
              <PieChart width={76} height={76} accessibilityLayer={false}>
                <Pie
                  data={[
                    { n: value ?? 0, fill: color },
                    { n: 100 - (value ?? 0), fill: "#eaf0f8" },
                  ]}
                  dataKey="n"
                  startAngle={90}
                  endAngle={-270}
                  innerRadius={29}
                  outerRadius={36}
                  stroke="none"
                  isAnimationActive={false}
                />
              </PieChart>
              <b>{value === null ? "—" : value + "%"}</b>
            </div>
            <div>
              <strong className="flex items-center gap-1">
                <Icon size={16} color={color} />
                {label}
              </strong>
              <small>{detail}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Timeline({
  track,
  full = false,
}: {
  track: Track;
  full?: boolean;
}) {
  const { current } = metrics(track);
  const start = full
    ? 0
    : Math.max(0, Math.min(current - 1, track.modules.length - 4));
  return (
    <ol>
      {track.modules.map((m, i) =>
        !full && (i < start || i >= start + 4) ? null : (
          <li
            key={m.title}
            className={m.completed ? "done" : i === current ? "now" : ""}
          >
            <span>{m.completed && <Check size={12} strokeWidth={3} />}</span>
            <div>
              <small>
                Module {i + 1}
                {i === current
                  ? " · In progress"
                  : m.completed
                    ? " · Completed"
                    : ""}
              </small>
              {m.title}
            </div>
          </li>
        ),
      )}
    </ol>
  );
}
export function Deadlines({
  today,
  track,
  open,
}: {
  track: Track;
  today: string;
  open: (name: string, days: number) => void;
}) {
  return (
    <section>
      <h2>Upcoming Deadlines</h2>
      {!track.deadlines.length && <p>No upcoming deadlines.</p>}
      {track.deadlines.map((d) => {
        const date = new Date(today);
        date.setUTCDate(date.getUTCDate() + d.days);
        return (
          <button
            key={d.name}
            className="deadline"
            onClick={() => open(d.name, d.days)}
          >
            <span>
              {date.toLocaleString("en-US", {
                month: "short",
                timeZone: "UTC",
              })}
              <b>{date.getUTCDate()}</b>
            </span>
            <div>
              {d.name}
              <small>Due in {d.days} days</small>
            </div>
            <ChevronRight size={16} className="ml-auto" />
          </button>
        );
      })}
    </section>
  );
}
export function Submissions({
  track,
  open,
}: {
  track: Track;
  open: (s: Submission) => void;
}) {
  return (
    <section id="assignments">
      <h2>Recent Submissions</h2>
      {track.submissions.length ? (
        <table>
          <thead>
            <tr>
              {["Project", "Submitted", "Status", "Grade", ""].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {track.submissions.map((s) => (
              <tr key={s.name}>
                <td>
                  <button onClick={() => open(s)}>{s.name}</button>
                  <small>{track.name}</small>
                </td>
                <td>{s.date}</td>
                <td>
                  <span className="badge" data-state={s.status}>
                    {s.status}
                  </span>
                </td>
                <td>{s.grade === undefined ? "—" : s.grade + "%"}</td>
                <td>
                  <Button
                    variant="ghost"
                    aria-label={"View " + s.name}
                    onClick={() => open(s)}
                  >
                    <ChevronRight size={17} />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No submissions yet.</p>
      )}
    </section>
  );
}
