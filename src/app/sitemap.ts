import { labs } from "./vault/lab/data";
import { editions } from "./vault/catalog";
import { library } from "./vault/library";
import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/lib/posts";
import { guidePath, guides } from "@/lib/field-guides";
import { SITE_URL } from "@/lib/seo";
import { allResources } from "@/lib/resources";
import { playbooks, playbookPath } from "@/lib/playbooks";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/northmark",
    "/start",
    "/now",
    "/guides",
    ...guides.map(({ id }) => guidePath(id)),
    "/about",
    "/businesses",
    "/blog",
    "/rules",
    "/resources",
    "/vault",
    "/vault/lab",
    "/vault/archive",
    ...labs.map(lab => "/vault/lab/" + lab.id),
    ...[...editions, ...library].map((r) => "/vault/" + r.slug),
    ...allResources.map((resource) => resource.path),
    ...playbooks.map(playbookPath),
  ];
  const postPaths = getAllSlugs().map((slug) => `/blog/${slug}`);

  return [...staticPaths, ...postPaths].map((pathname) => ({
    url: `${SITE_URL}${pathname}`,
  }));
}
