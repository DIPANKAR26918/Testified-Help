# Testified Help Center

Patient-facing guidance for the Testified diagnostic booking app.

The site explains:

- direct test booking and prescription-led booking;
- home collection and partner-lab visits;
- verified agent assignment and order tracking;
- secure payments, cancellations, and refunds;
- privacy and terms of service.

## Local development

```bash
npm install
npm run dev
```

## Supabase authentication

This site uses Supabase Auth for any account-specific feature. Copy
`.env.example` to `.env.local`, then add the project URL and **publishable**
key from the Supabase project's Connect dialog. Configure this deployed site's
`/auth/callback` URL as an allowed redirect URL in Supabase Auth.

No service-role or secret key is used in the browser or application runtime.

## Deploy on Netlify

This repository uses the standard Next.js build output, so Netlify's built-in
Next.js adapter deploys the App Router, Server Actions, and route handlers
without a separate plugin. The checked-in `netlify.toml` sets the build command
to `npm run build` and the publish directory to `.next`; `.nvmrc` pins Node.js
22.13.0 for both the build and Netlify Functions.

In Netlify, add `NEXT_PUBLIC_SUPABASE_URL` and
`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` under **Project configuration →
Environment variables**. Give both variables the **Builds** and **Functions**
scopes. Then add your Netlify production URL followed by `/auth/callback` to
the Supabase Auth redirect allow list. Add preview URLs too if you expect
sign-up links to work in Deploy Previews.

## Validation

```bash
npm test
```
