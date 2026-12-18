"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  ChevronRight,
  CalendarDays,
  Clock3,
  FileText,
  Upload,
  Pencil,
  Trash2,
  Download,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { curriculum } from "@/data/mock/curriculum";
import type { Track } from "@/data/mock/tracks";
import { useParticipant } from "../dashboard/participant-shell";
import { activityPath, projectName, schedule } from "./attempts";
import styles from "./activity.module.css";

const format = new Intl.DateTimeFormat("en-PH", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Manila",
});
function timing(due: number, when: number, submitted: boolean) {
  const minutes = Math.floor(Math.abs(due - when) / 60000);
  const span =
    [
      Math.floor(minutes / 1440) + "d",
      Math.floor((minutes % 1440) / 60) + "h",
      (minutes % 60) + "m",
    ]
      .filter((x) => !x.startsWith("0"))
      .join(" ") || "less than a minute";
  if (submitted)
    return "Submitted " + span + (when <= due ? " early" : " late");
  return span + (when <= due ? " remaining" : " overdue");
}
function FileLink({ file, name }: { file?: File | null; name: string }) {
  function download() {
    const blob =
      file ?? new Blob(["Sample submission · " + name], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = file?.name ?? name + ".txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <button className={styles.file} onClick={download}>
      <FileText size={18} />
      {file?.name ?? name + ".txt"}
      <Download size={15} />
    </button>
  );
}
export default function Activity({
  source,
  number: n,
}: {
  source: Track;
  number: number;
}) {
  const { today, changes, update, comments, comment } = useParticipant();
  const key = activityPath(source, n);
  const attempt = changes[key];
  const seeded = source.submissions.find((s) => s.module === n);
  const original = attempt === undefined ? seeded : undefined;
  const submitted = !!(attempt?.file || original);
  const name = projectName(source, n);
  const { opened, due, submitted: initial } = schedule(source, n, today);
  const modified = attempt?.modified ?? initial;
  const [now, setNow] = useState(Date.parse(today));
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const timer = setInterval(tick, 60000);
    return () => clearInterval(timer);
  }, []);
  const [mode, setMode] = useState<"edit" | "remove" | null>(null);
  const notes = comments[key] ?? [];
  const base = "/tracks/" + source.id;
  const grade = original?.grade;
  return (
    <main className={styles.page}>
      <div className={styles.crumb}>
        <Link href="/tracks">My Tracks</Link>
        <ChevronRight />
        <Link href={base}>{source.name}</Link>
        <ChevronRight />
        <Link href={base + "#module-" + n}>Module {n}</Link>
        <ChevronRight />
        Activity
      </div>
      <h1>{name}</h1>
      <section className={styles.brief}>
        <div>
          <CalendarDays />
          <b>Opened</b>
          {format.format(opened)} PHT
        </div>
        <div>
          <Clock3 />
          <b>Due</b>
          {format.format(due)} PHT
        </div>
        <p>{curriculum[source.id].activities[n - 1]}</p>
      </section>
      <div className={styles.actions}>
        {!mode && grade === undefined && (
          <>
            <Button onClick={() => setMode("edit")}>
              {submitted ? <Pencil size={16} /> : <Upload size={17} />}
              {submitted ? "Edit submission" : "Add submission"}
            </Button>
            {submitted && (
              <Button
                variant="outline"
                className="text-red-700 border-red-200"
                onClick={() => setMode("remove")}
              >
                <Trash2 size={16} />
                Remove submission
              </Button>
            )}
          </>
        )}
        <span>
          <Info size={16} />
          Demo only · Files and comments stay in this tab until reload.
        </span>
      </div>
      {mode === "edit" && (
        <form
          className={styles.editor}
          onSubmit={(e) => {
            e.preventDefault();
            const file = (
              e.currentTarget.elements.namedItem("work") as HTMLInputElement
            ).files?.[0];
            if (file) {
              update(key, { file, modified: Date.now() });
              setMode(null);
            }
          }}
        >
          <label>
            {submitted
              ? "Choose a replacement file"
              : "Choose your project file"}
            <input type="file" name="work" required />
          </label>
          <Button>Save changes</Button>
          <Button type="button" variant="outline" onClick={() => setMode(null)}>
            Cancel
          </Button>
        </form>
      )}
      {mode === "remove" && (
        <div className={styles.editor}>
          <strong>Remove this submission from the demo?</strong>
          <Button
            className="bg-red-700"
            onClick={() => {
              update(key, { file: null, modified: Date.now() });
              setMode(null);
            }}
          >
            Confirm removal
          </Button>
          <Button variant="outline" onClick={() => setMode(null)}>
            Cancel
          </Button>
        </div>
      )}
      <h2>Submission status</h2>
      <div className={styles.box}>
        <table aria-label="Submission status">
          <tbody>
            <tr>
              <th scope="row">Submission status</th>
              <td aria-live="polite">
                <span className={styles.status}>
                  {original?.status === "Needs Revision"
                    ? "Needs revision"
                    : submitted
                      ? "Submitted for grading"
                      : "No submission yet"}
                </span>
              </td>
            </tr>
            <tr>
              <th scope="row">Grading status</th>
              <td>
                {grade === undefined ? "Not graded" : "Graded · " + grade + "%"}
              </td>
            </tr>
            <tr>
              <th scope="row">Time remaining</th>
              <td>
                {timing(due, submitted && modified ? modified : now, submitted)}
              </td>
            </tr>
            <tr>
              <th scope="row">Last modified</th>
              <td>
                {submitted && modified ? format.format(modified) + " PHT" : "—"}
              </td>
            </tr>
            <tr>
              <th scope="row">File submissions</th>
              <td>
                {submitted ? (
                  <FileLink file={attempt?.file} name={name} />
                ) : (
                  "No files submitted"
                )}
              </td>
            </tr>
            {seeded?.remarks && (
              <tr>
                <th scope="row">Mentor feedback</th>
                <td>{seeded.remarks}</td>
              </tr>
            )}
            <tr>
              <th scope="row">Submission comments</th>
              <td>
                <details>
                  <summary>Comments ({notes.length})</summary>
                  {notes.map((text, i) => (
                    <p key={i} className="mt-3 whitespace-pre-wrap">
                      <strong>Alex Santos · </strong>
                      {text}
                    </p>
                  ))}
                  <form
                    className="flex gap-3 mt-4"
                    onSubmit={(e) => {
                      e.preventDefault();
                      const input = e.currentTarget.elements.namedItem(
                        "message",
                      ) as HTMLInputElement;
                      if (input.value.trim()) {
                        comment(key, input.value.trim());
                        input.value = "";
                      }
                    }}
                  >
                    <input
                      name="message"
                      aria-label="Comment"
                      placeholder="Write a comment"
                      required
                      maxLength={1000}
                    />
                    <Button>Add comment</Button>
                  </form>
                </details>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}
