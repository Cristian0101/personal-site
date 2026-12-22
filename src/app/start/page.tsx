import { Roadmap } from "./Roadmap";

export const metadata = {
  title: "Start here — From BDR to BLDR",
  description:
    "Choose where you are in tech sales. Get an exercise, a free tool and a field guide for your next step, from applying for a job to finding your first customer.",
  alternates: { canonical: "/start" },
  openGraph: { title: "Start here — From BDR to BLDR", url: "/start" },
};

export default function StartPage() {
  return (
    <main id="main" className="mono start-page">
      <div className="path-intro">
        <h1>
          From BDR to <em>BLDR.</em>
        </h1>
        <p>Pick where you are today. I’ll show you what I’d work on next.</p>
      </div>
      <Roadmap />
    </main>
  );
}
