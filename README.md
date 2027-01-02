# barchive-site

The website for the Barchive app, served at **https://barchiveapp.com**.

- **Marketing**: home page, features, beta sign-up (`app/pages/index.vue`).
- **Legal and help pages linked from the app and the store listings**:
  `/eula`, `/privacy-policy`, `/support`, `/delete-user-data`.
  The EULA and privacy policy are Markdown in `content/legal/` (Nuxt Content).
- **Deep links**: `/add-friend/{uid}` and `/refer/{code}` open the app through
  `public/.well-known/apple-app-site-association` and `assetlinks.json`; the
  pages are the fallback for people without the app.
- **Admin portal (planned)**: reserved under `/admin/**`. Those routes are
  client-only (`ssr: false`) and fall back to `200.html` on Firebase Hosting.

Built with Nuxt 4, Nuxt UI, and Nuxt Content, generated as a static site and
hosted on Firebase Hosting (project `the-proof-2024`, site `barchive-site`).

## Develop

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm generate     # static build in .output/public
```

## Config

- `app/utils/site.ts`: canonical origin, legacy hosts, contact emails, and
  store links. The App Store link is set. Set `storeLinks.googlePlay` when that
  listing goes live; its badge appears and the Android beta sign-up goes away.
- `app/utils/firebase.ts`: Firebase web config used for analytics and the
  beta sign-up list.

## Deploy

GitHub Actions deploy a preview channel on every PR and the live site on merge
to `main`. They need the `FIREBASE_SERVICE_ACCOUNT_THE_PROOF_2024` repository secret
(a service account for `the-proof-2024` with the Firebase Hosting Admin role).

`barchive.qbitcore.com` is also connected to this site so old links keep
working; visitors there are sent to the same page on barchiveapp.com.
