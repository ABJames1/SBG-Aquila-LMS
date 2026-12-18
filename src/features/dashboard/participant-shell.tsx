"use client";
import { useState, type ReactNode } from "react";
import {
  LayoutDashboard,
  Compass,
  BookOpen,
  ClipboardList,
  ChartNoAxesColumn,
  CalendarDays,
  Bell,
  ChevronDown,
  X,
} from "lucide-react";
import { Dialog, DropdownMenu as Menu } from "radix-ui";
import { Button } from "@/components/ui/button";
import { announcement, type Track } from "@/data/mock/tracks";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { createContext, useContext } from "react";
import { Deadlines } from "./panels";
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

import {
  type Changes,
  type Attempt,
  withChanges,
  activityPath,
} from "../tracks/attempts";
type Session = {
  enrolled: Track[];
  markComplete: (index: number) => void;
  comments: Record<string, string[]>;
  comment: (key: string, text: string) => void;
  today: string;
  changes: Changes;
  update: (key: string, value: Attempt) => void;

  track?: Track;
  select: (t: Track) => void;
  show: Show;
  visible: boolean;
  banner: (v: boolean) => void;
};
const Participant = createContext<Session | null>(null);
export function useParticipant() {
  const value = useContext(Participant);
  if (!value) throw Error("Missing participant layout");
  return value;
}
export default function ParticipantShell({
  members,
  today,
  children,
}: {
  members: Track[];
  today: string;
  children: ReactNode;
}) {
  const path = usePathname();
  const { trackId } = useParams();
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const enrolled = members.map((t) => ({
    ...t,
    modules: t.modules.map((m, i) => ({
      ...m,
      completed: m.completed || !!completed[t.id + ":" + i],
    })),
  }));
  const [selected, setSelected] = useState("");
  const track =
    enrolled.find((t) => t.id === trackId) ??
    enrolled.find((t) => t.id === selected) ??
    enrolled[0];
  if (track && track.id !== selected) setSelected(track.id);
  const select = (t: Track) => setSelected(t.id);
  const markComplete = (index: number) => {
    if (track?.modules[index]?.rule === "manual")
      setCompleted((old) => ({ ...old, [track.id + ":" + index]: true }));
  };
  const hasCloud = enrolled.some((t) => t.id === "cloud");
  const [changes, setChanges] = useState<Changes>({});
  const [comments, setComments] = useState<Record<string, string[]>>({});
  const comment = (key: string, text: string) =>
    setComments((old) => ({ ...old, [key]: [...(old[key] ?? []), text] }));
  const update = (key: string, value: Attempt) =>
    setChanges((old) => ({ ...old, [key]: value }));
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
  return (
    <div id="dashboard">
      <div className="topbar">
        <div className="bar-inner">
          <Brand />
          <nav aria-label="Main navigation">
            <Link
              href="/dashboard"
              aria-current={path === "/dashboard" ? "page" : undefined}
            >
              <LayoutDashboard />
              Dashboard
            </Link>
            <Link
              href="/discover"
              aria-current={path.startsWith("/discover") ? "page" : undefined}
            >
              <Compass />
              Tracks
            </Link>
            <Link
              href="/tracks"
              aria-current={path.startsWith("/tracks") ? "page" : undefined}
            >
              <BookOpen />
              My Tracks
            </Link>
            <Link href="/dashboard#assignments">
              <ClipboardList />
              Assignments
            </Link>
            <button
              aria-haspopup="dialog"
              onClick={() =>
                show(
                  "Upcoming Deadlines",
                  !enrolled.length
                    ? "Enroll in a track to see upcoming deadlines."
                    : enrolled.map((track) => (
                        <Deadlines
                          key={track.id}
                          today={today}
                          track={{
                            ...track,
                            deadlines: track.deadlines.filter(
                              (d) =>
                                !changes[activityPath(track, d.module)]?.file,
                            ),
                          }}
                          close={() => setModal(null)}
                        />
                      )),
                )
              }
            >
              <CalendarDays />
              Upcoming Deadlines
            </button>
            <Link href="/dashboard#progress">
              <ChartNoAxesColumn />
              My Progress
            </Link>
          </nav>{" "}
          <Button
            aria-label="Notifications"
            variant="ghost"
            className="bell"
            onClick={() => {
              show(
                "Notifications",
                hasCloud ? announcement : "No new notifications.",
              );
              banner(false);
            }}
          >
            <Bell size={21} />
            {hasCloud && visible && <i />}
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
      <Participant.Provider
        value={{
          track: track && withChanges(track, changes),
          enrolled,
          markComplete,
          select,
          visible: hasCloud && visible,
          banner,
          show,
          comments,
          comment,
          today,
          changes,
          update,
        }}
      >
        {children}
      </Participant.Provider>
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
