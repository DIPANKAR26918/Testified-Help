import assert from "node:assert/strict";
import test from "node:test";
import next from "next";
import { createRequestResponseMocks } from "next/dist/server/lib/mock-request.js";

const app = next({ dev: false, dir: process.cwd() });
await app.prepare();

test.after(() => app.close());

async function render(path = "/") {
  const url = new URL(path, "https://testified.example");
  const { req, res } = createRequestResponseMocks({
    url: `${url.pathname}${url.search}`,
    headers: {
      accept: "text/html",
      host: "testified.example",
      "x-forwarded-host": "testified.example",
      "x-forwarded-proto": "https",
    },
  });

  await app.getRequestHandler()(req, res);
  await res.hasStreamed;

  return { html: Buffer.concat(res.buffers).toString("utf8"), response: res };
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
  assert.match(html, /class="brand__wordmark">testified/);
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
    ["/terms", /Terms for using Testified/],
    ["/privacy", /Privacy Policy/],
    ["/refunds", /Fair outcomes for changed plans and payment issues/],
    ["/sign-in", /Sign in to Testified/],
  ];

  for (const [path, expected] of routes) {
    const response = await render(path);
    assert.equal(response.response.statusCode, 200, `${path} should render`);
    const { html } = response;
    assert.match(html, expected);
    assert.match(html, /Privacy policy/);
    assert.match(html, /About Testified|About us/);
  }
});

test("legal pages use the dedicated formal document layout", async () => {
  for (const path of ["/privacy", "/terms", "/refunds"]) {
    const response = await render(path);
    assert.equal(response.response.statusCode, 200, `${path} should render`);
    assert.match(response.html, /LEGAL INFORMATION/);
    assert.match(response.html, /DOCUMENT CONTENTS/);
    assert.match(response.html, /legal-toc__desktop/);
    assert.match(response.html, /END OF DOCUMENT/);
    assert.doesNotMatch(response.html, /Search Testified guides/);
  }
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
