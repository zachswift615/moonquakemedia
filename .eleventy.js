const fs = require('fs');
const path = require('path');
const ImageModule = require('@11ty/eleventy-img');
const Image = ImageModule.default || ImageModule;
const generateImageHTML = ImageModule.generateHTML || Image.generateHTML;

module.exports = function(eleventyConfig) {
  // Date filter for year in footer
  eleventyConfig.addFilter("year", () => new Date().getFullYear());

  // Date formatting filters for blog
  eleventyConfig.addFilter("readableDate", (dateObj) => {
    return new Date(dateObj).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  });

  eleventyConfig.addFilter("isoDate", (dateObj) => {
    return new Date(dateObj).toISOString();
  });

  // Reading time filter
  eleventyConfig.addFilter("readingTime", (content) => {
    const text = (content || '').replace(/<[^>]*>/g, '');
    const words = text.split(/\s+/).filter(w => w.length > 0).length;
    const minutes = Math.max(1, Math.round(words / 250));
    return `${minutes} min read`;
  });

  // Excerpt filter - first paragraph of content
  eleventyConfig.addFilter("excerpt", (content) => {
    if (!content) return '';
    const text = content.replace(/<[^>]*>/g, '');
    const firstParagraph = text.split('\n\n')[0];
    return firstParagraph.length > 200 ? firstParagraph.slice(0, 200) + '...' : firstParagraph;
  });

  // Blog collection sorted by date descending
  eleventyConfig.addCollection("blog", function(collectionApi) {
    return collectionApi.getFilteredByGlob("src/blog/*.md").sort((a, b) => {
      return new Date(b.data.date) - new Date(a.data.date);
    });
  });

  // FAQ structured data from a post's own "Frequently asked questions" section: every <h3> under
  // that <h2>, with the text up to the next heading as its answer. Read from the rendered post, so
  // the answer in the markup is the answer on the page and there is no second copy to keep.
  eleventyConfig.addFilter("faqFromHtml", (content) => {
    const html = content || '';
    const start = html.search(/<h2[^>]*>\s*Frequently asked questions\s*<\/h2>/i);
    if (start < 0) return [];
    const rest = html.slice(start).replace(/^<h2[^>]*>.*?<\/h2>/is, '');
    const section = rest.split(/<h2[\s>]/i)[0];
    const strip = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, "'")
      .replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
    return section.split(/<h3[^>]*>/i).slice(1).map((chunk) => {
      const [q, a] = chunk.split(/<\/h3>/i);
      return { q: strip(q), a: strip(a || '') };
    }).filter((x) => x.q && x.a);
  });

  // The same for a hand-written page whose FAQ is a list of <details><summary>: the Substansive page.
  eleventyConfig.addFilter("faqFromDetails", (content) => {
    const strip = (s) => s.replace(/<\/p>\s*<p>/g, ' ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&')
      .replace(/\s+/g, ' ').trim();
    return [...String(content || '').matchAll(/<summary>(.*?)<\/summary>(.*?)<\/details>/gs)]
      .map(([, q, a]) => ({ q: strip(q), a: strip(a) }));
  });

  // Blog posts about Substansive, newest first, for the product page.
  eleventyConfig.addCollection("substansive", (api) => api.getFilteredByGlob("src/blog/*.md")
    .filter((post) => (post.data.tags || []).includes("substansive"))
    .sort((a, b) => new Date(b.data.date) - new Date(a.data.date)));

  // Lucide icon shortcode
  eleventyConfig.addShortcode("icon", function(iconName, className = "") {
    const iconPath = path.join(__dirname, 'node_modules/lucide-static/icons', `${iconName}.svg`);
    try {
      let svg = fs.readFileSync(iconPath, 'utf8');
      // Add classes to the SVG element
      const defaultClasses = "lucide-icon";
      const allClasses = className ? `${defaultClasses} ${className}` : defaultClasses;
      svg = svg.replace('<svg', `<svg class="${allClasses}" aria-hidden="true" focusable="false"`);
      return svg;
    } catch (e) {
      console.warn(`Icon not found: ${iconName}`);
      return `<!-- icon not found: ${iconName} -->`;
    }
  });

  // Responsive screenshots: `{% shot "/assets/loom/shot-eq.png", "alt", "sizes", eager %}` writes a
  // <picture> with AVIF and WebP at several widths, the PNG as the fallback, and the intrinsic
  // width and height so the page does not jump as images arrive. The originals stay where they
  // are and are still served at their old URLs, because og:image and anything already shared
  // points at them. Generated files are cached in .cache/ between builds.
  eleventyConfig.addAsyncShortcode("shot", async function(src, alt, sizes = "(min-width: 1304px) 1240px, calc(100vw - 32px)", eager = false) {
    const metadata = await Image(path.join(__dirname, "src", src), {
      widths: [640, 1024, 1600, 2400],
      formats: ["avif", "webp", "png"],
      outputDir: path.join(__dirname, "_site", "img"),
      urlPath: "/img/",
      cacheOptions: { duration: "30d", directory: ".cache" },
      sharpPngOptions: { compressionLevel: 9 },
      sharpWebpOptions: { quality: 80 },
      sharpAvifOptions: { quality: 55 },
    });
    return generateImageHTML(metadata, {
      alt,
      sizes,
      loading: eager ? "eager" : "lazy",
      decoding: "async",
      ...(eager ? { fetchpriority: "high" } : {}),
      style: "width:100%;height:auto;display:block;",
    });
  });

  // A short silent loop of LOOM's screen: `{% loop "compressor", 1098, 760, "alt" %}` serves
  // assets/loom/loops/loop-<name>.mp4 with loop-<name>.jpg (its first frame) as the poster. The
  // width and height are the clip's own, so the page does not jump. It has no autoplay attribute:
  // the script at the foot of layouts/loom.njk plays a loop while it is on screen and pauses it
  // when it is not, and leaves it on the poster for a reader who asks for reduced motion.
  eleventyConfig.addShortcode("loop", function(name, width, height, alt) {
    const base = `/assets/loom/loops/loop-${name}`;
    return `<video class="loom-loop" muted loop playsinline preload="none" poster="${base}.jpg" width="${width}" height="${height}" role="img" aria-label="${alt.replace(/"/g, "&quot;")}" style="width:100%;height:auto;display:block;"><source src="${base}.mp4" type="video/mp4"></video>`;
  });

  // A captioned screenshot in a blog post: `{% blogshot "/images/blog/<post>/x.png", "alt", "caption" %}`.
  // One-off pictures, not kept in sync with the product the way the web manual's are. LOOM draws at
  // two pixels per point, so each picture is shown no wider than half its pixel width: a cropped
  // control stays at the size it is on screen instead of being blown up to the column. Rendered on
  // one line, because a line break inside an HTML block ends it in Markdown.
  // An optional fourth argument sets the shown width in pixels, for a strip too small to read at
  // half size.
  // Substansive's panel is a rendered photograph, so its pictures are WebP and fall back to JPEG: a
  // PNG fallback of one is several megabytes.
  eleventyConfig.addAsyncShortcode("blogshot", async function(src, alt, caption = "", width = 0) {
    const fallback = src.endsWith(".webp") ? "jpeg" : "png";
    const metadata = await Image(path.join(__dirname, "src", src), {
      widths: [640, 1024, 1600, "auto"],
      formats: ["avif", "webp", fallback],
      outputDir: path.join(__dirname, "_site", "img"),
      urlPath: "/img/",
      cacheOptions: { duration: "30d", directory: ".cache" },
      sharpPngOptions: { compressionLevel: 9 },
      sharpWebpOptions: { quality: 82 },
      sharpAvifOptions: { quality: 58 },
    });
    const natural = metadata[fallback][metadata[fallback].length - 1].width;
    const shown = Math.min(672, width || Math.round(natural / 2));
    const html = generateImageHTML(metadata, {
      alt,
      sizes: `(min-width: 720px) ${shown}px, min(${shown}px, calc(100vw - 48px))`,
      loading: "lazy",
      decoding: "async",
      style: `width:100%;max-width:${shown}px;height:auto;display:block;margin:0 auto;border-radius:4px;border:1px solid #2A2C33;`,
    }).replace(/\n\s*/g, "");
    const cap = caption ? `<figcaption style="text-align:center;">${caption}</figcaption>` : "";
    // A full window shrunk into the column is too small to read, so it opens at full size.
    const body = natural / 2 > 672 ? `<a href="${src}" title="Open at full size">${html}</a>` : html;
    return `<figure style="margin:2em 0;">${body}${cap}</figure>`;
  });

  // An audio example in a blog post: `{% clip "/audio/blog/<post>/x.mp3", "What it plays" %}`. Only its
  // length loads until it is played. The script at the foot of layouts/blog.njk stops one when another starts.
  eleventyConfig.addShortcode("clip", function(src, label) {
    const name = String(label).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    return `<figure class="mq-clip"><figcaption>${name}</figcaption><audio controls preload="metadata" src="${src}" aria-label="${name}"></audio></figure>`;
  });

  // A Listen2 user-guide screenshot: `{% l2shot "reader-iphone" %}`, or several side by side:
  // `{% l2shots "highlight-word", "highlight-line" %}`. The alt text, caption and size live in
  // src/images/guides/listen2/<version>/manifest.json, one place for each image, so the same set
  // can be reused (for example in a bundled EPUB of the guide). Rendered on one line, because a line
  // break inside an HTML block ends it in Markdown. The guide's text never depends on an image.
  const l2Manifests = new Map();
  const l2Image = (id, version) => {
    if (!l2Manifests.has(version)) {
      const file = path.join(__dirname, "src/images/guides/listen2", version, "manifest.json");
      const list = JSON.parse(fs.readFileSync(file, "utf8")).images;
      l2Manifests.set(version, new Map(list.map((e) => [e.id, e])));
    }
    const e = l2Manifests.get(version).get(id);
    if (!e) throw new Error(`l2shot: no image "${id}" in the ${version} manifest`);
    return e;
  };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const l2Img = (e, version) =>
    `<img class="guide-screenshot" src="/images/guides/listen2/${version}/${e.file}" alt="${esc(e.alt)}" width="${e.width}" height="${e.height}" loading="lazy" decoding="async">`;
  const l2Cap = (e) => e.caption ? `<figcaption class="guide-figcaption">${e.caption}</figcaption>` : "";
  eleventyConfig.addShortcode("l2shot", function(id, version = "v2.1.0") {
    const e = l2Image(id, version);
    const kind = e.kind === "wide" ? " guide-figure-wide" : e.kind === "crop" ? " guide-figure-crop" : "";
    return `<figure class="guide-figure${kind}">${l2Img(e, version)}${l2Cap(e)}</figure>`;
  });
  eleventyConfig.addShortcode("l2shots", function(...ids) {
    const version = "v2.1.0";
    const items = ids.map((id) => l2Image(id, version))
      .map((e) => `<figure class="guide-figure-item">${l2Img(e, version)}${l2Cap(e)}</figure>`).join("");
    return `<div class="guide-figure-row">${items}</div>`;
  });

  // Last-modified date for the sitemap: the newest commit touching the page's source or any
  // layout it names. Falls back to the build date (no git, or a shallow CI clone).
  const { execFileSync } = require('child_process');
  const lastmodCache = new Map();
  eleventyConfig.addFilter("gitLastmod", function(inputPath, layout) {
    const files = [inputPath];
    if (layout) files.push(path.join("src/_includes", layout));
    const key = files.join("|");
    if (!lastmodCache.has(key)) {
      let iso = null;
      try {
        iso = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...files],
                           { encoding: "utf8" }).trim() || null;
      } catch (e) { /* not a git checkout */ }
      lastmodCache.set(key, iso ? new Date(iso).toISOString() : new Date().toISOString());
    }
    return lastmodCache.get(key);
  });

  // Keep the synth guide and media byte-for-byte, including its standalone HTML.
  eleventyConfig.addPassthroughCopy({ "src/_includes/substansive-public": "substansive" });

  // Copy static assets
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/audio");
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/robots.txt");
  // IndexNow ownership key (see the IndexNow step in .github/workflows/deploy.yml).
  eleventyConfig.addPassthroughCopy("src/*.txt");
  eleventyConfig.addPassthroughCopy("CNAME");
  eleventyConfig.addPassthroughCopy(".nojekyll");

  // Watch CSS for changes
  eleventyConfig.addWatchTarget("src/css/");

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    templateFormats: ["njk", "md", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
};
