import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC_PHOTOS = path.join(ROOT, "photos");
const OUT_PHOTOS = path.join(ROOT, "src", "assets", "photos");
const OUT_IMG = path.join(ROOT, "src", "assets", "img");
const META_FILE = path.join(ROOT, "src", "_data", "photosMeta.json");

const MAPPINGS = [
  { from: "le cottage", to: "le-cottage" },
  { from: "le ranch", to: "le-ranch" },
  { from: "logement-3", to: "l-ecrin" },
];

function slugifyFilename(name) {
  return name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function run() {
  await fs.mkdir(OUT_PHOTOS, { recursive: true });
  await fs.mkdir(OUT_IMG, { recursive: true });
  await fs.mkdir(path.dirname(META_FILE), { recursive: true });

  const meta = {};
  let count = 0;
  let totalBefore = 0;
  let totalAfter = 0;

  for (const { from, to } of MAPPINGS) {
    const srcDir = path.join(SRC_PHOTOS, from);
    const destDir = path.join(OUT_PHOTOS, to);
    await fs.mkdir(destDir, { recursive: true });

    const files = (await fs.readdir(srcDir))
      .filter((f) => /\.(jpe?g|png)$/i.test(f))
      .sort();

    for (const file of files) {
      const inPath = path.join(srcDir, file);
      const outBase = `${slugifyFilename(file)}.webp`;
      const outPath = path.join(destDir, outBase);
      const statIn = await fs.stat(inPath);
      totalBefore += statIn.size;

      const info = await sharp(inPath)
        .rotate()
        .resize({ width: 1400, height: 1400, fit: "inside", withoutEnlargement: true })
        .webp({ quality: 82, effort: 5 })
        .toFile(outPath);

      totalAfter += info.size;
      const webPath = `/assets/photos/${to}/${outBase}`;
      meta[webPath] = { width: info.width, height: info.height, bytes: info.size };
      count++;
    }
  }

  // Copie du logo-chouette.webp existant
  const logoSrc = path.join(ROOT, "logo-chouette.webp");
  try {
    await fs.copyFile(logoSrc, path.join(OUT_IMG, "logo-chouette.webp"));
  } catch {
    // ignore si absent
  }

  await fs.writeFile(META_FILE, JSON.stringify(meta, null, 2) + "\n", "utf8");

  const mbBefore = (totalBefore / 1024 / 1024).toFixed(2);
  const mbAfter = (totalAfter / 1024 / 1024).toFixed(2);
  const savedPct = Math.round((1 - totalAfter / totalBefore) * 100);
  console.log(`Converted ${count} images to WebP: ${mbBefore} MB -> ${mbAfter} MB (-${savedPct}%)`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
