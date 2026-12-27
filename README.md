# Testified website

The public Testified website is built with static HTML, CSS, and browser JavaScript. It does not use Next.js, React, TSX, TypeScript, or a framework runtime.

## Project structure

- `site/*.html`: standalone pages.
- `site/assets/css/site.css`: styling and responsive layout.
- `site/assets/js/site.js`: shared browser behaviour.
- `site/assets/js/help-search.js`: client-side Help Centre search.
- `site/assets/js/auth.js`: Supabase browser sign-in, sign-up, and email-confirmation callback.
- `site/_redirects`: clean paths such as `/privacy` and `/terms`.
- `scripts/build.mjs`: writes the public Supabase browser configuration from environment variables.

## Local preview

There are no third-party npm dependencies. With Node.js 22 installed, the minimal npm scripts are also available:

```bash
npm ci
npm run build
npx serve site
```

You can also use VS Code Live Server and open `site/index.html`. Netlify's clean routes in `site/_redirects` are not interpreted by Live Server; open the corresponding `.html` file directly when previewing locally.

## Supabase authentication

Public information pages do not need Supabase. To enable email/password sign-in and account creation, configure these Netlify environment variables:

- `SUPABASE_URL`: your Supabase project URL.
- `SUPABASE_PUBLISHABLE_KEY`: your project's publishable key.

Only the public publishable key belongs in the browser. Never place a service-role key or another secret in a static website.

Add the deployed callback URL to Supabase Authentication → URL Configuration → Redirect URLs:

```
https://YOUR-SITE-DOMAIN/auth/callback
```

The static callback page exchanges the email confirmation code in the browser and restores the session using the Supabase JavaScript client. The website also keeps the previous Microsoft Clarity analytics project ID and regenerates Open Graph, Twitter-card, and canonical page metadata at build time.

## Netlify deployment

Connect this GitHub repository to Netlify. Netlify reads `netlify.toml`, runs `node scripts/build.mjs`, and publishes the `site` directory. No Next.js adapter, npm install, React runtime, or server function is required for the public website.

Set `SITE_URL` to the canonical production domain when using a custom domain. Netlify's `URL` value is used automatically otherwise; deploy-preview builds use `DEPLOY_PRIME_URL`. The build generates Open Graph/Twitter metadata, canonical links, `sitemap.xml`, and the sitemap entry in `robots.txt` from that origin. If the Supabase environment variables are not set, the informational website still deploys; the sign-in page explains that account access is not configured.
