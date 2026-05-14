import type { MetadataRoute } from "next";
import { SITE } from "@/lib/copy";

/**
 * robots.txt — allow everything. Single page site, nothing private.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
