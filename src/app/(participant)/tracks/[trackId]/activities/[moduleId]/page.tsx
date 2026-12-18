import { notFound } from "next/navigation";
import { tracks } from "@/data/mock/tracks";
import Activity from "@/features/tracks/activity";

export default async function Page({
  params,
}: {
  params: Promise<{ trackId: string; moduleId: string }>;
}) {
  const { trackId, moduleId } = await params;
  const track = tracks.find((t) => t.id === trackId);
  const number = Number(moduleId);
  if (
    !track ||
    !/^\d+$/.test(moduleId) ||
    String(number) !== moduleId ||
    !track.modules[number - 1]
  )
    notFound();
  return <Activity key={trackId + moduleId} source={track} number={number} />;
}
