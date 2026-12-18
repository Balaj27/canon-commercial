# Cannon Commercial Holdings, Inc.

A Next.js site with a single-page homepage and a Terms and Disclosures page at `/disclosures/`. Both pages are configured for static export. The site uses **Cannon Commercial Holdings, Inc.** and declares the canonical origin `https://cannon-commercial.com`.

## Development and export

```sh
npm install
npm run dev
```

Open `http://localhost:3000`. Run `npm run build` to export the site to `out/`. Run `npm run preview` after a build to serve the export locally, or publish the contents of `out/` to a static host.

## Investor emails with Resend

The website stays static. On Vercel, the form calls `/api/investor-request`. The function validates acceptance of the Terms & Disclosures and emails the Executive Summary and Private Placement Memorandum to the address entered on the form. It applies per-instance limits by IP and recipient and uses Resend’s idempotency key to avoid duplicate emails on retry.

### Local email testing

Run `npm run dev:email` and open the local site printed by Next.js. The website uses port 3000 by default or the `LOCAL_WEB_PORT` value in `.env.local`. The loopback-only email endpoint uses an available port automatically. Submit the form with an inbox you control to receive the documents.

The command reads `.env.local` for the Resend API key and configures the frontend to use the local endpoint. For a fresh checkout, copy the Executive Summary to `email-worker/private/investor-executive-summary.bin` and the PPM to `email-worker/private/private-placement-memorandum.bin`. Keep their original PDF contents and place the following values in an ignored `.env.local` before starting.

```dotenv
LOCAL_WEB_PORT=3002
RESEND_API_KEY=
```

### Vercel production

1. In the Vercel project for `cannon-commercial.vercel.app`, open **Storage** and choose the existing **private** Blob store. In its **Browser** tab, upload the Executive Summary and PPM. Copy each file’s private Blob URL.
2. In **Settings → Environment Variables**, set `INVESTOR_EXECUTIVE_SUMMARY_BLOB_URL` and `INVESTOR_PPM_BLOB_URL` to their corresponding URLs for **Production**. Confirm the project has `BLOB_READ_WRITE_TOKEN` from the same store and `RESEND_API_KEY`. The sender defaults to `info@cannon-commercial.com`. The previous `INVESTOR_PDF_BLOB_URL` is obsolete.
3. Set `INDIVIDUAL_SUBSCRIPTION_URL` and `ENTITY_SUBSCRIPTION_URL` to their respective HTTPS links when available. The email invites recipients to reply for any missing link.
4. Deploy this revision to Production after saving the environment variables. Submit the form using an inbox you control and check the two attachments, the signatures and logo, and any configured links. A successful form response confirms Resend accepted the message.

The function accepts requests from `https://cannon-commercial.vercel.app`, `https://cannon-commercial.com`, and `https://www.cannon-commercial.com`. Set `ALLOWED_ORIGINS` to a comma-separated list when testing from a different deployment.

### Cloudflare Worker alternative

The [email Worker](email-worker/) is available for static hosts that lack a Vercel Function. It sends no separate email to the team and does not save form data to a database.

1. [Verify a sending domain in Resend](https://resend.com/docs/dashboard/domains/introduction) and create a sending-only API key for that domain. Choose a sender such as `Cannon Commercial Investor Relations <investors@your-verified-domain.com>`.
2. Put the two PDFs at the same private paths used for local email testing. Both are excluded from Git and the static website. Supply them separately when deploying from a fresh checkout or CI.
3. From the project's root, run the commands below. Wrangler prints the Worker URL. When prompted, enter the Resend API key, sender address, and the exact website origin, such as `https://www.example.com`. Use commas to allow multiple origins, such as a production site and `http://localhost:3000`.

   ```sh
   npx wrangler@4 login
   npx wrangler@4 deploy --config email-worker/wrangler.toml
   npx wrangler@4 secret put RESEND_API_KEY --config email-worker/wrangler.toml
   npx wrangler@4 secret put RESEND_FROM --config email-worker/wrangler.toml
   npx wrangler@4 secret put ALLOWED_ORIGINS --config email-worker/wrangler.toml
   ```

4. Copy `.env.example` to `.env.local` for local builds, or set `NEXT_PUBLIC_INVESTOR_FORM_ENDPOINT` in the site's deployment environment. Use the Worker HTTPS URL followed by `/investor-request`, then rebuild and publish `out/`. Keep the Resend key in the Worker only.
5. Submit a request with an inbox you control. Check for the attached PDF and confirm delivery status in the Resend dashboard. Resend accepting a request confirms it queued the email. The recipient can still see a delivery delay, a bounce, or spam filtering.

On a static-only preview, the form reports that online requests are unavailable until a backend is configured.

## Photography

The cannon-and-flag mark is cropped from the supplied artwork.

- `public/houston-skyline.webp` — [Downtown Houston at dusk](https://commons.wikimedia.org/wiki/File:Houston,Texas_by_Carol_M._Highsmith.jpg), Carol M. Highsmith, Lyda Hill Texas Collection, Library of Congress. Public domain. Resized and reframed in the hero.
- `public/houston-pennzoil-place.webp` — [Pennzoil Place](https://commons.wikimedia.org/wiki/File:2024-0109-Pennzoil_Place_gap.jpg), Bobak Ha’Eri. [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Resized and framed to fit.
