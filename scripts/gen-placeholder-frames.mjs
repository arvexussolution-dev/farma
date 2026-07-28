// Placeholder hero frame sequence — TEST MATERIAL, not the final asset.
//
// Fakes a slow dolly move out of a single still: each frame is a slightly
// narrower 16:9 crop that also slides left, so the window zooms in and pans at
// the same time. The real sequence will be extracted from video and dropped
// into public/frames/hero/ as finished files (see CLAUDE.md § Video generation).
//
// sharp is not a direct dependency of this project — it ships with next@16 and
// is hoisted to the root of node_modules. Nothing extra is installed. If a
// future npm install stops hoisting it, this script is the only thing that
// breaks, and it is a one-off tool.
//
// Run: node scripts/gen-placeholder-frames.mjs

import { mkdir, readdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(ROOT, "public", "img", "hala-solarni-paneli.webp");
const OUT_DIR = path.join(ROOT, "public", "frames", "hero");

// 90 frames rather than 120: at 1280px q70 the full 120 came to 6.95 MB, over
// the 6 MB budget in CLAUDE.md. Dropping to 90 keeps the frame quality and
// costs about 30 frames per screen of scrolling instead of 40, which a slow
// dolly does not show.
const FRAME_COUNT = 90;
const OUT_WIDTH = 1280;
const OUT_HEIGHT = 720; // 16:9
const QUALITY = 70;

// Crop window, in source pixels. Widest frame sits to the right of the source,
// narrowest sits flush against the left edge.
const CROP_WIDTH_START = 2200;
const CROP_WIDTH_END = 1600;
const CROP_LEFT_START = 200;
const CROP_LEFT_END = 0;

const lerp = (from, to, t) => from + (to - from) * t;

async function main() {
  const source = sharp(SOURCE);
  const { width: srcWidth, height: srcHeight } = await source.metadata();
  console.log(`source: ${path.relative(ROOT, SOURCE)} ${srcWidth}×${srcHeight}`);

  await mkdir(OUT_DIR, { recursive: true });

  // Drop any previous run so a shorter sequence cannot leave orphans behind.
  const existing = await readdir(OUT_DIR);
  await Promise.all(
    existing
      .filter((name) => /^hero-\d{4}\.webp$/.test(name))
      .map((name) => unlink(path.join(OUT_DIR, name))),
  );

  // Decode once, reuse the buffer for every crop.
  const raw = await source.toBuffer();

  let totalBytes = 0;

  for (let i = 0; i < FRAME_COUNT; i += 1) {
    const t = FRAME_COUNT === 1 ? 0 : i / (FRAME_COUNT - 1);

    const cropWidth = Math.round(lerp(CROP_WIDTH_START, CROP_WIDTH_END, t));
    const cropHeight = Math.round((cropWidth * OUT_HEIGHT) / OUT_WIDTH);
    const left = Math.round(lerp(CROP_LEFT_START, CROP_LEFT_END, t));
    const top = Math.round((srcHeight - cropHeight) / 2);

    if (left + cropWidth > srcWidth || top + cropHeight > srcHeight || top < 0) {
      throw new Error(
        `frame ${i + 1}: crop ${cropWidth}×${cropHeight} at ${left},${top} ` +
          `falls outside the ${srcWidth}×${srcHeight} source`,
      );
    }

    const buffer = await sharp(raw)
      .extract({ left, top, width: cropWidth, height: cropHeight })
      .resize(OUT_WIDTH, OUT_HEIGHT)
      .webp({ quality: QUALITY })
      .toBuffer();

    const name = `hero-${String(i + 1).padStart(4, "0")}.webp`;
    await writeFile(path.join(OUT_DIR, name), buffer);
    totalBytes += buffer.byteLength;
  }

  const totalMb = totalBytes / 1024 / 1024;
  const avgKb = totalBytes / FRAME_COUNT / 1024;

  console.log(`wrote:  ${FRAME_COUNT} frames → ${path.relative(ROOT, OUT_DIR)}`);
  console.log(`format: ${OUT_WIDTH}×${OUT_HEIGHT} WebP q${QUALITY}`);
  console.log(`avg:    ${avgKb.toFixed(1)} KB / frame`);
  console.log(`total:  ${totalMb.toFixed(2)} MB`);

  // CLAUDE.md § Performance budget caps the sequence at 6 MB.
  if (totalMb > 6) {
    console.warn(`WARNING: over the 6 MB sequence budget by ${(totalMb - 6).toFixed(2)} MB`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
