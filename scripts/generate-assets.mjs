/**
 * Generate favicons + OG/social cards from the source wolf-head image.
 *
 * Run once after the source PNG lands in /public; commit the outputs.
 * Idempotent — safe to re-run.
 *
 *   node scripts/generate-assets.mjs
 */
import sharp from "sharp";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const SOURCE = path.join(PUBLIC, "wolf-head.png");

if (!existsSync(SOURCE)) {
  console.error(`Source image missing: ${SOURCE}`);
  process.exit(1);
}

const out = (name) => path.join(PUBLIC, name);

// ──────────────────────────────────────────────────────────────────────
// Step 0 — strip the white background from the source PNGs.
//
// Both wolves are dark-on-white RGB (no alpha). The dark-mode hero needs
// them transparent so the page bg shows through. Luma-to-alpha pass:
// near-white pixels become fully transparent; anti-aliased edges get a
// soft alpha falloff so the silhouette has no halo. Overwrites the two
// public PNGs in place; the brand/source originals stay untouched.
// ──────────────────────────────────────────────────────────────────────
async function lumaToAlpha(inPath) {
  const { data, info } = await sharp(inPath)
    .removeAlpha()
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const lum = r * 0.299 + g * 0.587 + b * 0.114;
    if (lum > 240) {
      data[i + 3] = 0;
    } else if (lum > 200) {
      // Anti-aliased edge — proportional alpha so the silhouette doesn't
      // ring with a hard cutoff.
      data[i + 3] = Math.round(255 * (240 - lum) / 40);
    }
  }
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png()
    .toFile(inPath + ".tmp");
  await sharp(inPath + ".tmp").toFile(inPath);
  await sharp(inPath + ".tmp").metadata(); // dummy await to ensure flush
}

await lumaToAlpha(SOURCE);
await lumaToAlpha(path.join(PUBLIC, "wolf-running.png"));
console.log("stripped white background from wolf-head + wolf-running");

const sources = {
  // The wolf head, now alpha-clean. Favicons get composited onto brand-dark
  // so the icon looks intentional rather than transparent-on-whatever.
  square: sharp(SOURCE).flatten({ background: "#0A0A0B" }),
};

const PNG_SIZES = [
  { name: "favicon-16x16.png", size: 16 },
  { name: "favicon-32x32.png", size: 32 },
  { name: "apple-touch-icon.png", size: 180 },
  { name: "android-chrome-192x192.png", size: 192 },
  { name: "android-chrome-512x512.png", size: 512 },
];

for (const { name, size } of PNG_SIZES) {
  await sources.square
    .clone()
    .resize(size, size, { fit: "contain", background: "#0A0A0B" })
    .png()
    .toFile(out(name));
  console.log(`wrote ${name}`);
}

// ICO is just a PNG payload at 32x32 for modern browsers; legacy ICO containers
// need a separate library. Sharp's PNG-as-favicon.ico works everywhere current.
await sources.square
  .clone()
  .resize(32, 32, { fit: "contain", background: "#0A0A0B" })
  .png()
  .toFile(out("favicon.ico"));
console.log("wrote favicon.ico");

// ──────────────────────────────────────────────────────────────────────
// OG / social cards
//
// 1200x630 (Twitter / LinkedIn / Slack) — wolf head on the right third, dark
// gradient on the left, PRIMAL wordmark + tagline composed as inline SVG so
// the rendered text scales cleanly.
// ──────────────────────────────────────────────────────────────────────

async function makeSocialCard(width, height, file) {
  const headPx = Math.round(height * 0.78); // wolf takes up ~78% of vertical space
  const head = await sharp(SOURCE)
    .flatten({ background: "#0A0A0B" })
    .resize(headPx, headPx, { fit: "contain", background: "#0A0A0B" })
    .png()
    .toBuffer();

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#0A0A0B"/>
          <stop offset="60%" stop-color="#0A0A0B"/>
          <stop offset="100%" stop-color="#16161A"/>
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#bg)"/>
      <text x="80" y="${Math.round(height * 0.42)}"
            font-family="Inter, system-ui, sans-serif"
            font-size="${Math.round(height * 0.18)}"
            font-weight="800" letter-spacing="-2"
            fill="#E8E8EA">PRIMAL</text>
      <text x="80" y="${Math.round(height * 0.55)}"
            font-family="Inter, system-ui, sans-serif"
            font-size="${Math.round(height * 0.04)}"
            font-weight="500" letter-spacing="0"
            fill="#9696A0">The reliability and interoperability</text>
      <text x="80" y="${Math.round(height * 0.62)}"
            font-family="Inter, system-ui, sans-serif"
            font-size="${Math.round(height * 0.04)}"
            font-weight="500" letter-spacing="0"
            fill="#9696A0">layer for AI agents.</text>
      <text x="80" y="${Math.round(height * 0.86)}"
            font-family="JetBrains Mono, ui-monospace, monospace"
            font-size="${Math.round(height * 0.032)}"
            font-weight="500"
            fill="#7A1620">pip install primal-ai</text>
    </svg>
  `;

  await sharp(Buffer.from(svg))
    .composite([
      {
        input: head,
        left: width - headPx - 60,
        top: Math.round((height - headPx) / 2),
      },
    ])
    .png()
    .toFile(out(file));
  console.log(`wrote ${file}`);
}

await makeSocialCard(1200, 630, "og-image.png");
await makeSocialCard(1280, 640, "github-social.png");

console.log("\nAll assets generated.");
