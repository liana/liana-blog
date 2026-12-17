const { DateTime } = require("luxon");
const markdownIt = require("markdown-it");
const markdownItAnchor = require("markdown-it-anchor");
const pluginRss = require("@11ty/eleventy-plugin-rss");
const syntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight");
const { eleventyImageTransformPlugin } = require("@11ty/eleventy-img");

module.exports = function(eleventyConfig) {
  // Plugins
  eleventyConfig.addPlugin(pluginRss);
  eleventyConfig.addPlugin(syntaxHighlight);

  // Images: every <img> in the built pages is resized to a few widths and served as WebP, with
  // the original format as a fallback, so phones download a small copy. Images load when they
  // scroll into view unless the template marks them loading="eager" (above-the-fold images,
  // which then need a sizes attribute). The post header image also gets a 1200px copy for its zoom view. Originals in src/assets/images stay untouched.
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp", "auto"],
    widths: [400, 800], // cards top out near 360px on phones; 800 stays sharp on high-density screens
    urlPath: "/img/",
    outputDir: "_site/img/",
    defaultAttributes: { loading: "lazy", decoding: "async" },
  });

  // Copy assets to output
  eleventyConfig.addPassthroughCopy("src/assets/images");
  eleventyConfig.addPassthroughCopy("src/assets/js");
  eleventyConfig.addPassthroughCopy("src/robots.txt");

  // Cache-busting for images: the host caches them for 30 days, so every image link in the
  // built pages carries the same ?v=<build time> stamp as the CSS and JS (src/_data/build.js).
  const { version } = require("./src/_data/build.js");
  eleventyConfig.addTransform("bust-image-cache", function(content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    return content.replace(/(["'(])(\/assets\/images\/[^"'?)\s]+)(?=["')\s])/g, `$1$2?v=${version}`);
  });

  // Set passthrough copy to preserve directory structure
  eleventyConfig.setServerPassthroughCopyBehavior("passthrough");

  // Collections
  eleventyConfig.addCollection("posts", function(collectionApi) {
    return collectionApi.getFilteredByGlob("src/posts/*.md")
      .sort((a, b) => b.date - a.date);
  });

  eleventyConfig.addCollection("postsByCategory", function(collectionApi) {
    let categoriesMap = new Map();
    collectionApi.getFilteredByGlob("src/posts/*.md").forEach(post => {
      const categories = post.data.categories || [];
      categories.forEach(category => {
        if (!categoriesMap.has(category)) {
          categoriesMap.set(category, []);
        }
        categoriesMap.get(category).push(post);
      });
    });
    return categoriesMap;
  });

  // Filters
  eleventyConfig.addFilter("readableDate", (dateObj) => {
    return DateTime.fromJSDate(dateObj, { zone: 'utc' }).toFormat("dd LLL yyyy");
  });

  eleventyConfig.addFilter("htmlDateString", (dateObj) => {
    return DateTime.fromJSDate(dateObj, { zone: 'utc' }).toFormat('yyyy-LL-dd');
  });

  eleventyConfig.addFilter("excerpt", (post) => {
    if (post.data.excerpt) {
      return post.data.excerpt;
    }
    const content = post.templateContent || '';
    return content.substring(0, 200) + '...';
  });

  eleventyConfig.addFilter("readingTime", (text) => {
    const wordsPerMinute = 200;
    const numberOfWords = text.split(/\s/g).length;
    return Math.ceil(numberOfWords / wordsPerMinute);
  });

  eleventyConfig.addFilter("currentYear", () => {
    return new Date().getFullYear();
  });

  // Markdown
  let markdownLibrary = markdownIt({
    html: true,
    breaks: true,
    linkify: true
  }).use(markdownItAnchor, {
    permalink: false,
    level: [1, 2, 3, 4],
  });
  eleventyConfig.setLibrary("md", markdownLibrary);

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    templateFormats: ["md", "njk", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dataTemplateEngine: "njk"
  };
};
