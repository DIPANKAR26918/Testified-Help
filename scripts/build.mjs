import { access, readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(fileURLToPath(import.meta.url));
const site = join(root, "..", "site");
const supabaseUrl = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";
const siteOriginValue = process.env.SITE_URL ?? process.env.DEPLOY_PRIME_URL ?? process.env.URL ?? "";
const siteOrigin = siteOriginValue.trim().replace(/\/+$/, "");

await access(join(site, "index.html"));

const config = { url: supabaseUrl.trim(), publishableKey: publishableKey.trim() };
await writeFile(
  join(site, "assets", "js", "supabase-config.js"),
  "window.TESTIFIED_SUPABASE_CONFIG = Object.freeze(" + JSON.stringify(config) + ");\n",
  "utf8",
);

const entries = (await readdir(site, { withFileTypes: true }))
  .filter((entry) => entry.isFile() && entry.name.endsWith(".html"))
  .map((entry) => entry.name);

for (const filename of entries) {
  const file = join(site, filename);
  let html = await readFile(file, "utf8");
  const headMatch = html.match(/<head>([\s\S]*?)<\/head>/i);
  if (!headMatch) throw new Error("Missing <head> element in " + filename);

  const title = headMatch[1].match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? "Testified";
  const description = headMatch[1].match(/<meta name="description" content="([^"]*)"/i)?.[1] ?? "Explore Testified diagnostic booking services and support.";
  const canonicalPath = filename === "index.html" ? "/" : filename === "404.html" ? "" : "/" + filename.replace(/\.html$/i, "");
  const canonical = siteOrigin && canonicalPath ? siteOrigin + canonicalPath : "";
  const image = siteOrigin ? siteOrigin + "/og.png" : "/og.png";
  const cleanHead = headMatch[1]
    .replace(/\s*<meta\s+(?:property="og:[^"]*"|name="twitter:[^"]*")[^>]*>\s*/gi, "\n")
    .replace(/\s*<link rel="canonical"[^>]*>\s*/gi, "\n");
  const metadata = [
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Testified">',
    '<meta property="og:title" content="' + title + '">',
    '<meta property="og:description" content="' + description + '">',
    '<meta property="og:image" content="' + image + '">',
    '<meta property="og:image:width" content="1740">',
    '<meta property="og:image:height" content="904">',
    '<meta property="og:image:alt" content="Testified — Easier diagnostic test bookings">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:title" content="' + title + '">',
    '<meta name="twitter:description" content="' + description + '">',
    '<meta name="twitter:image" content="' + image + '">',
    ...(canonical ? ['<link rel="canonical" href="' + canonical + '">', '<meta property="og:url" content="' + canonical + '">'] : []),
  ].join("\n");
  const nextHead = cleanHead + "\n" + metadata + "\n";
  html = html.replace(headMatch[0], "<head>" + nextHead + "</head>");
  await writeFile(file, html, "utf8");
}

if (siteOrigin) {
  const sitemapRoutes = [
    "/", "/about", "/how-it-works", "/booking", "/agents-labs",
    "/help", "/faq", "/privacy", "/terms", "/refunds"
  ];
  const urls = sitemapRoutes.map((route) => "<url><loc>" + siteOrigin + route + "</loc></url>").join("\n");
  await writeFile(
    join(site, "sitemap.xml"),
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + "\n</urlset>\n",
    "utf8",
  );
  await writeFile(join(site, "robots.txt"), "User-agent: *\nAllow: /\nSitemap: " + siteOrigin + "/sitemap.xml\n", "utf8");
} else {
  await writeFile(join(site, "robots.txt"), "User-agent: *\nAllow: /\n", "utf8");
}

if (!config.url || !config.publishableKey) {
  console.warn("Supabase browser authentication is not configured. Public pages will still deploy; set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in Netlify to enable sign-in.");
}
if (!siteOrigin) {
  console.warn("SITE_URL is not set. Netlify's URL will be used automatically in deployed builds; set SITE_URL when a custom production domain is configured.");
}
console.log("Prepared static Testified website. Publish directory: site/");
