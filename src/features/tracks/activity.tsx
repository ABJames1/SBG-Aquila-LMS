"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Check,
  BookOpen,
  MessageSquare,
  CloudUpload,
  Award,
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

  const revision = original?.status === "Needs Revision";
  const graded = grade !== undefined;
  const status = graded
    ? "Graded"
    : revision
      ? "Needs revision"
      : submitted
        ? "Submitted for grading"
        : "No submission yet";
  const course = curriculum[source.id];
  const late = (submitted && modified ? modified : now) > due;
  return (
    <main className={styles.page}>
      <Link className={styles.back} href={base + "#module-" + n}>
        <ArrowLeft size={16} />
        Back to {source.name}
      </Link>
      <div className={styles.hero}>
        <Link href={base}>Module {n} · Workshop</Link>
        <h1>{name}</h1>
      </div>
      <div className={styles.layout}>
        <div className={styles.workspace}>
          <section>
            <h2>
              <BookOpen />
              Workshop brief
            </h2>
            <p className={styles.instructions}>{course.activities[n - 1]}</p>
            <div className={styles.work}>
              <h2>
                <CloudUpload />
                Your submission
              </h2>
              {submitted ? (
                <div className={styles.attachment}>
                  <FileLink file={attempt?.file} name={name} />
                  {modified && (
                    <small>Last updated {format.format(modified)} PHT</small>
                  )}
                </div>
              ) : (
                !mode && (
                  <div className={styles.empty}>
                    <CloudUpload size={36} />
                    <div>
                      <strong>Ready to submit?</strong>
                      <p>Choose a project file to preview your submission.</p>
                    </div>
                    <Button onClick={() => setMode("edit")}>
                      <Upload size={17} />
                      Add submission
                    </Button>
                  </div>
                )
              )}
              {!mode && submitted && !graded && (
                <div className={styles.actions}>
                  <Button onClick={() => setMode("edit")}>
                    <Pencil size={16} />
                    Edit submission
                  </Button>
                  <Button
                    variant="ghost"
                    className="text-red-700 hover:bg-red-50"
                    onClick={() => setMode("remove")}
                  >
                    <Trash2 size={16} />
                    Remove submission
                  </Button>
                </div>
              )}
              {mode === "edit" && (
                <form
                  className={styles.editor}
                  onSubmit={(e) => {
                    e.preventDefault();
                    const file = (
                      e.currentTarget.elements.namedItem(
                        "work",
                      ) as HTMLInputElement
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
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setMode(null)}
                  >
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

              <div className={styles.note}>
                <Info size={15} />
                Demo only · Files and comments stay in this tab until reload.
              </div>
            </div>
          </section>
          {seeded?.remarks && (
            <section className={styles.feedback}>
              <h2>
                <MessageSquare />
                Mentor feedback
              </h2>
              <p>{seeded.remarks}</p>
            </section>
          )}
          <section className={styles.comments}>
            <details>
              <summary>
                <MessageSquare />
                Comments ({notes.length})
              </summary>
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
          </section>
        </div>
        <section aria-label="Workshop progress">
          <h2>Workshop progress</h2>
          <div className={styles.steps}>
            <div data-state="done">
              <span>
                <Check />
              </span>
              <div>
                <strong>Workshop opened</strong>
                <small>{format.format(opened)} PHT</small>
              </div>
            </div>
            <div
              data-state={
                revision ? "revision" : submitted ? "done" : "current"
              }
            >
              <span>{submitted && !revision ? <Check /> : 2}</span>
              <div>
                <strong aria-live="polite">{status}</strong>
                <small className={late ? styles.late : styles.onTime}>
                  <Clock3 size={14} />
                  {timing(
                    due,
                    submitted && modified ? modified : now,
                    submitted,
                  )}
                </small>
              </div>
            </div>
            <div
              data-state={
                graded ? "done" : submitted && !revision ? "current" : "waiting"
              }
            >
              <span>{graded ? <Check /> : 3}</span>
              <div>
                <strong>Mentor review</strong>
                <small>{course.mentor}</small>
              </div>
            </div>
          </div>
          <div className={styles.due}>
            <CalendarDays />
            <div>
              <strong>Due date</strong>
              <p>{format.format(due)} PHT</p>
            </div>
          </div>
          <div className={styles.grade}>
            <Award />
            Grade<strong>{graded ? grade + "%" : "Not graded"}</strong>
          </div>
        </section>
      </div>
    </main>
  );
}
