import { createHmac } from "node:crypto";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { tracks, type Track } from "@/data/mock/tracks";
import { curriculum } from "@/data/mock/curriculum";

// Demo only. Replace shared keys and browser membership with account records.
const keys = new Map([
  ["cloud", "CLOUD-2026"],
  ["web", "WEB-2026"],
  ["ai", "ML-2026"],
]);
function token(id: string) {
  return createHmac("sha256", keys.get(id)!)
    .update("aquila:" + id)
    .digest("hex");
}
export async function join(id: string, key: string) {
  const expected = keys.get(id);
  if (!expected || key.trim() !== expected) return false;
  (await cookies()).set("aquila-" + id, token(id), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return true;
}
export async function memberships() {
  const jar = await cookies();
  return tracks
    .filter(
      (t) => keys.has(t.id) && jar.get("aquila-" + t.id)?.value === token(t.id),
    )
    .map(freshTrack);
}
function freshTrack(t: Track): Track {
  return {
    ...t,
    description: curriculum[t.id].summary,
    submissions: [],
    modules: t.modules.map((m) => ({ ...m, completed: false })),
  };
}
export async function requireMembership(id: string) {
  if (!tracks.some((t) => t.id === id)) notFound();
  const track = (await memberships()).find((t) => t.id === id);
  if (!track) redirect("/discover/" + id);
  return track;
}
