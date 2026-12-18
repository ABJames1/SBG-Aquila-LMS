"use client";
import { useState, type ReactNode } from "react";
import { Search, Megaphone, X } from "lucide-react";
import { metrics } from "./metrics";
import { useParticipant } from "./participant-shell";
import { Button } from "@/components/ui/button";
import { tracks, announcement, type Track } from "@/data/mock/tracks";
import { ActiveTrack, TrackOverview, Submissions, Timeline } from "./panels";
type Show = (title: string, content: ReactNode) => void;
function SearchBox({
  select,
  show,
}: {
  select: (t: Track) => void;
  show: Show;
}) {
  const [query, set] = useState("");
  const results = tracks
    .flatMap((t) =>
      [t.name, ...t.modules.map((m) => m.title)].map((title) => ({ title, t })),
    )
    .filter((r) => r.title.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div
      className="search"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set("");
      }}
    >
      <Search size={18} />
      <input
        aria-label="Search tracks and modules"
        placeholder="Search tracks and modules"
        value={query}
        onChange={(e) => set(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") set("");
        }}
      />
      {query.trim() && (
        <div className="popover absolute top-full mt-2 w-full">
          {results.length
            ? results.map(({ title, t }) => (
                <button
                  key={title}
                  onClick={() => {
                    select(t);
                    set("");
                    if (title !== t.name)
                      show(title, <Timeline track={t} full />);
                  }}
                >
                  {title}
                </button>
              ))
            : "No matches found"}
        </div>
      )}
    </div>
  );
}
export default function Dashboard() {
  const { track, select, show, visible, banner } = useParticipant();
  const { current } = metrics(track);
  return (
    <main>
      <header>
        <div>
          <h1>Good morning, Alex!</h1>
          <p>Ready to continue your learning journey?</p>
        </div>
        <SearchBox select={select} show={show} />
      </header>
      {visible && (
        <div className="announcement">
          <span className="tile">
            <Megaphone size={23} />
          </span>
          <div>
            <strong>Cloud Computing Workshop</strong>
            <p>{announcement}</p>
          </div>
          <Button
            aria-label="Dismiss announcement"
            className="ml-auto self-start"
            variant="ghost"
            onClick={() => banner(false)}
          >
            <X size={17} />
          </Button>
        </div>
      )}
      <div className="stack">
        <div className="tabs">
          {["In Progress", "Completed"].map((label, i) => (
            <button
              key={label}
              aria-pressed={Number(current < 0) === i}
              onClick={() => {
                const next = tracks.find(
                  (t) => Number(metrics(t).current < 0) === i,
                );
                if (next && Number(current < 0) !== i) select(next);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <ActiveTrack track={track} />{" "}
        <div id="progress">
          <TrackOverview track={track} />
        </div>
        <Submissions
          track={track}
          open={(s) =>
            show(
              s.name,
              <>
                <strong>{track.name}</strong>
                <p>
                  Submitted {s.date} · {s.status}
                </p>
                <p>
                  Grade · {s.grade === undefined ? "Pending" : s.grade + "%"}
                </p>
                <p className="mt-4">
                  {s.remarks ?? "Waiting for mentor feedback."}
                </p>
              </>,
            )
          }
        />
      </div>
    </main>
  );
}
