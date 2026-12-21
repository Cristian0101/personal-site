"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main id="main" className="mono section status-page">
      <h1>
        We couldn’t load <em>this page.</em>
      </h1>
      <div className="actions">
        <button className="button" onClick={reset}>
          Try again
        </button>
        <Link href="/">Back home</Link>
      </div>
    </main>
  );
}
