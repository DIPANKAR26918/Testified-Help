import assert from "node:assert/strict";
import test from "node:test";
import next from "next";
import { createRequestResponseMocks } from "next/dist/server/lib/mock-request.js";

const app = next({ dev: false, dir: process.cwd() });
await app.prepare();

test.after(() => app.close());

async function render(path = "/") {
  const url = new URL(path, "https://help.testified.example");
  const { req, res } = createRequestResponseMocks({
    url: `${url.pathname}${url.search}`,
    headers: {
      accept: "text/html",
      host: "help.testified.example",
      "x-forwarded-host": "help.testified.example",
      "x-forwarded-proto": "https",
    },
  });

  await app.getRequestHandler()(req, res);
  await res.hasStreamed;

  return { html: Buffer.concat(res.buffers).toString("utf8"), response: res };
}

test("server-renders the Testified browse home and policy footer", async () => {
  const response = await render();
  assert.equal(response.response.statusCode, 200);
  assert.match(
    response.response.getHeader("content-type")?.toString() ?? "text/html",
    /^text\/html\b/i,
  );

  const { html } = response;
  assert.match(
    html,
    /<title>Testified \| Easier diagnostic test bookings<\/title>/i,
  );
  assert.match(html, /Health testing, made easier\./);
  assert.match(html, /Browse by need/);
  assert.match(html, /Quick answers for your booking/);
  assert.match(html, /href="\/refunds"/);
  assert.match(html, /href="\/privacy">Privacy policy<\/a>/);
  assert.match(html, /href="\/about">About us<\/a>/);
  assert.match(html, /class="brand__mark"[^>]*>Td/);
  assert.match(
    html,
    /https:\/\/help\.testified\.example\/og\.png/,
  );
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

test("all patient guides and policy pages render", async () => {
  const routes = [
    ["/how-it-works", /Your test journey, made clear/],
    ["/booking", /Book the right way for you/],
    ["/agents-labs", /How agents and partner labs are chosen/],
    ["/faq", /A quick answer is probably here/],
    ["/about", /Making diagnostic bookings easier to follow/],
    ["/terms", /Terms for using Testified/],
    ["/privacy", /Your medical information deserves care/],
    ["/refunds", /Fair outcomes for changed plans and payment issues/],
    ["/sign-in", /Sign in to Testified/],
  ];

  for (const [path, expected] of routes) {
    const response = await render(path);
    assert.equal(response.response.statusCode, 200, `${path} should render`);
    const { html } = response;
    assert.match(html, expected);
    assert.match(html, /Privacy policy/);
    assert.match(html, /About us/);
  }
});

test("the Supabase sign-in page is available without a ChatGPT dependency", async () => {
  const response = await render("/sign-in?return_to=%2Fbooking");
  assert.equal(response.response.statusCode, 200);

  const { html } = response;
  assert.match(html, /action=.*\/sign-in/i);
  assert.match(html, /name="email"/i);
  assert.match(html, /name="password"/i);
  assert.match(html, /name="return_to"[^>]*value="\/booking"/i);
  assert.doesNotMatch(html, /chatgpt|oai-authenticated/i);
});
