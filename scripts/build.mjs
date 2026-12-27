import { access, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(fileURLToPath(import.meta.url));
const site = join(root, "..", "site");
const supabaseUrl = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

await access(join(site, "index.html"));
const config = { url: supabaseUrl.trim(), publishableKey: publishableKey.trim() };
await writeFile(
  join(site, "assets", "js", "supabase-config.js"),
  "window.TESTIFIED_SUPABASE_CONFIG = Object.freeze(" + JSON.stringify(config) + ");\n",
  "utf8",
);
if (!config.url || !config.publishableKey) {
  console.warn("Supabase browser authentication is not configured. Public pages will still deploy; set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in Netlify to enable sign-in.");
}
console.log("Prepared static Testified website. Publish directory: site/");
