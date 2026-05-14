import type { MetadataRoute } from "next";
import { SITE } from "@/lib/copy";

// Required under ``output: "export"`` — tells Next this route is build-time
// static, not dynamic-per-request.
export const dynamic = "force-static";

/**
 * robots.txt — allow everything. Single page site, nothing private.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
