import { notFound } from "next/navigation";
import { requireMembership } from "@/features/tracks/enrollment";
import Viewer from "@/features/modules/viewer";
type Props = { params: Promise<{ trackId: string; moduleId: string }> };
async function moduleInfo({ params }: Props) {
  const { trackId, moduleId } = await params;
  const n = Number(moduleId);
  const lesson = (await requireMembership(trackId)).modules[n - 1];
  if (!lesson || String(n) !== moduleId) notFound();
  return { title: lesson.title, n, trackId };
}
export async function generateMetadata(props: Props) {
  return { title: (await moduleInfo(props)).title + " | Aquila" };
}
export default async function Page(props: Props) {
  const { n, trackId } = await moduleInfo(props);
  return <Viewer key={trackId + n} number={n} trackId={trackId} />;
}
