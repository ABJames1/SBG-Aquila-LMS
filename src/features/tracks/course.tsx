"use client";
import { useSearchParams, useRouter } from "next/navigation";
import Roadmap from "./roadmap";
import { activityPath } from "./attempts";
import Link from "next/link";
import { useState } from "react";
import { Tabs, Accordion } from "radix-ui";
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  NotebookText,
  Megaphone,
  CheckCircle2,
  Download,
} from "lucide-react";
import { resources } from "@/data/mock/lessons";
import { curriculum } from "@/data/mock/curriculum";
import type { Track } from "@/data/mock/tracks";
import { metrics } from "../dashboard/metrics";
import { Submissions } from "../dashboard/panels";
import { useParticipant } from "../dashboard/participant-shell";
import styles from "./tracks.module.css";
function Lessons({ track: t, focus }: { track: Track; focus: number }) {
  const data = curriculum[t.id];
  const { current } = metrics(t);
  const ids = ["general", ...t.modules.map((_, i) => "module-" + (i + 1))];
  const [opened, setOpened] = useState([
    "general",
    ids[focus || Math.max(0, current) + 1],
  ]);
  const outline = [
    t.name,
    data.summary,
    ...t.modules.map((m, i) =>
      [i + 1, m.title, data.activities[i]].join(" · "),
    ),
  ].join("\n\n");
  return (
    <Accordion.Root type="multiple" value={opened} onValueChange={setOpened}>
      {ids.map((id, index) => {
        const m = t.modules[index - 1];
        return (
          <Accordion.Item key={id} id={id} value={id} className={styles.unit}>
            <div className={styles.strip}>
              <Accordion.Header className="flex-1">
                <Accordion.Trigger>
                  <ChevronDown size={20} />
                  {m ? "Module " + index + " · " + m.title : "General"}
                  {m && (
                    <span className="ml-auto text-[13px] font-medium flex items-center gap-2">
                      {m.completed ? (
                        <>
                          <CheckCircle2 size={16} />
                          Completed
                        </>
                      ) : index === current + 1 ? (
                        "In progress"
                      ) : (
                        "Upcoming"
                      )}
                    </span>
                  )}
                </Accordion.Trigger>
              </Accordion.Header>
              {!m && (
                <button onClick={() => setOpened(opened.length ? [] : ids)}>
                  {opened.length ? "Collapse all" : "Expand all"}
                </button>
              )}
            </div>
            <Accordion.Content className={styles.content}>
              {m ? (
                <>
                  <a
                    href={resources[t.id][index - 1].url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink />
                    <div>
                      <strong>{resources[t.id][index - 1].title}</strong>
                      <p>
                        {resources[t.id][index - 1].provider} · Opens in a new
                        tab
                      </p>
                    </div>
                  </a>
                  <Link href={`/tracks/${t.id}/modules/${index}`}>
                    <BookOpen />
                    <strong>Module details · {m.title}</strong>
                    <ChevronRight className="ml-auto" />
                  </Link>
                  <Link href={activityPath(t, index)}>
                    <NotebookText />
                    <div>
                      <strong>Workshop activity · {m.title}</strong>
                      <p>{data.activities[index - 1]}</p>
                    </div>
                    <ChevronRight className="ml-auto" />
                  </Link>
                  <a
                    download={t.id + "-" + id + ".txt"}
                    href={
                      "data:text/plain;charset=utf-8," +
                      encodeURIComponent(
                        m.title + "\n\n" + data.activities[index - 1],
                      )
                    }
                  >
                    <Download />
                    Download activity <small>TXT</small>
                  </a>
                </>
              ) : (
                <>
                  <div>
                    <Megaphone />
                    <div>
                      <Link
                        href={activityPath(
                          t,
                          current < 0 ? t.modules.length : current + 1,
                        )}
                      >
                        <strong>Workshop announcement</strong>
                      </Link>
                      <p>{data.notice}</p>
                    </div>
                  </div>
                  <a
                    href={
                      "data:text/plain;charset=utf-8," +
                      encodeURIComponent(outline)
                    }
                    download={t.id + "-outline.txt"}
                  >
                    <Download />
                    Track syllabus <small>TXT</small>
                  </a>
                  <a href={data.guide} target="_blank" rel="noreferrer">
                    <ExternalLink />
                    Reference guide · {new URL(data.guide).hostname}
                  </a>
                </>
              )}
            </Accordion.Content>
          </Accordion.Item>
        );
      })}
    </Accordion.Root>
  );
}
export default function Course({ track: t }: { track: Track }) {
  const data = curriculum[t.id];
  const { track } = useParticipant();
  const router = useRouter();
  const params = useSearchParams();
  const tabs = ["Modules", "Roadmap", "Participants", "Grades"];
  const active =
    tabs.find((label) => label.toLowerCase() === params.get("tab")) ??
    "Modules";
  const number = Number(params.get("module"));
  const focus = t.modules[number - 1] ? number : 0;

  if (!track || track.id !== t.id) return null;
  const { done, total, percent } = metrics(track);
  return (
    <main className={styles.page}>
      <div className="flex items-center gap-2 text-slate-600">
        <Link href="/tracks" className="text-blue-700 hover:underline">
          My Tracks
        </Link>
        <ChevronRight size={16} />
        {t.name}
      </div>
      <div className={styles.title}>
        <div>
          <h1>{t.name}</h1>
          <p>{data.summary}</p>
        </div>
        <div>
          <strong>
            {done} of {total} modules completed · {percent}%
          </strong>
          <progress aria-label="Track completion" value={percent} max={100} />
        </div>
      </div>
      <Tabs.Root
        value={active}
        onValueChange={(label) =>
          router.replace(
            "/tracks/" +
              t.id +
              (label === "Modules" ? "" : "?tab=" + label.toLowerCase()),
            { scroll: false },
          )
        }
      >
        <Tabs.List className={styles.tabs} aria-label="Track sections">
          {tabs.map((tab) => (
            <Tabs.Trigger key={tab} value={tab}>
              {tab}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        <Tabs.Content value="Modules">
          <Lessons key={focus} track={track} focus={focus} />
        </Tabs.Content>
        <Tabs.Content value="Roadmap">
          <Roadmap track={track} />
        </Tabs.Content>
        <Tabs.Content value="Participants">
          <section>
            <h2>Participants</h2>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [data.lead, "Lead"],
                  [data.coLead, "Co-lead"],
                  [data.mentor, "Mentor"],
                  ["Alex Santos (you)", "Participant"],
                ].map(([name, role]) => (
                  <tr key={name}>
                    <td>{name}</td>
                    <td>{role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </Tabs.Content>
        <Tabs.Content value="Grades">
          <Submissions track={track} />
        </Tabs.Content>
      </Tabs.Root>
    </main>
  );
}
