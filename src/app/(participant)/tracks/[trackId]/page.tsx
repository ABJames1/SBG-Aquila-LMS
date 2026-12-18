import { requireMembership } from "@/features/tracks/enrollment";
import Course from "@/features/tracks/course";
type Props = { params: Promise<{ trackId: string }> };
async function getTrack({ params }: Props) {
  const { trackId } = await params;
  return requireMembership(trackId);
}
export async function generateMetadata(props: Props) {
  return { title: (await getTrack(props)).name + " | Aquila" };
}
export default async function Page(props: Props) {
  const track = await getTrack(props);
  return <Course key={track.id} track={track} />;
}
