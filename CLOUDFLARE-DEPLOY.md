# Cloudflare deployment for the v0 portfolio

This is a full-stack Next.js app. It uses a Next.js Server Action for the Resend contact form, so deploy it to **Cloudflare Workers using OpenNext**, not as a static Cloudflare Pages export.

## 1. Upload the project

Upload the contents of this ZIP to the root of `krushna127/krushna-portfolio` and commit them to `main`. Do not place the files inside an extra nested folder.

## 2. Create/connect a Cloudflare Worker

In Cloudflare, open **Workers & Pages → Create application → Workers → Connect to Git** (or create a Workers Builds project) and connect `krushna127/krushna-portfolio`.

Use:
- Production branch: `main`
- Build command: `npx @opennextjs/cloudflare build`
- Deploy command: `npx @opennextjs/cloudflare deploy`
- Root directory: `/`
- No Pages output directory (`out`) is used.

The repository includes `wrangler.jsonc` and `open-next.config.ts`, which configure the OpenNext Worker output.

## 3. Add Resend settings

In the Worker settings, open **Settings → Variables and Secrets** and add:

- `RESEND_API_KEY` as a **secret** (never put this key in GitHub or client-side code).
- `CONTACT_TO_EMAIL` as a text variable containing the inbox that should receive messages.
- `CONTACT_FROM_EMAIL` as a text variable containing a sender verified in Resend, for example `Portfolio Contact <contact@yourdomain.com>`.

A verified sending domain in Resend is recommended. The default `onboarding@resend.dev` sender is for testing and may have recipient restrictions.

## 4. Important

- Do not add `output: 'export'` to `next.config.mjs`.
- Keep `app/opengraph-image.tsx`; it is supported by the server-capable deployment.
- Keep `app/actions/contact.ts`; Server Actions are supported by the OpenNext adapter.
- The existing Three.js hero scene is retained.
