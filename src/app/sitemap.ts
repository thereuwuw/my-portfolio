import type { MetadataRoute } from "next";
import { navigation } from "@/data/site";
import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...navigation.map(({ href }) => href),
    ...projects.map(({ slug }) => `/projects/${slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, siteUrl).toString() }));
}
