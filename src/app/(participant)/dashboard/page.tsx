import Dashboard from "@/features/dashboard/dashboard";
import { connection } from "next/server";
export default async function Page() {
  await connection();
  return <Dashboard today={new Date().toISOString()} />;
}
