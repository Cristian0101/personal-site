import { Roadmap } from "./Roadmap";

export const metadata = {
  title: "Start here — Your next step in tech sales",
  description:
    "Choose where you are in tech sales. Get an exercise, a free tool and a field guide for your next step, from applying for a job to finding your first customer.",
  alternates: { canonical: "/start" },
  openGraph: { title: "Start here — Your next step in tech sales", url: "/start" },
};

export default function StartPage() {
  return (
    <main id="main" className="mono start-page">
      <div className="path-intro">
        <h1>
          Where are you <em>today?</em>
        </h1>
        <p>Pick a goal. I’ll give you three things to try and a free tool to help.</p>
      </div>
      <Roadmap />
    </main>
  );
}
