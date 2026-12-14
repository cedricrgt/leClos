import { HtmlBasePlugin, EleventyI18nPlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  // Préfixage automatique des URLs HTML si --pathprefix est utilisé (ex. GitHub Pages /leClos/)
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // Support natif i18n (FR par défaut, extensible EN / DE / ES)
  eleventyConfig.addPlugin(EleventyI18nPlugin, {
    defaultLanguage: "fr",
  });

  // Assets statiques copiés tels quels dans dist/
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/api": "api" });
  eleventyConfig.addPassthroughCopy({ "src/.htaccess.example": ".htaccess.example" });

  // Filtre utilitaire : URL absolue HTTPS
  eleventyConfig.addFilter("absoluteUrl", (path, base = "https://www.leclosdebaronsurodon.com") => {
    if (!path) return base + "/";
    if (/^https?:\/\//i.test(path)) return path;
    const cleanBase = base.replace(/\/+$/, "");
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    return `${cleanBase}${cleanPath}`;
  });

  // Filtre utilitaire : sérialisation JSON sûre dans <script type="application/ld+json">
  eleventyConfig.addFilter("jsonld", (obj) => {
    return JSON.stringify(obj, null, 2).replace(/<\//g, "<\\/");
  });

  // Filtre date ISO (YYYY-MM-DD) pour sitemap & Schema.org
  eleventyConfig.addFilter("isoDate", (dateObj) => {
    const d = dateObj ? new Date(dateObj) : new Date();
    return d.toISOString().slice(0, 10);
  });

  // Retourne toutes les versions linguistiques d'une page via sa translationKey
  eleventyConfig.addFilter("getAlternates", (collectionsAll, translationKey) => {
    if (!translationKey || !Array.isArray(collectionsAll)) return [];
    return collectionsAll
      .filter((item) => item.url && !item.data.eleventyExcludeFromCollections && item.data.translationKey === translationKey)
      .map((item) => ({
        lang: item.data.lang || "fr",
        url: item.url,
      }))
      .sort((a, b) => a.lang.localeCompare(b.lang));
  });

  // Trouve l'URL équivalente dans une langue cible (ou fallback vers l'accueil de cette langue)
  eleventyConfig.addFilter("findAlternateUrl", (collectionsAll, translationKey, targetLang, fallbackUrl = "/") => {
    if (!translationKey || !Array.isArray(collectionsAll)) return fallbackUrl;
    const match = collectionsAll.find(
      (item) =>
        item.url &&
        !item.data.eleventyExcludeFromCollections &&
        item.data.translationKey === translationKey &&
        (item.data.lang || "fr") === targetLang
    );
    return match ? match.url : fallbackUrl;
  });

  return {
    dir: {
      input: "src",
      output: "dist",
      includes: "_includes",
      data: "_data",
    },
    templateFormats: ["njk", "html", "md"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
