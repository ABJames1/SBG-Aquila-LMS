import Link from "next/link";
import { Compass, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function EmptyTracks() {
  return (
    <section className="mt-4 flex flex-col items-center gap-3 py-20 text-center bg-[url('/sky.svg')] bg-no-repeat bg-right-bottom bg-[length:auto_36%]">
      <Compass size={46} className="text-blue-600 mb-2" strokeWidth={1.5} />
      <h2>You haven’t enrolled in any tracks yet.</h2>
      <p>Explore the available tracks and choose one to get started.</p>
      <Button asChild className="mt-3">
        <Link href="/discover">
          Browse Tracks <ArrowRight size={17} />
        </Link>
      </Button>
    </section>
  );
}
