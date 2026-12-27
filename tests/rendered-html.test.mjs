import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { createServer } from "node:http";
import next from "next";

const app = next({ dev: false, dir: process.cwd() });
await app.prepare();

const handler = app.getRequestHandler();
const server = createServer((request, response) => {
  void handler(request, response);
});

await new Promise((resolve, reject) => {
  server.once("error", reject);
  server.listen(0, "127.0.0.1", resolve);
});

const address = server.address();
if (!address || typeof address === "string") {
  throw new Error("Could not start the rendered-page test server.");
}
const baseUrl = `http://127.0.0.1:${address.port}`;

test.after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
  await app.close();
});

async function render(path = "/") {
  const response = await fetch(new URL(path, baseUrl), {
    headers: {
      "x-forwarded-host": "testified.example",
      "x-forwarded-proto": "https",
    },
  });

  return {
    html: await response.text(),
    response: {
      statusCode: response.status,
      getHeader: (name) => response.headers.get(name),
    },
  };
}

test("the root route presents Testified as the official product website", async () => {
  const response = await render();
  assert.equal(response.response.statusCode, 200);
  assert.match(
    response.response.getHeader("content-type")?.toString() ?? "text/html",
    /^text\/html\b/i,
  );

  const { html } = response;
  assert.match(html, /<title>Testified \| Easier diagnostic test bookings<\/title>/i);
  assert.match(html, /Healthcare testing, with a simpler journey/);
  assert.match(html, /THE TESTIFIED APP/);
  assert.match(html, /Start with what you have/);
  assert.match(html, /Home sample collection/);
  assert.match(html, /Partner lab visit/);
  assert.match(html, /href="\/privacy"/);
  assert.match(html, /href="\/terms"/);
  assert.match(html, /href="\/refunds"/);
  assert.match(html, /\/brand\/testified-wordmark\.webp/);
  assert.doesNotMatch(html, /The Testified guide|Browse by need|Popular guidance/);
  assert.match(html, /https:\/\/testified\.example\/og\.png/);
  assert.doesNotMatch(html, /react-loading-skeleton/i);
});

test("the Help Centre remains available on its own route", async () => {
  const response = await render("/help");
  assert.equal(response.response.statusCode, 200);
  assert.match(response.html, /How can we help/);
  assert.match(response.html, /TESTIFIED SUPPORT/);
  assert.match(response.html, /Search booking, prescriptions, payments, reports/);
});

test("product information, help articles and policy pages render", async () => {
  const routes = [
    ["/how-it-works", /A guided journey, from test request to report update/],
    ["/booking", /Book the right way for you/],
    ["/agents-labs", /How agents and partner labs are chosen/],
    ["/faq", /A quick answer is probably here/],
    ["/about", /Making diagnostic bookings easier to understand/],
    ["/terms", /Terms of Service/],
    ["/privacy", /Privacy Policy/],
    ["/refunds", /Refund &amp; Cancellation Policy/],
    ["/sign-in", /Sign in to Testified/],
  ];

  for (const [path, expected] of routes) {
    const response = await render(path);
    assert.equal(response.response.statusCode, 200, path + " should render");
    const { html } = response;
    assert.match(html, expected);
    assert.match(html, /Privacy policy/);
    assert.match(html, /About Testified|About us/);
  }
});

test("legal pages use a plain heading-and-paragraph document layout", async () => {
  for (const path of ["/privacy", "/terms", "/refunds"]) {
    const response = await render(path);
    assert.equal(response.response.statusCode, 200, path + " should render");
    assert.match(response.html, /LEGAL INFORMATION/);
    assert.match(response.html, /DOCUMENT CONTENTS/);
    assert.match(response.html, /legal-toc__desktop/);
    assert.match(response.html, /Effective date: 27 December 2026/);
    assert.doesNotMatch(response.html, /definition-grid|class="callout/);
    assert.doesNotMatch(response.html, /legal-content__intro|legal-meta/);
  }
});

test("privacy policy explains medical data, service providers, rights and support", async () => {
  const { html } = await render("/privacy");
  assert.match(html, /Prescription images, selected tests, patient details/);
  assert.match(html, /assigned collection agent/);
  assert.match(html, /Razorpay/);
  assert.match(html, /Supabase/);
  assert.match(html, /Microsoft Clarity/);
  assert.match(html, /Profile → Help &amp; Support/);
});

test("terms describe the actual booking and cancellation stages", async () => {
  const { html } = await render("/terms");
  assert.match(html, /only before a collection agent has been assigned/);
  assert.match(html, /automatically initiates a full refund/);
  assert.match(html, /send an email to the support address/);
  assert.match(html, /Refund &amp; Cancellation Policy/);
  assert.match(html, /Nothing in these Terms excludes/);
});

test("refund policy matches the in-app pre-assignment cancellation flow", async () => {
  const { html } = await render("/refunds");
  assert.match(html, /only while no collection agent has been assigned/);
  assert.match(html, /automatically initiates a full refund/);
  assert.match(html, /You do not need to send a separate email/);
  assert.match(html, /Profile → Help &amp; Support/);
  assert.match(html, /Refund requests for other reasons/);
  assert.match(html, /does not take away any right or remedy/);
});

test("the Testified sign-in page accepts email and password credentials", async () => {
  const response = await render("/sign-in?return_to=%2Fbooking");
  assert.equal(response.response.statusCode, 200);

  const { html } = response;
  assert.match(html, /action=.*\/sign-in/i);
  assert.match(html, /name="email"/i);
  assert.match(html, /name="password"/i);
  assert.match(html, /name="return_to"[^>]*value="\/booking"/i);
});

test("the actual Testified app logo is used across the site", async () => {
  const { html } = await render("/");
  assert.match(html, /\/brand\/testified-wordmark\.webp/);
  assert.doesNotMatch(html, /brand__wordmark/);

  const legal = await render("/privacy");
  assert.match(legal.html, /\/brand\/testified-wordmark\.webp/);
});

test("legal policy pages use unnumbered headings and paragraph-only content", async () => {
  for (const path of ["/privacy", "/terms", "/refunds"]) {
    const { html } = await render(path);
    assert.doesNotMatch(html, /<h2[^>]*>\s*\d+[.)]/);
    assert.doesNotMatch(html, /class="section-number"|<ul\b|<ol\b|definition-grid|class="callout/);
    assert.match(html, /<h2>/);
    assert.match(html, /<p>/);
    assert.doesNotMatch(html, /<span>0[1-9]<\/span>/);
  }
});

test("website route and anchor navigation does not use smooth scrolling", async () => {
  const [globalCss, redesignCss] = await Promise.all([
    readFile("app/globals.css", "utf8"),
    readFile("app/redesign.css", "utf8"),
  ]);

  assert.doesNotMatch(globalCss, /scroll-behavior:\s*smooth/i);
  assert.doesNotMatch(redesignCss, /scroll-behavior:\s*smooth/i);
  assert.match(globalCss, /scroll-behavior:\s*auto/i);
  assert.match(redesignCss, /scroll-behavior:\s*auto/i);

  const { html } = await render("/");
  assert.doesNotMatch(html, /scrollIntoView\s*\(/i);
  assert.doesNotMatch(html, /scrollTo\s*\(/i);
});
