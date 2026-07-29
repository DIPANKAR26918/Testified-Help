import assert from "node:assert/strict";
import test from "node:test";

const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
const { default: worker } = await import(workerUrl.href);

async function render(path = "/") {
  return worker.fetch(
    new Request(`https://help.testified.example${path}`, {
      headers: {
        accept: "text/html",
        host: "help.testified.example",
        "x-forwarded-host": "help.testified.example",
        "x-forwarded-proto": "https",
      },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the finished Testified help home", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Testified Help Center<\/title>/i);
  assert.match(html, /Answers for every step/);
  assert.match(html, /What do you need help with\?/);
  assert.match(html, /Upload once\. Approve every detail\./);
  assert.match(html, /href="\/refunds"/);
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
    ["/terms", /Terms for using Testified/],
    ["/privacy", /Your medical information deserves care/],
    ["/refunds", /Fair outcomes for changed plans and payment issues/],
  ];

  for (const [path, expected] of routes) {
    const response = await render(path);
    assert.equal(response.status, 200, `${path} should render`);
    const html = await response.text();
    assert.match(html, expected);
    assert.match(html, /Profile/);
    assert.match(html, /Help &amp; Support|Help & Support/);
  }
});
