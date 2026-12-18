"use server";
import { redirect } from "next/navigation";
import { join } from "./enrollment";

export async function enroll(id: string, _previous: string, data: FormData) {
  const key = data.get("key");
  if (typeof key !== "string" || !(await join(id, key)))
    return "Incorrect enrollment key. Check with your track lead or co-lead and try again.";
  redirect("/tracks");
}
