import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join, extname } from "node:path";
import test from "node:test";

const root = process.cwd();
const site = join(root, "site");
const htmlPages = ["index.html","about.html","how-it-works.html","booking.html","agents-labs.html","help.html","faq.html","privacy.html","terms.html","refunds.html","sign-in.html","auth-callback.html"];
const readSite = (path) => readFile(join(site, path), "utf8");

async function findFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const paths = [];
  for (const entry of entries) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) paths.push(...await findFiles(fullPath));
    else paths.push(fullPath);
  }
  return paths;
}

test("standalone pages include the official Testified brand", async () => {
  for (const file of htmlPages) {
    const html = await readSite(file);
    assert.match(html, /^<!doctype html>/i, file);
    assert.match(html, /\/brand\/testified-wordmark\.webp/, file);
    assert.match(html, /\/assets\/css\/site\.css/, file);
    assert.match(html, /<title>[^<]+<\/title>/, file);
    assert.doesNotMatch(html, /__next|react\.production|next\/static/i, file);
  }
});

test("legal documents use unnumbered headings and paragraphs only", async () => {
  for (const file of ["privacy.html","terms.html","refunds.html"]) {
    const html = await readSite(file);
    assert.match(html, /<article class="legal-content">/);
    assert.match(html, /<h2>/);
    assert.match(html, /<p>/);
    assert.doesNotMatch(html, /<h2[^>]*>\s*\d+[.)]/);
    assert.doesNotMatch(html, /<ul\b|<ol\b|definition-grid|class="callout|section-number/);
    assert.doesNotMatch(html, /className=|\{\s*["']/);
  }
});

test("clean public routes are mapped to the matching static page", async () => {
  const redirects = await readSite("_redirects");
  for (const route of ["/about","/booking","/agents-labs","/help","/faq","/privacy","/terms","/refunds","/sign-in","/auth/callback"]) {
    assert.ok(redirects.includes(route + " "), "Missing route " + route);
  }
});

test("the site uses immediate rather than smooth scrolling", async () => {
  const css = await readSite("assets/css/site.css");
  assert.doesNotMatch(css, /scroll-behavior\s*:\s*smooth/i);
  assert.match(css, /scroll-behavior\s*:\s*auto/i);
  const js = await readSite("assets/js/site.js");
  assert.doesNotMatch(js, /scrollIntoView\s*\(|scrollTo\s*\(/);
});

test("Help Centre and Supabase account features use browser JavaScript", async () => {
  const search = await readSite("assets/js/help-search.js");
  const auth = await readSite("assets/js/auth.js");
  const signIn = await readSite("sign-in.html");
  const callback = await readSite("auth-callback.html");
  assert.match(search, /addEventListener\("input"/);
  assert.match(auth, /signInWithPassword/);
  assert.match(auth, /auth\.signUp/);
  assert.match(auth, /exchangeCodeForSession/);
  assert.match(signIn, /supabase-config\.js/);
  assert.match(callback, /auth\.js/);
});

test("no TypeScript or TSX source files remain", async () => {
  const files = await findFiles(root);
  assert.deepEqual(files.filter((file) => [".ts",".tsx"].includes(extname(file))), []);
});
