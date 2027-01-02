import type { Metadata } from "next";
import type { Resource } from "./library";
export function meta(r?: Resource): Metadata {
  const title = r
    ? r.title + " | Northmark Vault"
    : "Northmark Vault | Free tools for tech sales and AI";
  const description = r
    ? r.outcome
    : "Free tools to build your career and business. Break into tech sales or build with AI.";
  const url = "/vault" + (r ? "/" + r.slug : "");
  const images = [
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
