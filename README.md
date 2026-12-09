# Lero Lero – Form Filler Website

Official public website, privacy policy and support for the Lero Lero Chrome extension. Six static HTML pages in Portuguese (Brazil) and English, built with Vite and Tailwind CSS. No PHP, accounts, payments, licensing API, database, analytics, or runtime JavaScript.

## Development

Node.js 24:

```sh
npm install
npm run dev
npm run build
npm test
npm run preview
```

The three routes are `/`, `/privacy/`, and `/support/`; English equivalents are under `/en/`. Relative links support both a GitHub project-site base path and the eventual custom hostname. Canonical URLs and sitemap target `https://lero.hewerthomn.com.br`.

## Publishing

1. Open Settings → Pages → Build and deployment → Source → GitHub Actions.
2. In Actions → Website, use Run workflow on main. Build and validation must succeed before deployment.
3. Check the Pages deployment URL and all six pages. A push runs validation but does not publish automatically; manual deployment avoids premature DNS cutover.
4. Configure the custom domain `lero.hewerthomn.com.br` in Settings → Pages. Verify domain ownership if requested.
5. Coordinate replacing the existing `lero` A record with a CNAME to `hewerthomn.github.io.` in DigitalOcean. Do not change the apex or www records.
6. Enable Enforce HTTPS once available; verify home, privacy and support over HTTPS before updating the Chrome Web Store.

The previous Laravel backend and old .com domain are outside this repository and must remain available during the extension update transition.

## Content

English privacy source: extension repository `PRIVACY.md` at blob `7ba20debcc015eba07089c3c21822cfaf615df35`, version 2.2.0. The Portuguese version is a translation. Copies are in `content/`; the published HTML is in the respective privacy directories. Update both Markdown and HTML together when policy changes.

The landing and support pages adapt the original Laravel site's Blade layout, blue/slate palette, Tailwind design, translations and existing logo/store icon. The hero is an explicitly labeled illustrative example, not an extension screenshot; the old screenshot shows an obsolete commercial badge. The extension remains a separate project. Site support uses the previous backend's default contact email; verify it before publication.

Direct dependencies are pinned. The initial workflow uses npm install; a generated lockfile should be committed after the first successful dependency resolution.
