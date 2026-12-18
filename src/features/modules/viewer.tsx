"use client";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ExternalLink,
  Target,
  ClipboardList,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { resources } from "@/data/mock/lessons";
import { curriculum } from "@/data/mock/curriculum";
import { useParticipant } from "../dashboard/participant-shell";
import { activityPath, projectName } from "../tracks/attempts";
import { rules } from "../tracks/roadmap";
import { metrics } from "../dashboard/metrics";
import css from "./viewer.module.css";

export default function Viewer({
  number: n,
  trackId,
}: {
  number: number;
  trackId: string;
}) {
  const { track, markComplete } = useParticipant();
  const resource = resources[trackId][n - 1];
  const course = curriculum[trackId];
  if (!track) return null;
  const item = track.modules[n - 1];
  if (!item || track.id !== trackId) return null;
  const base = "/tracks/" + trackId;
  const { done, total, percent } = metrics(track);
  const submission = track.submissions.find((s) => s.module === n);
  const rule = item.rule ?? "manual";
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
      </div>
      <div className={css.columns}>
        <section className={css.reading}>
          <div className={css.provider}>
            <BookOpen size={18} />
            {resource.provider}
          </div>
          <h2>{resource.title}</h2>
          <Button asChild>
            <a href={resource.url} target="_blank" rel="noopener noreferrer">
              Open on {resource.provider} <ExternalLink size={16} />
            </a>
          </Button>
          <small>
            Opens in a new tab.
            {resource.provider === "AWS Skill Builder" &&
              " AWS may ask you to sign in."}{" "}
            Return here to complete the workshop. External progress does not
            sync with Aquila.
          </small>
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
        </div>
      </div>
    </main>
  );
}
