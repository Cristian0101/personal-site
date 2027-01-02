"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section>
      <h1>Couldn’t open the resource</h1>
      <button onClick={reset}>Try again</button>
    </section>
  );
}
