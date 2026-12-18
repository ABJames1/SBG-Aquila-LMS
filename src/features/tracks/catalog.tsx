"use client";
import { useState } from "react";
import Link from "next/link";
import {
  Cloud,
  CodeXml,
  BrainCircuit,
  ArrowUpRight,
  Search,
  LayoutGrid,
  List,
  BookOpen,
} from "lucide-react";
import { useParticipant } from "../dashboard/participant-shell";
import { type Track } from "@/data/mock/tracks";
import { curriculum } from "@/data/mock/curriculum";
import { metrics } from "../dashboard/metrics";
import styles from "./tracks.module.css";
import EmptyTracks from "./empty";
type Listing = { id: string; name: string; count: number };
function Card({
  track: t,
  discover = false,
  joined = false,
}: {
  track: Track | Listing;
  discover?: boolean;
  joined?: boolean;
}) {
  const { lead, coLead, summary } = curriculum[t.id];
  const { percent, total } =
    "count" in t ? { percent: 0, total: t.count } : metrics(t);
  const Icon =
    t.id === "cloud" ? Cloud : t.id === "web" ? CodeXml : BrainCircuit;
  return (
    <Link
      href={(discover ? "/discover/" : "/tracks/") + t.id}
      className={styles.card}
      aria-label={t.name}
    >
      <div className={styles.cover} data-track={t.id}>
        <Icon size={74} strokeWidth={1.5} />
      </div>
      <div className={styles.info}>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-xs font-medium text-slate-600">
            {curriculum[t.id].code} · <BookOpen size={15} />
            {total} modules
          </span>
          <ArrowUpRight size={19} />
        </div>
        <h2>{t.name}</h2>
        <p>{summary}</p>
        <div className="text-[13px]">
          <b>Lead</b> · {lead}
          <br />
          <b>Co-lead</b> · {coLead}
        </div>
        {discover ? (
          <div className="mt-auto pt-5 flex justify-between items-center">
            <span
              className={
                joined ? "text-emerald-700 font-semibold" : "text-slate-600"
              }
            >
              {joined ? "Enrolled" : "Enrollment key required"}
            </span>
            <strong className="text-blue-700">View overview</strong>
          </div>
        ) : (
          <div className="mt-auto pt-5">
            <div className="flex justify-between text-[13px] font-semibold">
              <span>{percent === 100 ? "Completed" : "In progress"}</span>
              <span>{percent}%</span>
            </div>
            <progress
              value={percent}
              max="100"
              aria-label={t.name + " completion"}
            />
          </div>
        )}
      </div>
    </Link>
  );
}
export default function Catalog({ available }: { available?: Listing[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All tracks");
  const [sort, setSort] = useState("name");
  const [list, setList] = useState(false);
  const { enrolled } = useParticipant();
  const matches = (t: Listing | Track) =>
    [t.name, curriculum[t.id].code].some((value) =>
      value.toLowerCase().includes(query.trim().toLowerCase()),
    );
  if (available) {
    const found = available.filter(matches);
    return (
      <main className={styles.page}>
        <div className="flex justify-between items-center">
          <div>
            <h1>Tracks</h1>
            <p>Explore specialized tracks and meet the teams behind them.</p>
          </div>
          <div className={styles.controls}>
            <label>
              <Search size={17} />
              <input
                type="search"
                placeholder="Search by track name or code"
                aria-label="Search by track name or code"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>
        </div>
        <div className={styles.grid + " mt-6"}>
          {found.map((t) => (
            <Card
              key={t.id}
              track={t}
              discover
              joined={enrolled.some((e) => e.id === t.id)}
            />
          ))}
        </div>
        {!found.length && (
          <section className="text-center">
            No tracks match your search.{" "}
            <button
              className="text-blue-700 underline"
              onClick={() => setQuery("")}
            >
              Clear search
            </button>
          </section>
        )}
      </main>
    );
  }
  if (!enrolled.length)
    return (
      <main className={styles.page}>
        <h1>My Tracks</h1>
        <EmptyTracks />
      </main>
    );
  const results = enrolled
    .filter(
      (t) =>
        matches(t) &&
        (filter === "All tracks" ||
          (metrics(t).percent === 100) === (filter === "Completed")),
    )
    .sort((a, b) =>
      sort === "name"
        ? a.name.localeCompare(b.name)
        : metrics(b).percent - metrics(a).percent,
    );
  return (
    <main className={styles.page}>
      <h1>My Tracks</h1>
      <section className={styles.catalog}>
        <h2>Track overview</h2>
        <div className={styles.controls}>
          <select
            aria-label="Track status"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            {["All tracks", "In progress", "Completed"].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
          <label>
            <Search size={17} />
            <input
              type="search"
              placeholder="Search tracks"
              aria-label="Search tracks"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <select
            aria-label="Sort tracks"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="name">Sort by track name</option>
            <option value="progress">Highest progress first</option>
          </select>
          <div className="flex ml-auto">
            {[LayoutGrid, List].map((Icon, i) => (
              <button
                key={i}
                aria-label={i ? "List view" : "Card view"}
                aria-pressed={list === !!i}
                onClick={() => setList(!!i)}
              >
                <Icon size={19} />
              </button>
            ))}
          </div>
        </div>
        <div className={list ? styles.list : styles.grid}>
          {results.map((track) => (
            <Card key={track.id} track={track} />
          ))}
        </div>
        {!results.length && (
          <div className="py-12 text-center">
            No tracks match your search.{" "}
            <button
              className="text-blue-700 underline"
              onClick={() => {
                setFilter("All tracks");
                setQuery("");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
