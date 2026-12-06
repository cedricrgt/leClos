import fs from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const OUT_FONTS = path.join(ROOT, "src", "assets", "fonts");

const FONT_FILES = [
  // Cormorant Garamond (600, 700 normal + 600 italic, latin + latin-ext)
  "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2",
  "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-ext-600-normal.woff2",
  "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-700-normal.woff2",
  "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-ext-700-normal.woff2",
  "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-italic.woff2",
  "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-ext-600-italic.woff2",
  // Plus Jakarta Sans (400, 500, 600, 700 normal, latin + latin-ext)
  "@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-400-normal.woff2",
  "@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-ext-400-normal.woff2",
  "@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-500-normal.woff2",
  "@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-ext-500-normal.woff2",
  "@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-600-normal.woff2",
  "@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-ext-600-normal.woff2",
  "@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff2",
  "@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-ext-700-normal.woff2",
];

async function run() {
  await fs.mkdir(OUT_FONTS, { recursive: true });
  let copied = 0;
  for (const rel of FONT_FILES) {
    const src = path.join(ROOT, "node_modules", rel);
    const dest = path.join(OUT_FONTS, path.basename(rel));
    await fs.copyFile(src, dest);
    copied++;
  }
  console.log(`Copied ${copied} self-hosted .woff2 font files to src/assets/fonts/`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
