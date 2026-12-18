import { notFound } from "next/navigation";
import { requireMembership } from "@/features/tracks/enrollment";
import Activity from "@/features/tracks/activity";

export default async function Page({
  params,
}: {
  params: Promise<{ trackId: string; moduleId: string }>;
}) {
  const { trackId, moduleId } = await params;
  const track = await requireMembership(trackId);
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
