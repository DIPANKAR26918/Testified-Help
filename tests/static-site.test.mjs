import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join, extname } from "node:path";
import test from "node:test";

const root = process.cwd();
const site = join(root, "site");
const htmlPages = [
  "index.html", "about.html", "how-it-works.html", "booking.html",
  "agents-labs.html", "help.html", "faq.html", "privacy.html",
  "terms.html", "refunds.html", "sign-in.html", "auth-callback.html", "agent-email-verify.html"
];
const routeFiles = {
  "/": "index.html", "/about": "about.html", "/how-it-works": "how-it-works.html",
  "/booking": "booking.html", "/agents-labs": "agents-labs.html", "/help": "help.html",
  "/faq": "faq.html", "/privacy": "privacy.html", "/terms": "terms.html",
  "/refunds": "refunds.html", "/sign-in": "sign-in.html", "/auth/callback": "auth-callback.html", "/agent-email-verify": "agent-email-verify.html"
};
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

test("all previous public pages exist as standalone HTML with official branding", async () => {
  for (const file of [...htmlPages, "404.html"]) {
    const html = await readSite(file);
    assert.match(html, /^<!doctype html>/i, file);
    assert.match(html, /\/brand\/testified-wordmark\.webp/, file);
    assert.match(html, /\/assets\/css\/site\.css/, file);
    assert.match(html, /<title>[^<]+<\/title>/, file);
    assert.doesNotMatch(html, /__next|react\.production|next\/static/i, file);
  }
});

test("important page sections and original Help Centre content are retained", async () => {
  const expected = {
    "index.html": ["Healthcare testing, with a simpler journey.", "Start with what you have.", "Home sample collection", "Partner lab visit", "Know what stage your booking has reached."],
    "about.html": ["Our purpose", "One place to arrange and follow a diagnostic booking.", "Clarity", "Control", "Visibility"],
    "how-it-works.html": ["Four clear stages.", "Choose tests yourself", "Upload a prescription", "Home collection or partner lab visit."],
    "booking.html": ["Choose tests directly", "Upload a prescription", "Home collection", "Lab-visit tests", "Payment and confirmation", "Track a booking"],
    "agents-labs.html": ["Can I choose my agent?", "How is a partner lab chosen?", "Home collection vs lab visit", "Safety and privacy controls", "If an agent or lab changes"],
    "help.html": ["How can we help?", "Booking a test", "Prescription booking", "Collection and lab visits", "Payments and refunds"],
    "faq.html": ["Do I need a prescription to book?", "What happens after upload?", "How will I know an agent is assigned?", "How do refunds work?", "How will I know the report is ready?"],
    "privacy.html": ["Information We Collect", "Medical and Prescription Information", "Consent, Data Protection and Applicable Legal Framework", "Data Retention and Deletion", "Children's Privacy", "Privacy Complaints and Grievance Contact"],
    "terms.html": ["Applicable Laws and Regulatory Framework", "Eligibility and User Requirements", "Prescription-Based Bookings", "Home Sample Collection", "Cancellation and Refunds", "Complaints and Grievance Redressal"],
    "refunds.html": ["Cancellation Before Collection Agent Assignment", "automatically initiates a full refund", "Cancellation After Collection Agent Assignment", "Statutory Consumer Protection and Applicable Laws"]
  };
  for (const [file, phrases] of Object.entries(expected)) {
    const html = await readSite(file);
    const searchable = html.replace(/&amp;/g, "&");
    for (const phrase of phrases) {
      assert.ok(searchable.toLowerCase().includes(phrase.toLowerCase()), file + " is missing: " + phrase);
    }
  }
});

test("legal documents retain paragraph-only presentation and live section navigation", async () => {
  const js = await readSite("assets/js/site.js");
  assert.match(js, /IntersectionObserver/);
  assert.match(js, /legal-toc__current/);
  for (const file of ["privacy.html", "terms.html", "refunds.html"]) {
    const html = await readSite(file);
    assert.match(html, /<article class="legal-content">/);
    assert.match(html, /<h2>/);
    assert.match(html, /<p>/);
    assert.match(html, /class="legal-toc__current"/);
    assert.match(html, /Questions about this policy\?/);
    assert.match(html, /Visit Help &amp; Support/);
    assert.doesNotMatch(html, /<h2[^>]*>\s*\d+[.)]/);
    assert.doesNotMatch(html, /<ul\b|<ol\b|definition-grid|class="callout|section-number/);
    assert.doesNotMatch(html, /className=|\{\s*["']/);
  }
});

test("every Help Centre article retains its shared search feature", async () => {
  for (const file of ["booking.html", "agents-labs.html", "faq.html"]) {
    const html = await readSite(file);
    assert.match(html, /id="help-search-input"/, file);
    assert.match(html, /\/assets\/js\/help-search\.js/, file);
    assert.match(html, /id="help-search-results"/, file);
  }
  const search = await readSite("assets/js/help-search.js");
  assert.match(search, /addEventListener\("input"/);
  assert.match(search, /\/agents-labs#agents/);
});

test("clean public routes all map to a real static document", async () => {
  const redirects = await readSite("_redirects");
  for (const [route, file] of Object.entries(routeFiles)) {
    if (route === "/") continue;
    assert.ok(redirects.includes(route + " /" + file), "Missing route mapping " + route);
    await readSite(file);
  }
});

test("internal links point to real pages and existing fragment targets", async () => {
  for (const file of htmlPages) {
    const html = await readSite(file);
    const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
    for (const match of html.matchAll(/\bhref="(\/[^"]*)"/g)) {
      const target = new URL(match[1], "https://testified.invalid");
      const pathname = target.pathname === "/" ? "/" : target.pathname.replace(/\/$/, "");
      const mapped = routeFiles[pathname];
      if (!mapped) continue; // Asset paths and external app deep-links are not page routes.
      const targetHtml = await readSite(mapped);
      if (target.hash) {
        const targetId = decodeURIComponent(target.hash.slice(1));
        const targetIds = new Set([...targetHtml.matchAll(/\bid="([^"]+)"/g)].map((entry) => entry[1]));
        assert.ok(targetIds.has(targetId), file + " links to missing target " + match[1]);
      }
    }
  }
});

test("static pages retain analytics, social metadata, and page SEO", async () => {
  const siteJs = await readSite("assets/js/site.js");
  assert.match(siteJs, /clarity\.ms\/tag/);
  assert.match(siteJs, /zqfh30kh2q/);
  const build = await readFile(join(root, "scripts", "build.mjs"), "utf8");
  assert.match(build, /og:image/);
  assert.match(build, /twitter:card/);
  assert.match(build, /canonical/);
  const index = await readSite("index.html");
  assert.match(index, /<title>Testified \| Easier diagnostic test bookings<\/title>/);
  assert.match(index, /property="og:image"/);
  assert.match(index, /name="twitter:card"/);
  assert.match(index, /rel="canonical"/);
  const sitemap = await readSite("sitemap.xml");
  assert.match(sitemap, /https:\/\/testified\.example\/privacy/);
  const robots = await readSite("robots.txt");
  assert.match(robots, /Sitemap: https:\/\/testified\.example\/sitemap\.xml/);
});

test("agent email verification page confirms links through the publishable-key endpoint", async () => {
  const html = await readSite("agent-email-verify.html");
  assert.match(html, /name="robots" content="noindex,nofollow"/);
  assert.match(html, /Confirm email address/);
  assert.match(html, /agent-email-verify/);
  assert.match(html, /TESTIFIED_SUPABASE_CONFIG/);
  assert.match(html, /verify_email_link/);
  assert.match(html, /apikey: config\\.publishableKey/);
  assert.match(html, /history\.replaceState/);
  assert.match(html, /does not approve your professional profile/);
});

test("Supabase account features still use browser JavaScript", async () => {
  const auth = await readSite("assets/js/auth.js");
  const signIn = await readSite("sign-in.html");
  const callback = await readSite("auth-callback.html");
  assert.match(auth, /signInWithPassword/);
  assert.match(auth, /auth\.signUp/);
  assert.match(auth, /exchangeCodeForSession/);
  assert.ok(signIn.indexOf("supabase-config.js") < signIn.indexOf("auth.js"));
  assert.ok(callback.indexOf("supabase-config.js") < callback.indexOf("auth.js"));
});

test("no TypeScript or TSX source files remain", async () => {
  const files = await findFiles(root);
  assert.deepEqual(files.filter((file) => [".ts", ".tsx"].includes(extname(file))), []);
});
