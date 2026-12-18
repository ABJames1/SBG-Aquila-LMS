import { notFound } from "next/navigation";
import { tracks } from "@/data/mock/tracks";
import Overview from "@/features/tracks/overview";
export default async function Page({
  params,
}: {
  params: Promise<{ trackId: string }>;
}) {
  const { trackId } = await params;
  const track = tracks.find((t) => t.id === trackId);
  if (!track) notFound();
  return (
    <Overview
      key={track.id}
      id={track.id}
      name={track.name}
      count={track.modules.length}
    />
  );
}
