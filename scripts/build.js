const fs = require("node:fs");
const path = require("node:path");

const root = process.cwd();
const output = path.join(root, "dist");
const header = fs.readFileSync(path.join(root, "components/workspace-header.html"), "utf8").trim();
const footer = fs.readFileSync(path.join(root, "components/workspace-footer.html"), "utf8").trim();

// Copy each project entry into dist individually. Copying the project root
// directly into its own child directory causes ERR_FS_CP_EINVAL in Node.js.
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
const excluded = new Set([".git", ".vercel", "node_modules", "dist", "components", "scripts"]);
for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
  if (excluded.has(entry.name)) continue;
  const source = path.join(root, entry.name);
  const destination = path.join(output, entry.name);
  fs.cpSync(source, destination, { recursive: true });
}

const transitionStyle = `<style id="fc-page-transition">
/* Keep the browser canvas on the correct theme while a dedicated page loads. */
html { background: #f0f4f8; transition: background-color 220ms ease, color 220ms ease; }
html.dark-mode { background: #0b1120; color-scheme: dark; }
html:not(.dark-mode) { color-scheme: light; }
html.dark-mode body { background: #0b1120; }
body { transition: background-color 220ms ease, color 220ms ease; }
@media (prefers-reduced-motion: reduce) {
  html, body { transition: none; }
}
</style>`;

const pageTransitionHead = [
  transitionStyle,
  '<script id="fc-theme-early">',
  '(function () {',
  '  try {',
  "    var savedTheme = localStorage.getItem('fc-theme');",
  "    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;",
  "    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) document.documentElement.classList.add('dark-mode');",
  '  } catch (error) {}',
  '})();',
  '</script>'
].join("\n");

function replaceFooterBlock(html, replacement, sourceFile) {
  const start = html.indexOf('<div class="site-footer"');
  if (start < 0) throw new Error(`Footer not found in ${sourceFile}`);
  const tags = /<div\b[^>]*>|<\/div>/gi;
  tags.lastIndex = start;
  let depth = 0;
  let match;
  let end = -1;
  while ((match = tags.exec(html))) {
    if (/^<div\b/i.test(match[0])) depth++;
    else depth--;
    if (depth === 0) { end = tags.lastIndex; break; }
  }
  if (end < 0) throw new Error(`Footer markup is unbalanced in ${sourceFile}`);
  const trailing = html.slice(end);
  const scriptMatch = trailing.match(/^\s*<script>\s*if \(typeof window\.copyFooterShareLink[\s\S]*?<\/script>/);
  if (scriptMatch) end += scriptMatch[0].length;
  return html.slice(0, start) + replacement + html.slice(end);
}


function extractMeta(html, selector) {
  const match = html.match(selector);
  return match ? match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"') : '';
}

function injectPageTransition(html) {
  if (html.includes('id="fc-page-transition"')) {
    return html.replace(/<style\b[^>]*id=["']fc-page-transition["'][^>]*>[\s\S]*?<\/style>/i, transitionStyle);
  }
  const headStart = html.toLowerCase().indexOf("<head");
  if (headStart < 0) throw new Error("Head element not found while injecting page transition");
  const headEnd = html.indexOf(">", headStart);
  if (headEnd < 0) throw new Error("Head opening tag is incomplete");
  return html.slice(0, headEnd + 1) + "\n" + pageTransitionHead + "\n" + html.slice(headEnd + 1);
}

function activateInitialWorkspace(html, expectedId, sourceFile) {
  const match = [...html.matchAll(/<(?:div|section)\b[^>]*>/gi)]
    .find(([tag]) => tag.includes('id="' + expectedId + '"'));
  if (!match) throw new Error("Initial workspace " + expectedId + " not found in " + sourceFile);
  const updated = match[0].replace(/\bclass=(["'])(.*?)\1/i, (whole, quote, classes) => {
    const clean = classes.split(/\s+/).filter(name => name !== "active");
    clean.push("active");
    return "class=" + quote + clean.join(" ") + quote;
  });
  return html.replace(match[0], updated);
}

const expectedWorkspacePages = {
  "booking-sheet.html": "page-booking",
  "fob-costing.html": "page-pricing",
  "help-faq.html": "page-faq",
  "knit-fabric-cost.html": "page-pricing",
  "knit-garments.html": "page-knit",
  "knit-pant.html": "page-knitpant",
  "marker-consumption.html": "page-marker",
  "my-workspace.html": "page-myformulas",
  "pricing-costing.html": "page-pricing",
  "size-ratio.html": "page-sizeratio",
  "trims.html": "page-trims",
  "unit-converter.html": "page-converter",
  "woven-shirt.html": "page-woven",
  "zipper.html": "page-zipper"
};


const expectedPageScripts = {
  "booking-sheet.html": ["booking-sheet.js"],
  "fob-costing.html": ["knit-price.js", "fob.js"],
  "help-faq.html": [],
  "knit-fabric-cost.html": ["knit-price.js", "fob.js"],
  "knit-garments.html": ["knit-garments.js", "fabric-groups.js"],
  "knit-pant.html": ["knit-pant.js", "pant-fabric-groups.js"],
  "marker-consumption.html": ["marker-consumption.js"],
  "my-workspace.html": ["my-formulas.js"],
  "pricing-costing.html": ["knit-price.js", "fob.js"],
  "size-ratio.html": ["size-ratio.js"],
  "trims.html": ["trims.js"],
  "unit-converter.html": ["converter.js"],
  "woven-shirt.html": ["woven-shirt.js"],
  "zipper.html": ["zipper.js"]
};

function validatePageScripts(html, file) {
  const expected = expectedPageScripts[file];
  if (!expected) return;
  const actual = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi)]
    .map((match) => match[1].split("?")[0])
    .filter((src) => src.startsWith("/js/"))
    .map((src) => path.basename(src))
    .filter((name) => !["utils.js", "app-init.js"].includes(name));
  const sortedActual = [...actual].sort();
  const sortedExpected = [...expected].sort();
  if (JSON.stringify(sortedActual) !== JSON.stringify(sortedExpected)) {
    throw new Error(
      `Unexpected calculator scripts in pages/${file}. Expected [${sortedExpected.join(", ")}], found [${sortedActual.join(", ")}]`
    );
  }
  for (const script of expected) {
    if (!fs.existsSync(path.join(root, "js", script))) {
      throw new Error(`Missing calculator script js/${script} required by pages/${file}`);
    }
  }
}

function validateDedicatedPage(html, expectedId, file) {
  const wrappers = [...html.matchAll(/<(?:div|section)\b[^>]*>/gi)]
    .map(match => match[0])
    .filter(tag => /\bclass=["'][^"']*\bpage\b[^"']*["']/i.test(tag))
    .map(tag => (tag.match(/\bid=["']([^"']+)["']/i) || [])[1])
    .filter(Boolean);
  if (wrappers.length !== 1 || wrappers[0] !== expectedId) {
    throw new Error(
      `Expected only ${expectedId} in ${file}; found: ${wrappers.join(", ") || "no page wrapper"}`
    );
  }
}

// Ensure every generated page uses the same versioned site favicon.
// This runs after source HTML is loaded, so calculator and information pages
// cannot accidentally ship with a stale or missing favicon reference.
function ensureSiteFavicon(html) {
  const faviconTag = '<link rel="icon" type="image/svg+xml" sizes="any" href="/image/favicon.svg?v=20261130-site-favicon-v9">';
  html = html.replace(/<link\b(?=[^>]*\brel=["'](?:shortcut )?icon["'])[^>]*>/gi, "");
  const headMatch = html.match(/<head\b[^>]*>/i);
  if (!headMatch) throw new Error("Head opening tag not found while applying the site favicon");
  return html.replace(headMatch[0], headMatch[0] + "\n  " + faviconTag);
}


function ensureStaticWebPageSchema(html, sourceFile) {
  const title = extractMeta(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  const description = extractMeta(html, /<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
  const canonicalMatch = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*\bhref=["']([^"']+)["'][^>]*>/i);
  const canonical = canonicalMatch ? canonicalMatch[1] : "";
  if (!title || !description || !canonical) {
    throw new Error("Missing title, description or canonical URL in " + sourceFile);
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": title,
    "description": description,
    "url": canonical,
    "isPartOf": {
      "@type": "WebSite",
      "name": "Fabric Consumption",
      "url": "https://fabricconsumption.vercel.app/"
    }
  };
  const script = '<script type="application/ld+json" id="fc-static-page-schema">' +
    JSON.stringify(schema) + '</script>';
  const existing = /<script\b(?=[^>]*\bid=["']fc-static-page-schema["'])[^>]*>[\s\S]*?<\/script>/i;
  if (existing.test(html)) return html.replace(existing, script);

  const headClose = html.toLowerCase().indexOf("</head>");
  if (headClose < 0) throw new Error("Head close tag not found in " + sourceFile);
  return html.slice(0, headClose) + script + "\n" + html.slice(headClose);
}

function getMetaContent(html, key, attribute) {
  const tag = [...html.matchAll(/<meta\\b[^>]*>/gi)].map(match => match[0]).find(value => {
    const attr = value.match(new RegExp("\\\\b" + attribute + "=[\\\"\\\x27]([^\\\"\\\x27]+)[\\\"\\\x27]", "i"));
    return attr && attr[1] === key;
  });
  if (!tag) return "";
  const match = tag.match(/\\\\bcontent=[\\\"\\\x27]([^\\\"\\\x27]*)[\\\"\\\x27]/i);
  return match ? match[1].trim() : "";
}

function upsertMeta(html, attribute, key, value) {
  const tags = [...html.matchAll(/<meta\\b[^>]*>/gi)];
  const existing = tags.find(match => {
    const attr = match[0].match(new RegExp("\\\\b" + attribute + "=[\\\"\\\x27]([^\\\"\\\x27]+)[\\\"\\\x27]", "i"));
    return attr && attr[1] === key;
  });
  const safe = String(value).replace(/&/g, "&amp;").replace(/\"/g, "&quot;");
  const replacement = `<meta ${attribute}="${key}" content="${safe}">`;
  return existing ? html.slice(0, existing.index) + replacement + html.slice(existing.index + existing[0].length) : html.replace(/<\\/head>/i, replacement + "\\n</head>");
}

function ensureSocialMetadata(html, sourceFile) {
  const canonical = (html.match(/<link\\b(?=[^>]*\\brel=["\\\x27]canonical["\\\x27])[^>]*\\bhref=["\\\x27]([^"\\\x27]+)["\\\x27]/i) || [])[1] || "";
  const title = getMetaContent(html, "og:title", "property") || (html.match(/<title[^>]*>([\\s\\S]*?)<\\/title>/i) || [])[1] || "";
  const description = getMetaContent(html, "og:description", "property") || getMetaContent(html, "description", "name");
  let image = getMetaContent(html, "og:image", "property");
  if (image.endsWith("/favicon.svg") || !image) image = "https://fabricconsumption.vercel.app/image/social/og-home.jpg";
  if (!canonical || !title.trim() || !description.trim()) throw new Error("Cannot create social metadata without canonical, title and description in " + sourceFile);
  html = upsertMeta(html, "property", "og:url", canonical);
  html = upsertMeta(html, "property", "og:image", image);
  html = upsertMeta(html, "property", "og:image:alt", title.replace(/&amp;/g, "&") + " social preview");
  html = upsertMeta(html, "property", "og:image:type", "image/jpeg");
  html = upsertMeta(html, "name", "twitter:card", "summary_large_image");
  html = upsertMeta(html, "name", "twitter:image", image);
  html = upsertMeta(html, "name", "twitter:title", title);
  html = upsertMeta(html, "name", "twitter:description", description);
  if (getMetaContent(html, "og:url", "property") !== canonical) throw new Error("OG URL does not match canonical in " + sourceFile);
  if (getMetaContent(html, "twitter:image", "name") !== image || getMetaContent(html, "twitter:card", "name") !== "summary_large_image") throw new Error("Twitter preview metadata mismatch in " + sourceFile);
  if (!/^https:\\/\\/fabricconsumption\\.vercel\\.app\\/image\\/social\\/[^?#]+\\.jpg$/i.test(image)) throw new Error("Social image must be an absolute JPG under /image/social/ in " + sourceFile);
  const relative = image.replace("https://fabricconsumption.vercel.app/", "");
  const imagePath = path.join(output, relative);
  if (!fs.existsSync(imagePath)) throw new Error("Social image missing from build output: " + relative + " (" + sourceFile + ")");
  const bytes = fs.readFileSync(imagePath);
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) throw new Error("Social image is not a valid JPEG: " + relative + " (" + sourceFile + ")");
  return html;
}
function validateSeoDocument(html, sourceFile) {
  const head = (html.match(/<head\b[\s\S]*?<\/head>/i) || [""])[0];
  const titleCount = (head.match(/<title\b/gi) || []).length;
  const canonicalCount = (html.match(/<link\b(?=[^>]*\brel=["']canonical["'])/gi) || []).length;
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  const description = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
  const canonical = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*\bhref=["']([^"']+)["'][^>]*>/i);
  if (titleCount !== 1 || canonicalCount !== 1 || h1Count !== 1 || !description || !description[1].trim() || !canonical) {
    throw new Error("SEO HTML validation failed in " + sourceFile +
      " (title=" + titleCount + ", description=" + Boolean(description) +
      ", canonical=" + canonicalCount + ", h1=" + h1Count + ")");
  }
  if (!canonical[1].startsWith("https://")) {
    throw new Error("Canonical URL must be absolute HTTPS in " + sourceFile);
  }
  if (canonical[1].includes("/Marker-Consumption")) {
    throw new Error("Legacy uppercase marker canonical found in " + sourceFile);
  }

  const jsonLd = [...html.matchAll(/<script\b(?=[^>]*\btype=["']application\/ld\+json["'])[^>]*>([\s\S]*?)<\/script>/gi)];
  for (const match of jsonLd) {
    try { JSON.parse(match[1]); }
    catch (error) { throw new Error("Invalid JSON-LD in " + sourceFile + ": " + error.message); }
  }
  if (!jsonLd.length) throw new Error("Missing structured data in " + sourceFile);
}

function validateSitemapAgainstCanonicalPages() {
  const sitemapPath = path.join(output, "sitemap.xml");
  const sitemap = fs.readFileSync(sitemapPath, "utf8");
  const sitemapUrls = [...sitemap.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)]
    .map(match => match[1].trim()).sort();
  const documents = [path.join(output, "home.html")];
  for (const folder of ["pages", "information"]) {
    const directory = path.join(output, folder);
    for (const name of fs.readdirSync(directory)) {
      if (name.endsWith(".html")) documents.push(path.join(directory, name));
    }
  }

  const canonicalUrls = [];
  for (const file of documents) {
    const html = fs.readFileSync(file, "utf8");
    const robots = (html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i) || [])[1] || "";
    if (/noindex/i.test(robots)) continue;
    const canonical = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*\bhref=["']([^"']+)["'][^>]*>/i);
    if (!canonical) throw new Error("Canonical missing while validating sitemap: " + file);
    canonicalUrls.push(canonical[1]);
  }

  const expected = [...new Set(canonicalUrls)].sort();
  if (JSON.stringify(sitemapUrls) !== JSON.stringify(expected)) {
    throw new Error("Sitemap and indexable canonical URLs are out of sync. Sitemap=" +
      sitemapUrls.length + ", canonical pages=" + expected.length);
  }
  const robotsTxt = fs.readFileSync(path.join(output, "robots.txt"), "utf8");
  if (!robotsTxt.includes("https://fabricconsumption.vercel.app/sitemap.xml")) {
    throw new Error("robots.txt does not reference the canonical sitemap URL");
  }
}

const folders = ["pages", "information"];
let processed = 0;
for (const folder of folders) {
  const sourceDir = path.join(root, folder);
  const outputDir = path.join(output, folder);
  if (!fs.existsSync(sourceDir)) continue;
  for (const name of fs.readdirSync(sourceDir)) {
    if (!name.endsWith(".html")) continue;
    const sourceFile = path.join(sourceDir, name);
    const outputFile = path.join(outputDir, name);
    let html = fs.readFileSync(sourceFile, "utf8");
    if (folder === "pages" && expectedWorkspacePages[name]) {
      validateDedicatedPage(html, expectedWorkspacePages[name], `${folder}/${name}`);
      validatePageScripts(html, name);
      html = activateInitialWorkspace(html, expectedWorkspacePages[name], `${folder}/${name}`);
    }
    // Help & FAQ is an information page, not a calculator workspace: keep its
    // single branded header but hide the calculator navigation bar.
    if (folder === "pages" && name === "help-faq.html") {
      const headEnd = html.toLowerCase().indexOf("</head>");
      if (headEnd < 0) throw new Error("Head close tag not found in pages/help-faq.html");
      html = html.slice(0, headEnd) +
        '<style id="fc-information-page-layout">body > .tab-bar { display:none !important; }</style>\n' +
        html.slice(headEnd);
    }
    if (!/<header\b[\s\S]*?<\/header>/i.test(html)) {
      throw new Error(`Header not found in ${folder}/${name}`);
    }
    html = html.replace(/<header\b[\s\S]*?<\/header>/i, header);
    html = replaceFooterBlock(html, footer, sourceFile);

    // Set the correct navigation tab in the generated HTML before first paint.
    // Source page templates historically mark Knit Garments active on every page,
    // which causes a visible flash before app-init.js applies URL routing.
    if (folder === "pages" && expectedWorkspacePages[name]) {
      const initialPageId = expectedWorkspacePages[name].replace(/^page-/, "");
      html = html.replace(/class="tab-btn active"(?=[^>]*data-page="knit")/, 'class="tab-btn"');
      const activeTabPattern = new RegExp('class="tab-btn"(?=[^>]*data-page="' + initialPageId + '")');
      if (activeTabPattern.test(html)) {
        html = html.replace(activeTabPattern, 'class="tab-btn active"');
      }
    }

    html = html.replace(/\/css\/style\.css\?v=[^"' ]+/g, "/css/style.css?v=20261130-booking-svg-visible-v8");
    html = ensureSiteFavicon(html);
    html = ensureStaticWebPageSchema(html, `${folder}/${name}`);
    validateSeoDocument(html, `${folder}/${name}`);
    html = ensureSocialMetadata(html, `${folder}/${name}`);
    html = injectPageTransition(html);
    fs.writeFileSync(outputFile, html, "utf8");
    processed++;
  }
}
const homeFile = path.join(output, "home.html");
if (fs.existsSync(homeFile)) {
  let homeHtml = ensureSiteFavicon(fs.readFileSync(homeFile, "utf8"));
  homeHtml = ensureStaticWebPageSchema(homeHtml, "home.html");
  homeHtml = homeHtml.replace(/<title>design<\\/title>/gi, "");
  validateSeoDocument(homeHtml, "home.html");
  homeHtml = ensureSocialMetadata(homeHtml, "home.html");
  homeHtml = injectPageTransition(homeHtml);
  fs.writeFileSync(homeFile, homeHtml, "utf8");
}

// Public calculator routes now rewrite directly to these complete HTML documents.
// This keeps page content, headings, metadata and structured data in the initial response.
if (processed !== 19) {
  throw new Error(`Expected 19 workspace/information pages; built ${processed}`);
}
validateSitemapAgainstCanonicalPages();
console.log(`Built ${processed} workspace/information pages with SEO HTML validation.`);
