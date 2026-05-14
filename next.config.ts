import type { NextConfig } from "next";

/**
 * Static export — every route on this site is prerenderable, so we let
 * Next generate a pure HTML directory (``out/``) that Cloudflare Pages
 * serves as static assets. Avoids the SSR / symlink / functions detection
 * path that breaks on Pages' asset validator.
 *
 * Trade-off: ``next/image``'s built-in optimizer needs a server, so we set
 * ``images.unoptimized = true``. Our two wolf PNGs are already passed
 * through ``sharp`` in ``scripts/generate-assets.mjs`` (alpha pass + flatten),
 * and downstream PNG sizes are reasonable.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // ``trailingSlash`` makes the export structure friendlier to static-host
  // path rewriting (``/privacy/`` resolves to ``/privacy/index.html``).
  trailingSlash: true,
};

export default nextConfig;
