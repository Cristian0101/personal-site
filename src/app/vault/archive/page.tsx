import Link from "next/link";
import { library } from "../library";
export const metadata = {
  title: "Template archive | The Vault",
  description: "Free original worksheets, trackers and local calculators.",
  alternates: { canonical: "/vault/archive" },
};
export default function Archive() {
  return (
    <section className="v-heading">
      <Link href="/vault#library">← Library</Link>
      <h1>Template archive</h1>
      <p>
        The original {library.length} worksheets, trackers and calculators. No
        email required.
      </p>
      <Link className="v-primary" href="/vault/lab">
        Open Practice Lab ↗
      </Link>
      {["Outflow", "BLDR"].map((brand) => (
        <section key={brand} data-brand={brand} className="archive-list">
          <h2>{brand}</h2>
          {library
            .filter((r) => r.brand === brand)
            .map((r) => (
              <Link key={r.slug} prefetch={false} href={"/vault/" + r.slug}>
                {r.title} <span>{r.kind} ↗</span>
              </Link>
            ))}
        </section>
      ))}
    </section>
  );
}
