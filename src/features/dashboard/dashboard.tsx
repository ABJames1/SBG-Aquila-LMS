"use client";
import { useState, type ReactNode } from "react";
import {
  LayoutDashboard,
  BookOpen,
  ClipboardList,
  ChartNoAxesColumn,
  CalendarDays,
  Map,
  Bell,
  Search,
  ChevronDown,
  Megaphone,
  X,
} from "lucide-react";
import { Dialog, DropdownMenu as Menu } from "radix-ui";
import { Button } from "@/components/ui/button";
import { tracks, announcement, type Track } from "@/data/mock/tracks";
import { metrics } from "./metrics";
import {
  ActiveTrack,
  TrackOverview,
  TrackSelector,
  Submissions,
  Timeline,
  Deadlines,
} from "./panels";
type Show = (title: string, content: ReactNode) => void;
function Brand() {
  return (
    <div className="brand">
      <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
        <path d="M1 36L25 4L46 39L30 32L24 19L14 33Z" fill="#1165da" />
        <path d="M4 42L26 26L42 20L27 32Z" fill="#38baff" />
      </svg>
      <div>
        Aquila<small>AWS SBG LMS</small>
      </div>
    </div>
  );
}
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
export default function Dashboard({ today }: { today: string }) {
  const [track, select] = useState(tracks[0]);
  const [visible, banner] = useState(true);
  const [modal, setModal] = useState<{
    title: string;
    content: ReactNode;
  } | null>(null);
  const show: Show = (title, content) => setModal({ title, content });
  const settings = () =>
    show(
      "Dashboard settings",
      <Button
        onClick={() => {
          banner(!visible);
          setModal(null);
        }}
      >
        {visible ? "Hide" : "Show"} workshop announcement
      </Button>,
    );
  const roadmap = () =>
    show(track.name + " roadmap", <Timeline track={track} full />);
  const { current } = metrics(track);
  return (
    <div id="dashboard">
      <div className="topbar">
        <div className="bar-inner">
          <Brand />
          <nav aria-label="Main navigation">
            <a href="#dashboard" aria-current="page">
              <LayoutDashboard />
              Dashboard
            </a>
            <button
              aria-haspopup="dialog"
              onClick={() =>
                show(
                  "My Tracks",
                  <TrackSelector
                    track={track}
                    select={(t) => {
                      select(t);
                      setModal(null);
                      window.scrollTo(0, 0);
                    }}
                  />,
                )
              }
            >
              <BookOpen />
              My Tracks
            </button>
            <button aria-haspopup="dialog" onClick={roadmap}>
              <Map />
              Learning Roadmap
            </button>
            <a href="#assignments">
              <ClipboardList />
              Assignments
            </a>
            <button
              aria-haspopup="dialog"
              onClick={() =>
                show(
                  "Upcoming Deadlines",
                  <Deadlines
                    today={today}
                    track={track}
                    open={(name, days) =>
                      show(
                        name,
                        track.name +
                          " · Due in " +
                          days +
                          " days · Awaiting submission",
                      )
                    }
                  />,
                )
              }
            >
              <CalendarDays />
              Upcoming Deadlines
            </button>
            <a href="#progress">
              <ChartNoAxesColumn />
              My Progress
            </a>
          </nav>{" "}
          <Button
            aria-label="Notifications"
            variant="ghost"
            className="bell"
            onClick={() => {
              show("Notifications", announcement);
              banner(false);
            }}
          >
            <Bell size={21} />
            {visible && <i />}
          </Button>
          <Menu.Root>
            <Menu.Trigger
              className="flex items-center gap-2"
              aria-label="Profile menu"
            >
              <span className="avatar">AS</span>
              <ChevronDown size={16} />
            </Menu.Trigger>
            <Menu.Portal>
              <Menu.Content className="popover" align="end">
                <Menu.Item
                  onSelect={() =>
                    show(
                      "Alex Santos",
                      "Participant · AWS SBG · Sample profile",
                    )
                  }
                >
                  My profile
                </Menu.Item>
                <Menu.Item onSelect={settings}>Settings</Menu.Item>
                <Menu.Item disabled>Log out · Demo</Menu.Item>
              </Menu.Content>
            </Menu.Portal>
          </Menu.Root>
        </div>
      </div>{" "}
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
          <ActiveTrack
            track={track}
            roadmap={roadmap}
            continueLesson={() =>
              current < 0
                ? roadmap()
                : show(
                    track.modules[current].title,
                    <>
                      <p>{track.description}</p>
                      <p className="mt-4">
                        Module preview · Full lessons will be available in the
                        learning pages.
                      </p>
                    </>,
                  )
            }
          />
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
      <Dialog.Root
        open={!!modal}
        onOpenChange={(value) => {
          if (!value) setModal(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-slate-950/30 z-20" />
          <Dialog.Content className="modal" aria-describedby={undefined}>
            <Dialog.Title>{modal?.title}</Dialog.Title>
            {modal?.content}
            <Dialog.Close aria-label="Close" className="absolute top-6 right-6">
              <X />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
