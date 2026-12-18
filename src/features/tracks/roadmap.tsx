import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, BookOpen, Flag } from "lucide-react";
import type { Track, CompletionRule } from "@/data/mock/tracks";
import { curriculum } from "@/data/mock/curriculum";
import { Button } from "@/components/ui/button";
import { metrics } from "../dashboard/metrics";
import { activityPath, projectName } from "./attempts";
import styles from "./roadmap.module.css";

const rules: Record<CompletionRule, string> = {
  manual: "Mark the module as complete after reading the materials.",
  submission: "Submit the workshop activity. Grading is tracked separately.",
  approval: "Receive mentor approval for the workshop activity.",
};

export default function Roadmap({ track }: { track: Track }) {
  const { current, total } = metrics(track);
  const [selected, setSelected] = useState(
    current < 0 ? Math.max(0, track.modules.length - 1) : current,
  );
  const step = track.modules[selected];
  if (!step) return <section>No milestones published yet.</section>;
  const number = selected + 1;
  const submission = track.submissions.find((s) => s.module === number);
  return (
    <div className={styles.layout}>
      <section>
        <h2>Learning roadmap</h2>
        <p>
          {current < 0 && total
            ? "All required milestones completed."
            : "Select a milestone to see its activity and completion rule."}
        </p>
        <ol aria-label="Milestones">
          {track.modules.map((m, i) => (
            <li key={m.title} data-complete={m.completed}>
              <button
                aria-pressed={i === selected}
                aria-current={current === i ? "step" : undefined}
                onClick={() => setSelected(i)}
              >
                <span className={styles.marker}>
                  {m.completed ? <Check size={17} /> : i + 1}
                </span>
                <strong>{m.title}</strong>
                <span className={styles.state}>
                  {m.completed
                    ? "Completed"
                    : current === i
                      ? "In progress"
                      : m.required
                        ? "Upcoming"
                        : "Optional"}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </section>
      <section className={styles.detail} aria-live="polite">
        <div className={styles.heading}>
          <Flag size={16} />
          Module {number} · {step.required ? "Required" : "Optional"}
        </div>
        <h2>{step.title}</h2>
        <h3>Workshop activity</h3>
        <p>{curriculum[track.id].activities[selected]}</p>
        <h3>Completion rule</h3>
        <p>{rules[step.rule ?? "manual"]}</p>
        {!step.required && (
          <p>This module does not affect your track percentage.</p>
        )}
        {submission && (
          <div className={styles.review}>
            <strong>{projectName(track, number)}</strong>
            <p>
              {submission.status}
              {submission.grade !== undefined
                ? " · " + submission.grade + "%"
                : ""}
            </p>
            {submission.remarks && <p>{submission.remarks}</p>}
          </div>
        )}
        <div className={styles.actions}>
          <Button asChild>
            <Link href={activityPath(track, number)}>
              {submission ? "View submission" : "Open activity"}
              <ArrowRight size={16} />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link
              href={`/tracks/${track.id}?module=${number}#module-${number}`}
            >
              <BookOpen size={16} />
              View module
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
