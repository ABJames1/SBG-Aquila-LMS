import Shell from "@/features/dashboard/participant-shell";
import { memberships } from "@/features/tracks/enrollment";
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const members = await memberships();
  return (
    <Shell members={members} today={new Date().toISOString()}>
      {children}
    </Shell>
  );
}
