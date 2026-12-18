"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { Search, Megaphone, X } from "lucide-react";
import { metrics } from "./metrics";
import { useParticipant } from "./participant-shell";
import { Button } from "@/components/ui/button";
import { announcement, type Track } from "@/data/mock/tracks";
import { ActiveTrack, TrackOverview, Submissions } from "./panels";
function SearchBox({ select }: { select: (t: Track) => void }) {
  const router = useRouter();
  const [query, set] = useState("");
  const results = useParticipant()
    .enrolled.flatMap((t) =>
      [t.name, ...t.modules.map((m) => m.title)].map((title, index) => ({
        title,
        t,
        index,
      })),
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
            ? results.map(({ title, t, index }) => (
                <button
                  key={title}
                  onClick={() => {
                    select(t);
                    set("");
                    if (index) router.push(`/tracks/${t.id}/modules/${index}`);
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
import EmptyTracks from "../tracks/empty";
export default function Dashboard() {
  const { track } = useParticipant();
  if (!track)
    return (
      <main>
        <header>
          <h1>Welcome, Alex!</h1>
        </header>
        <EmptyTracks />
      </main>
    );
  return <EnrolledDashboard track={track} />;
}
function EnrolledDashboard({ track }: { track: Track }) {
  const { enrolled, select, visible, banner } = useParticipant();
  const { current } = metrics(track);
  return (
    <main>
      <header>
        <div>
          <h1>Good morning, Alex!</h1>
          <p>Ready to continue your learning journey?</p>
        </div>
        <SearchBox select={select} />
      </header>
      {visible && (
        <div className="announcement">
          <span className="tile">
            <Megaphone size={23} />
          </span>
          <div>
            <Link href="/tracks/cloud/activities/8" className="hover:underline">
              <strong>Cloud Computing Workshop</strong>
            </Link>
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
              disabled={
                !enrolled.some((t) => Number(metrics(t).current < 0) === i)
              }
              className="disabled:opacity-50"
              aria-pressed={Number(current < 0) === i}
              onClick={() => {
                const next = enrolled.find(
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
        <Submissions track={track} />
      </div>
    </main>
  );
}
