import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const pages = [
  "index.html","about.html","how-it-works.html","booking.html","agents-labs.html",
  "help.html","faq.html","privacy.html","terms.html","refunds.html","sign-in.html","auth-callback.html","agent-email-verify.html"
];

for (const page of pages) await access(join(root,"site",page));
for (const asset of [
  "assets/css/site.css","assets/js/site.js","assets/js/help-search.js",
  "assets/js/auth.js","assets/js/supabase-config.js","brand/testified-wordmark.webp",
  "brand/testified-app-icon.png","fonts/Inter-Regular.ttf","images/home-collection.png"
]) await access(join(root,"site",asset));

assert.ok(true);
console.log("Static website structure is valid.");
