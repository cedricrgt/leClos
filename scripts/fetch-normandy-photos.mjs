import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "src", "assets", "photos", "normandie");
const META_FILE = path.join(ROOT, "src", "_data", "photosMeta.json");
const UA = "LeClosBaronSurOdonSite/1.0 (https://www.leclosdebaronsurodon.com)";

const PHOTOS = [
  {
    slug: "arromanches-mulberry",
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Mulberry_Arromanches_beach.jpg/1280px-Mulberry_Arromanches_beach.jpg",
    credit: "Jebulon (CC0, Wikimedia Commons)",
  },
  {
    slug: "caen-chateau",
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Porte_Saint-Pierre_%282%29_-_Ch%C3%A2teau_de_Caen_2025-03-29.jpg/1280px-Porte_Saint-Pierre_%282%29_-_Ch%C3%A2teau_de_Caen_2025-03-29.jpg",
    credit: "Andy Li (CC0, Wikimedia Commons)",
  },
  {
    slug: "memorial-caen",
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Guided_tour_in_the_Caen_Memorial_museum_2025-03-24.jpg/1280px-Guided_tour_in_the_Caen_Memorial_museum_2025-03-24.jpg",
    credit: "Andy Li (CC0, Wikimedia Commons)",
  },
  {
    slug: "omaha-colleville",
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Cimetiere_americain_Colleville-sur-Mer.jpg/1280px-Cimetiere_americain_Colleville-sur-Mer.jpg",
    credit: "Myrabella (CC BY-SA 3.0, Wikimedia Commons)",
  },
  {
    slug: "pegasus-bridge",
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Benouville-Pegasus-Bridge-ouverture.JPG/1280px-Benouville-Pegasus-Bridge-ouverture.JPG",
    credit: "Rundvald (Domaine public, Wikimedia Commons)",
  },
  {
    slug: "suisse-normande-clecy",
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Clecy_Calvados_01.jpg/1280px-Clecy_Calvados_01.jpg",
    credit: "Calips (CC BY-SA 3.0, Wikimedia Commons)",
  },
  {
    slug: "cabourg-plage",
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Cabourg_%2814%29_Plage_828.jpg/1280px-Cabourg_%2814%29_Plage_828.jpg",
    credit: "GFreihalter (CC BY-SA 4.0, Wikimedia Commons)",
  },
  {
    slug: "harley-road-glide",
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Harley-Davidson_Road_Glide_%28MSP15%29.JPG/1280px-Harley-Davidson_Road_Glide_%28MSP15%29.JPG",
    credit: "Jakub Maciejewski (CC BY-SA 3.0, Wikimedia Commons)",
  },
];

async function run() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const existingMeta = JSON.parse(await fs.readFile(META_FILE, "utf8"));

  for (const item of PHOTOS) {
    const res = await fetch(item.url, { headers: { "User-Agent": UA } });
    if (!res.ok) throw new Error(`HTTP ${res.status} on ${item.slug}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const outPath = path.join(OUT_DIR, `${item.slug}.webp`);

    const info = await sharp(buf)
      .rotate()
      .resize({ width: 1200, height: 900, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(outPath);

    const webPath = `/assets/photos/normandie/${item.slug}.webp`;
    existingMeta[webPath] = { width: info.width, height: info.height, bytes: info.size, credit: item.credit };
    console.log(`Saved ${webPath} (${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB)`);
  }

  await fs.writeFile(META_FILE, JSON.stringify(existingMeta, null, 2) + "\n", "utf8");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
