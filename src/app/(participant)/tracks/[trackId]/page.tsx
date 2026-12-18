import { notFound } from "next/navigation";
import { tracks } from "@/data/mock/tracks";
import Course from "@/features/tracks/course";
type Props = { params: Promise<{ trackId: string }> };
async function getTrack({ params }: Props) {
  const { trackId } = await params;
  return tracks.find((t) => t.id === trackId) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return { title: (await getTrack(props)).name + " | Aquila" };
}
export default async function Page(props: Props) {
  const track = await getTrack(props);
  return <Course key={track.id} track={track} />;
}
