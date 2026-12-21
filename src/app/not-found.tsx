import Link from "next/link";
import { Arrow } from "@/components/monochrome/Mark";
export const metadata = {
  title: "Page not found — Cristian Sanchez-Aguilera",
  alternates: { canonical: null },
};
export default function NotFound() {
  return (
    <main id="main" className="mono section status-page">
      <span className="eyebrow">404</span>
      <h1>
        Page <em>not found.</em>
      </h1>
      <div className="actions">
        <Link className="button" href="/">
          Back home <Arrow />
        </Link>
        <Link href="/resources">
          All resources <Arrow />
        </Link>
      </div>
    </main>
  );
}
