# Velora Deployment Guide

## Prerequisites

- Node.js 20 or later is recommended.
- npm.
- A Netlify account only when the project owner authorizes external deployment.
- No backend service, database, API key or payment credential is required for the prototype.

## Local verification

From the project root:

```text
npm install
npm test
npm run lint
npm run build
npm run preview
```

Open the URL printed by Vite Preview. The production build output is `dist/`.

## Production configuration

- Framework: Vite + React.
- Build command: `npm run build`.
- Publish directory: `dist`.
- SPA redirect: `/* /index.html 200`.
- Public redirect source: `public/_redirects`.
- Minimal Netlify configuration: `netlify.toml`.

The redirect rule is defined once in `public/_redirects` and copied to `dist/_redirects`; `netlify.toml` contains only build configuration to avoid duplicate rules.

## Manual Netlify deployment

1. Build locally with `npm run build`.
2. Sign in to Netlify only when authorized.
3. Create or open the intended Netlify site.
4. Choose manual deployment.
5. Upload the **contents** of `dist/`, not the source project root.
6. Configure redirects if needed; the build should contain `_redirects`.
7. Verify nested routes and browser refresh.

Do not upload `.env`, `node_modules/`, source credentials or unrelated local files.

## Git-based deployment

Git-based deployment is optional and may be configured later:

- Repository: Velora project repository.
- Build command: `npm run build`.
- Publish directory: `dist`.
- Production branch: selected by the project owner.
- Environment variables: none are required for the prototype.

Do not push code or create a repository without separate authorization.

## Post-deployment verification

- Open the deployed home page.
- Refresh `/shop`, `/cart`, `/checkout`, `/account`, `/track-order`, `/admin/login`, and a product/category route.
- Verify `/__design-system` is not available in production.
- Verify `/images/hero.webp`, `/favicon.svg`, and `/product-fallback.svg` load.
- Verify `/admin/login` clearly identifies demonstration access.
- Verify checkout contains no real payment controls or bank/card credential fields.
- Verify the browser title and `noindex, nofollow` metadata.
- Verify the redirect by opening nested URLs directly.
- Verify mobile layouts at 360px and 390px.

## Redeployment

1. Run tests and lint.
2. Run `npm run build`.
3. Inspect `dist/`.
4. Upload or commit the source for the approved deployment method.
5. Repeat post-deployment verification.

## Rollback

- Netlify manual deployments: restore the previous deploy artifact or rebuild the last approved source state.
- Git deployment: redeploy the last approved commit.
- Browser data may differ after rollback; LocalStorage is not synchronized.

## Known prototype limitations

- Demonstration authentication is browser-local and not secure.
- Checkout is simulated and does not process money.
- Orders and stock are stored in the browser.
- Some product photography remains remote and may depend on external availability.
- No production database, delivery provider or notification system exists.
