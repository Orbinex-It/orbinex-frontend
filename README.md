# Orbinex IT

Next.js App Router frontend for Orbinex IT. The public homepage runs independently of the authentication API.

## Local development

Use Node.js 22 or newer and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Copy .env.example to .env.local to override defaults. NEXT_PUBLIC_* values are visible to browsers. Keep secrets out of them.

Set NEXT_PUBLIC_SITE_URL to the public origin before building. NEXT_PUBLIC_SITE_NAME, NEXT_PUBLIC_SITE_DESCRIPTION, NEXT_PUBLIC_SITE_LOCALE and NEXT_PUBLIC_OG_IMAGE control metadata. The build downloads Inter from Google Fonts.

## Authentication

/login, /register and /forgot-password require a compatible API at NEXT_PUBLIC_API_URL. Configure the API to accept credentialed requests from the frontend origin. Guest pages verify the session through /auth/me. Successful sign-in returns to the homepage. The API must enforce permissions on every protected request.

## Structure

- app/ contains routes, layouts, error pages and metadata endpoints.
- components/ contains UI primitives, shared tables and dialogs, responsive layout, media tools and rich text.
- modules/ groups authentication, user, role and notification API code by feature.
- redux/ configures the store, RTK Query and session refresh.
- lib/, hooks/ and types/ contain shared helpers and contracts.

## Validation and production

- npm run lint checks application code and tests.
- npm run typecheck checks the entire project.
- npm run typecheck:auth checks authentication separately.
- npm test runs the session and image processing tests.
- npm run build creates the production bundle.
- npm start serves the production build.

## SEO

Set NEXT_PUBLIC_SITE_URL to the canonical origin before building. Next configuration discovers static pages at startup. Restart development or rebuild after adding routes. Use (private) or (auth) for nonpublic routes. Robots directives do not enforce access control.

For each new public page, export generateMetadata and return pageMetadata(path) from lib/seo/pages with the concrete URL path. This sets the canonical URL, social cards and indexing policy.

Optionally set SEO_FEED_URL to a server-accessible JSON endpoint. Return an array of published paths matching existing routes, including concrete URLs for dynamic segments. A sample array follows.

```json
[{"path":"/","title":"Orbinex IT","description":"Software development and IT solutions","lastModified":"2026-01-01T00:00:00Z"}]
```

Optional fields include image and noIndex. Feed data and the sitemap are eligible for refresh after five minutes on request. Without a valid feed, the sitemap lists discovered static public pages and metadata uses local defaults. Keep private content outside public routes.

Render <PageJsonLd path="/" /> with the same concrete path as pageMetadata on public pages. It links the WebPage to the site schema and skips pages marked noIndex.

## Public layout

Place public pages under app/(public) to inherit the header and footer. Edit modules/site/data/site.json for navigation and contact details. Replace the sample email before publishing. SITE_API_URL accepts the same response envelope as HOME_API_URL with navigation and contact in data. When unset, the layout also supports a combined HOME_API_URL response.

## Homepage

Edit modules/home/data/home.json for local content. To load content remotely, set HOME_API_URL to a public GET endpoint returning { "success": true, "message": "OK", "data": ... } with the same fields as the JSON file. The server validates data using modules/home/types.ts and falls back to local content if the request fails. The page revalidates every five minutes.
