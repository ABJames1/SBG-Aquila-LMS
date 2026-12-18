import Shell from "@/features/dashboard/participant-shell";
import { connection } from "next/server";
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();
  return <Shell today={new Date().toISOString()}>{children}</Shell>;
}
