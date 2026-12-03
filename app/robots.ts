import type { MetadataRoute } from "next";
import { CANONICAL_ORIGIN, robotRules } from "@/lib/public-surface";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: robotRules(),
    sitemap: `${CANONICAL_ORIGIN}/sitemap.xml`,
    host: CANONICAL_ORIGIN,
  };
}
