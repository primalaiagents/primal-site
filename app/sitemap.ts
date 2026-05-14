import type { MetadataRoute } from "next";
import { SITE } from "@/lib/copy";

// Required under ``output: "export"`` — tells Next this route is build-time
// static, not dynamic-per-request.
export const dynamic = "force-static";

/**
 * sitemap.xml — homepage + privacy. Tiny site, exhaustive sitemap is fine.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE.url}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
