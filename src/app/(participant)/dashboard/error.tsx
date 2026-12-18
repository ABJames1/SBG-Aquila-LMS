"use client";
export default function Failure({ reset }: { reset: () => void }) {
  return (
    <main className="p-12">
      <h1>Dashboard unavailable</h1>
      <button onClick={reset}>Try again</button>
    </main>
  );
}
