export default function (eleventyConfig) {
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
