"use client";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Target,
  Server,
  Network,
  Cpu,
  Presentation,
  ClipboardList,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { lessons } from "@/data/mock/lessons";
import { curriculum } from "@/data/mock/curriculum";
import { useParticipant } from "../dashboard/participant-shell";
import { activityPath, projectName } from "../tracks/attempts";
import { rules } from "../tracks/roadmap";
import { metrics } from "../dashboard/metrics";
import css from "./viewer.module.css";

function Example({ example: [label, code] }: { example: [string, string] }) {
  const [copy, setCopy] = useState("Copy");
  return (
    <div className={css.example}>
      <div>
        {label}
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code);
              setCopy("Copied");
            } catch {
              setCopy("Select text to copy");
            }
          }}
        >
          <Copy size={15} />
          {copy}
        </button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}
function Diagram() {
  return (
    <figure className={css.diagram}>
      <div>
        <Server />
        Machine image<small>Operating system</small>
      </div>
      <span>+</span>
      <div>
        <Cpu />
        Instance type<small>CPU and memory</small>
      </div>
      <ArrowRight />
      <div>
        <Network />
        EC2 instance<small>Inside your subnet</small>
      </div>
    </figure>
  );
}
export default function Viewer({
  number: n,
  trackId,
}: {
  number: number;
  trackId: string;
}) {
  const { track, markComplete } = useParticipant();
  const lesson = lessons[trackId][n - 1];
  const course = curriculum[trackId];
  const item = track.modules[n - 1];
  if (!item || track.id !== trackId) return null;
  const base = "/tracks/" + trackId;
  const { done, total, percent } = metrics(track);
  const submission = track.submissions.find((s) => s.module === n);
  const rule = item.rule ?? "manual";
  const guide = lesson.reference ?? course.guide;
  const notes = [
    item.title,
    lesson.objective,
    lesson.heading,
    lesson.text,
    lesson.example?.[1],
    course.activities[n - 1],
    guide,
  ]
    .filter(Boolean)
    .join("\n\n");
  return (
    <main className={css.page}>
      <div className={css.toolbar}>
        <Link href={base + "?module=" + n + "#module-" + n}>
          <ArrowLeft />
          {track.name}
        </Link>
        <div>
          {n > 1 && (
            <Link href={base + "/modules/" + (n - 1)}>
              <ChevronLeft />
              Previous module
            </Link>
          )}
          {n < track.modules.length ? (
            <Link href={base + "/modules/" + (n + 1)}>
              Next module
              <ChevronRight />
            </Link>
          ) : (
            <Link href={base + "?tab=roadmap"}>
              View roadmap
              <ArrowRight />
            </Link>
          )}
        </div>
      </div>
      <div className={css.hero}>
        <div>
          Module {String(n).padStart(2, "0")} of {track.modules.length}{" "}
          <span>·</span> {item.required ? "Required" : "Optional"}
        </div>
        <h1>{item.title}</h1>
        <p>{lesson.objective}</p>
      </div>
      <div className={css.columns}>
        <section className={css.reading}>
          <h2>{lesson.heading}</h2>
          <p>{lesson.text}</p>
          {lesson.document && (
            <iframe
              className="mt-4 w-full h-[660px] rounded-lg"
              title={lesson.heading}
              src={"/lessons/" + lesson.document}
            />
          )}
          {lesson.video && (
            <>
              <Diagram />
              <h3>Plan a safe launch</h3>
              <p>
                For a workshop web server, start with a small instance in a test
                subnet. Limit inbound traffic with a security group. When the
                exercise ends, terminate the test instance and check for volumes
                and public IP addresses that may still incur charges.
              </p>
            </>
          )}
          {lesson.example && (
            <>
              <h3>Try the example</h3>
              {lesson.video && (
                <p>
                  With the AWS CLI configured, this read-only command lists
                  running instance IDs in your current region.
                </p>
              )}
              <Example example={lesson.example} />
            </>
          )}
          {lesson.video && (
            <>
              <h3>Launch planning in 36 seconds</h3>
              <video
                controls
                muted
                preload="metadata"
                aria-label="Silent walkthrough of image, sizing, networking and cleanup choices"
                src={"/lessons/" + lesson.video}
              />
              <small>
                Silent walkthrough · The same content is available in the
                workshop slides.
              </small>
            </>
          )}
          <div className={css.practice}>
            <strong>
              <Target />
              Practice
            </strong>
            <p>{course.activities[n - 1]}</p>
          </div>
          {rule === "manual" && !item.completed && (
            <Button onClick={() => markComplete(n - 1)}>
              <CheckCircle2 size={17} />
              Mark as completed
            </Button>
          )}
        </section>
        <div className={css.rail}>
          <section>
            <h2>
              <BookOpen />
              Module status
            </h2>
            <strong
              aria-live="polite"
              className={item.completed ? "text-emerald-700" : "text-blue-700"}
            >
              {item.completed
                ? "Completed"
                : (submission?.status ?? "In progress")}
            </strong>
            <p>{rules[rule]}</p>
            <div className={css.progress}>
              {done} of {total} modules completed <b>{percent}%</b>
            </div>
            <progress aria-label="Track completion" max={100} value={percent} />
            <small>Demo progress resets on refresh.</small>
          </section>
          <section>
            <h2>
              <ClipboardList />
              Workshop activity
            </h2>
            <strong>{projectName(track, n)}</strong>
            <Button asChild className="w-full mt-4">
              <Link href={activityPath(track, n)}>
                {submission ? "View submission" : "Open activity"}
                <ArrowRight size={17} />
              </Link>
            </Button>
          </section>
          <section className={css.resources}>
            <h2>Learning resources</h2>
            {lesson.files?.map(([label, file]) => (
              <a key={file} download href={"/lessons/" + file}>
                {file.includes("slides") ? <Presentation /> : <FileText />}
                {label}
                <small>PDF</small>
                <Download />
              </a>
            ))}
            <a
              download={trackId + "-" + n + ".txt"}
              href={
                "data:text/plain;charset=utf-8," + encodeURIComponent(notes)
              }
            >
              <FileText />
              Lesson notes<small>TXT</small>
              <Download />
            </a>
            <a href={guide} target="_blank" rel="noreferrer">
              <BookOpen />
              Reference guide
              <ExternalLink />
            </a>
          </section>
        </div>
      </div>
    </main>
  );
}
