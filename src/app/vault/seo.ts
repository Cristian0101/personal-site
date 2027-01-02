import type { Metadata } from "next";
import type { Resource } from "./library";
import type { Edition } from "./editions";
export function meta(r?: Resource | Edition): Metadata {
  const title = r
    ? r.title + " | Northmark Vault"
    : "Northmark Vault | Free visual guides for tech sales and AI";
  const description = r
    ? "slides" in r
      ? r.use
      : r.outcome
    : "Save scripts, diagrams and printable guides for tech sales and building with AI. Browse free tools with no email required.";
  const url = "/vault" + (r ? "/" + r.slug : "");
  const images =
    r && "slides" in r
      ? [
          {
            url: "/vault/media/" + r.slug + "/1.jpg",
            width: 1080,
            height: 1350,
            alt: r.slides[0].heading,
          },
        ]
      : [
          {
            url: "/vault/cards/" + (r?.slug ?? "index"),
            width: 1200,
            height: 630,
            alt: title,
          },
        ];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images },
    twitter: { card: "summary_large_image", title, description, images },
    referrer: "no-referrer",
  };
}
