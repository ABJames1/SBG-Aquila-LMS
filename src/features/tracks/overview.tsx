"use client";
import { useActionState, useState } from "react";
import Link from "next/link";
import { Dialog } from "radix-ui";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  X,
} from "lucide-react";
import { curriculum } from "@/data/mock/curriculum";
import { Button } from "@/components/ui/button";
import { useParticipant } from "../dashboard/participant-shell";
import { enroll } from "./enroll";
import styles from "./tracks.module.css";

function EnrollmentForm({ id, name }: { id: string; name: string }) {
  const [error, submit, pending] = useActionState(enroll.bind(null, id), "");
  const [reveal, setReveal] = useState(false);
  return (
    <Dialog.Content className="modal">
      <Dialog.Title>Enroll in {name}</Dialog.Title>
      <Dialog.Description>
        Ask your lead or co-lead for the enrollment key. Your track code is
        different from this key.
      </Dialog.Description>
      <form action={submit} className="mt-5">
        <label className="font-semibold" htmlFor="key">
          Enrollment key
        </label>
        <div className="relative mt-2">
          <input
            id="key"
            name="key"
            type={reveal ? "text" : "password"}
            required
            autoComplete="off"
            placeholder="Enter enrollment key"
            className="rounded-lg border border-slate-300 py-3 pl-3 pr-12 w-full"
            aria-invalid={!!error}
          />
          <button
            type="button"
            className="absolute top-3 right-3"
            aria-label={reveal ? "Hide key" : "Show key"}
            onClick={() => setReveal(!reveal)}
          >
            {reveal ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        </div>
        {error && (
          <div role="alert" className="mt-3 text-red-700">
            {error}
          </div>
        )}
        <div className="flex justify-end gap-3 mt-6">
          <Dialog.Close asChild>
            <Button type="button" variant="outline" disabled={pending}>
              Cancel
            </Button>
          </Dialog.Close>
          <Button type="submit" disabled={pending}>
            {pending ? "Enrolling…" : "Enroll"}
          </Button>
        </div>
      </form>
      <Dialog.Close aria-label="Close" className="absolute top-7 right-6">
        <X size={20} />
      </Dialog.Close>
    </Dialog.Content>
  );
}
export default function Overview({
  id,
  name,
  count,
}: {
  id: string;
  name: string;
  count: number;
}) {
  const { enrolled } = useParticipant();
  const { code, summary, topics, lead, coLead, mentor } = curriculum[id];
  const joined = enrolled.some((t) => t.id === id);
  return (
    <main className={styles.page}>
      <Link
        href="/discover"
        className="flex gap-2 items-center text-blue-700 font-medium mb-5"
      >
        <ArrowLeft size={17} />
        Tracks
      </Link>
      <div className={styles.cover + " rounded-2xl"} data-track={id}>
        <div className="relative justify-self-start px-10 text-white drop-shadow-md">
          <strong className="tracking-widest">
            {code} · {count} MODULES
          </strong>
          <h1 className="mt-1">{name}</h1>
        </div>
      </div>
      <div className="grid grid-cols-[1.8fr_1fr] items-start gap-6 mt-6">
        <section className="p-8">
          <h2>About this track</h2>
          <p className="text-base leading-7 mt-2">{summary}</p>
          <h2 className="border-t border-slate-200 mt-6 pt-6 mb-4">
            What you’ll learn
          </h2>
          <ul className="grid gap-3">
            {topics.map((topic) => (
              <li key={topic} className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-blue-600" />
                {topic}
              </li>
            ))}
          </ul>
        </section>
        <section className="p-7">
          <h2>Meet your track team</h2>
          {[
            [lead, "Track lead"],
            [coLead, "Co-lead"],
            [mentor, "Mentor"],
          ].map(([person, role]) => (
            <div key={role} className="flex gap-4 items-center mt-5">
              <span className="avatar" aria-hidden>
                {person
                  .split(" ")
                  .map((word) => word[0])
                  .join("")}
              </span>
              <div>
                <strong>{person}</strong>
                <p>{role}</p>
              </div>
            </div>
          ))}
          <div className="mt-6 border-t border-slate-200 pt-6">
            {joined ? (
              <Button asChild className="w-full">
                <Link href={"/tracks/" + id}>
                  Go to Track <ArrowRight size={17} />
                </Link>
              </Button>
            ) : (
              <Dialog.Root>
                <Dialog.Trigger asChild>
                  <Button className="w-full">
                    <KeyRound size={17} />
                    Enroll
                  </Button>
                </Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Overlay className="fixed inset-0 bg-slate-950/30 z-20" />
                  <EnrollmentForm id={id} name={name} />
                </Dialog.Portal>
              </Dialog.Root>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
