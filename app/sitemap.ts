import type { MetadataRoute } from "next";
import { absoluteUrl, sitemapPaths } from "@/lib/public-surface";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapPaths().map((path) => ({
    url: absoluteUrl(path),
  }));
}
