import { posts } from "@/lib/posts";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { rules } from "@/lib/rules";
import { readTime } from "@/lib/read-time";
import type { NewsletterIssue } from "@/lib/newsletter";

export type WritingKind = "newsletter" | "essay" | "notes";

export type Writing = {
  id: string;
  kind: WritingKind;
  title: string;
  subtitle: string;
  date: string;
  href: string;
  external?: boolean;
  source: string;
  readTime?: string;
  sortDate: string;
};

export const originMk2Issue: Writing = {
  id: "origin-mk-2-minimize-optimize",
  kind: "newsletter",
  title: "Origin Mk 2: Minimize & Optimize",
  subtitle: "Weekly notes on AI, tech sales, indie software, and building companies from $0.",
  date: "Sep 30, 2026",
  readTime: "4 min read",
  href: "https://cristians-newsletter-00abb3.beehiiv.com/p/origin-mk-2-minimize-optimize",
  external: true,
  source: "Origin",
  sortDate: "2026-09-30",
};

export const originIssue: Writing = {
  id: "origin-mk1-introductions",
  kind: "newsletter",
  title: "Origin Mk1: Intro / Product",
  subtitle: "Welcome to Origin — notes on founder life, tech sales, systems, and building.",
  date: "Sep 13, 2026",
  readTime: "3 min read",
  href: "https://cristians-newsletter-00abb3.beehiiv.com/p/origin-mk1-introductions",
  external: true,
  source: "Origin",
  sortDate: "2026-09-13",
};

export const defaultNewsletterIssues: Writing[] = [originMk2Issue, originIssue];

const nativeWritings: Writing[] = [
  {
    id: "northmark",
    kind: "essay",
    title: "Why I built Northmark.",
    subtitle: "A letter from Cristian Sanchez-Aguilera",
    date: "December 2026",
    href: "/northmark",
    source: "Letter",
    readTime: readTime(readFileSync(join(process.cwd(), "content/Why-I-Built-Northmark.md"), "utf8")),
    sortDate: "2026-12-01",
  },
  ...posts.map((post) => ({
    id: post.slug,
    kind: "essay" as const,
    title: post.title,
    subtitle: post.subtitle,
    date: post.date,
    href: `/blog/${post.slug}`,
    source: "Essay",
    readTime: post.readTime,
    sortDate: parseLooseDate(post.date),
  })),
  {
    id: "rules",
    kind: "notes",
    title: "29 Things I Know So Far",
    subtitle: "Principles collected from doing, failing, and paying attention.",
    date: "Living list",
    href: "/rules",
    source: "Notes",
    readTime: readTime(rules.join(" ")),
    sortDate: "2026-01-01",
  },
];

function parseLooseDate(value: string) {
  const parsed = new Date(value);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().slice(0, 10);
  }
  const monthYear = value.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (monthYear) {
    const month = new Date(`${monthYear[1]} 1, ${monthYear[2]}`).getMonth() + 1;
    return `${monthYear[2]}-${String(month).padStart(2, "0")}-01`;
  }
  return "1970-01-01";
}

function fromIssue(issue: NewsletterIssue): Writing {
  return {
    id: issue.id,
    kind: "newsletter",
    title: issue.title,
    subtitle: issue.subtitle ?? "A weekly Origin issue.",
    date: issue.date,
    href: issue.url,
    readTime: defaultNewsletterIssues.find((item) => item.href === issue.url.replace(/\/$/, ""))?.readTime
      ?? issue.readTime,
    external: true,
    source: "Origin",
    sortDate: parseLooseDate(issue.date),
  };
}

export function mergeWritings(issues: NewsletterIssue[]): Writing[] {
  const newsletters = issues.length ? issues.map(fromIssue) : defaultNewsletterIssues;
  const seen = new Set<string>();
  const merged: Writing[] = [];

  for (const item of [...newsletters, ...defaultNewsletterIssues, ...nativeWritings]) {
    const key = item.href.replace(/\/$/, "");
    if (seen.has(key) || seen.has(item.id)) continue;
    seen.add(key);
    seen.add(item.id);
    merged.push(item);
  }

  return merged.sort((a, b) => b.sortDate.localeCompare(a.sortDate));
}
