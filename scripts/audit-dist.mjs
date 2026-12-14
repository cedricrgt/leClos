import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const htmlFiles = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".html")) htmlFiles.push(full);
  }
}

walk(dist);

const titles = new Set();
const descs = new Set();
const errors = [];
const warnings = [];
const forbidden = [
  "Maquette Visuelle",
  "Prototype visuel",
  "Description provisoire",
  "02 31 ••",
  "fonts.googleapis.com",
];

for (const file of htmlFiles) {
  const rel = path.relative(dist, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");

  const title = (html.match(/<title>(.*?)<\/title>/i) || [])[1] || "";
  const desc = (html.match(/<meta name="description" content="(.*?)"/i) || [])[1] || "";
  const canon = (html.match(/<link rel="canonical" href="(.*?)"/i) || [])[1] || "";
  const ogImg = (html.match(/<meta property="og:image" content="(.*?)"/i) || [])[1] || "";
  const h1s = html.match(/<h1\b/gi) || [];

  if (!title) errors.push(`${rel}: missing <title>`);
  if (titles.has(title)) errors.push(`${rel}: duplicate <title> "${title}"`);
  titles.add(title);
  if (title.length > 65) warnings.push(`${rel}: <title> length ${title.length} > 65 ("${title}")`);

  if (!desc) errors.push(`${rel}: missing meta description`);
  if (descs.has(desc)) errors.push(`${rel}: duplicate meta description`);
  descs.add(desc);

  if (h1s.length !== 1) errors.push(`${rel}: expected 1 <h1>, found ${h1s.length}`);
  if (!canon.startsWith("https://www.leclosdebaronsurodon.com/")) {
    errors.push(`${rel}: invalid canonical "${canon}"`);
  }
  if (!ogImg.startsWith("https://www.leclosdebaronsurodon.com/")) {
    errors.push(`${rel}: non-absolute og:image "${ogImg}"`);
  }

  for (const term of forbidden) {
    if (html.includes(term)) errors.push(`${rel}: contains forbidden string "${term}"`);
  }

  // Validate all JSON-LD and application/json blocks
  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const m of ldMatches) {
    try {
      const parsed = JSON.parse(m[1]);
      const serialized = JSON.stringify(parsed);
      if (serialized.includes('"photos/') || serialized.includes('"/assets/')) {
        errors.push(`${rel}: relative image URL found in JSON-LD`);
      }
    } catch (e) {
      errors.push(`${rel}: invalid JSON-LD (${e.message})`);
    }
  }

  const jsonMatches = [...html.matchAll(/<script type="application\/json"[^>]*>([\s\S]*?)<\/script>/gi)];
  for (const m of jsonMatches) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      errors.push(`${rel}: invalid application/json block (${e.message})`);
    }
  }

  // Check language & og:locale consistency
  const htmlLang = (html.match(/<html\s+lang="([^"]+)"/i) || [])[1] || "";
  const ogLocale = (html.match(/<meta property="og:locale" content="([^"]+)"/i) || [])[1] || "";
  if (!htmlLang) errors.push(`${rel}: missing <html lang>`);
  if (htmlLang === "fr" && ogLocale !== "fr_FR") errors.push(`${rel}: og:locale "${ogLocale}" mismatch for lang="fr"`);
  if (htmlLang === "en" && ogLocale !== "en_GB") errors.push(`${rel}: og:locale "${ogLocale}" mismatch for lang="en"`);

  // Check hreflang alternate links resolve to real built pages
  const hreflangs = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="https:\/\/www\.leclosdebaronsurodon\.com(\/[^"]*)"/gi)];
  if (hreflangs.length === 0) {
    errors.push(`${rel}: missing hreflang alternate links`);
  }
  for (const hm of hreflangs) {
    const targetPath = hm[2] === "/" ? "index.html" : path.join(hm[2].replace(/^\//, ""), "index.html");
    if (!fs.existsSync(path.join(dist, targetPath))) {
      errors.push(`${rel}: broken hreflang="${hm[1]}" target "${hm[2]}"`);
    }
  }

  // Check internal links & local assets
  const urls = [...html.matchAll(/(?:href|src)="(\/[^"#?]*)"/g)].map((m) => m[1]);
  for (const u of urls) {
    if (u.startsWith("/api/")) continue;
    let target = path.join(dist, u);
    if (u.endsWith("/")) target = path.join(target, "index.html");
    if (!fs.existsSync(target)) {
      errors.push(`${rel}: broken local path "${u}"`);
    }
  }
}

// Check root SEO files
for (const rootFile of ["robots.txt", "sitemap.xml", "llms.txt"]) {
  if (!fs.existsSync(path.join(dist, rootFile))) {
    errors.push(`Missing root file: ${rootFile}`);
  }
}
const sitemapXml = fs.readFileSync(path.join(dist, "sitemap.xml"), "utf8");
if (!sitemapXml.includes('xhtml:link rel="alternate"')) {
  errors.push("sitemap.xml: missing xhtml:link hreflang alternates");
}

console.log(`Audited ${htmlFiles.length} HTML pages + robots.txt, sitemap.xml, llms.txt.`);
if (warnings.length) {
  console.log("WARNINGS:\n" + warnings.join("\n"));
}
if (errors.length) {
  console.error("ERRORS:\n" + errors.join("\n"));
  process.exit(1);
}
console.log("ALL CHECKS PASSED: 0 errors.");
