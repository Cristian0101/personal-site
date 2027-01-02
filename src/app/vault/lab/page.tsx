import Link from "next/link";
import Image from "next/image";
import { labs } from "./data";
import {
  MicrophoneStage,
  ChatCircleDots,
  Target,
  ChartBar,
  FlowArrow,
  Calculator,
  RocketLaunch,
  CalendarDots,
  ArrowUpRight,
} from "@phosphor-icons/react/dist/ssr";
const icons = {
  interview: MicrophoneStage,
  objections: ChatCircleDots,
  discovery: Target,
  funnel: ChartBar,
  workflow: FlowArrow,
  roi: Calculator,
  launch: RocketLaunch,
  reset: CalendarDots,
};
export const metadata = {
  title: "Practice Lab | The Vault",
  description:
    "Eight hands-on exercises for tech sales, AI workflows and building a business. No sign-in.",
  alternates: { canonical: "/vault/lab" },
  openGraph: {
    title: "Practice Lab | The Vault",
    url: "/vault/lab",
    images: [
      {
        url: "/vault/media/agent-scorecard/1.jpg",
        alt: "An illustrated weekly AI scorecard",
      },
    ],
  },
};
export default function LabIndex() {
  return (
    <section className="lab-home">
      <Link href="/vault#library">← All visual guides</Link>
      <header>
        <div className="nm-author">The Vault / Interactive</div>
        <h1>
          Practice Lab<span>.</span>
        </h1>
        <p>Make a decision. See what changes. Try again.</p>
        <small>
          Eight short exercises with worked examples. Feedback uses local rules.
          No sign-in or saved history.
        </small>
      </header>
      <div className="lab-cards">
        {labs.map((l, i) => {
          const Icon = icons[l.id];
          return (
            <Link
              key={l.id}
              className="lab-card"
              data-brand={l.brand}
              href={"/vault/lab/" + l.id}
              prefetch={false}
            >
              <div className="lab-line">
                <span>
                  0{i + 1} / {l.mode}
                </span>
                <Image
                  src={"/vault/" + l.brand.toLowerCase() + ".png"}
                  alt={l.brand}
                  width={28}
                  height={28}
                  unoptimized
                />
              </div>
              <Icon
                className="lab-icon"
                weight="duotone"
                size={66}
                aria-hidden
              />
              <h2>{l.title}</h2>
              <p>{l.hint}</p>
              <div className="lab-line">
                <span>{l.minutes} min</span>
                <strong>
                  Start <ArrowUpRight size={20} aria-hidden />
                </strong>
              </div>
            </Link>
          );
        })}
      </div>
      <p>
        Looking for an earlier worksheet?{" "}
        <Link href="/vault/archive">Browse the template archive ↗</Link>
      </p>
    </section>
  );
}
