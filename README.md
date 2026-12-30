# Dilum Labs studio and journal

Independent studio site for `dilum.io`, with a static Astro journal. Product
landing pages live here. The 2000NL runtime remains separate. Start at [AGENTS.md](AGENTS.md).

## Routes and source

- [Image and loading checks](docs/landing-performance.md) for landing pages, journal layouts and shared visual assets.
- `src/pages/index.astro`: existing studio landing migrated to Astro, journal links added.
- `src/pages/blog/`: archive, topic pages and readable article pages.
- `src/pages/authors/`, `src/pages/products/`: independent author and product views.
- `src/content/articles/*.md`: article source with YAML frontmatter.
- Private authoring/CMS: https://github.com/vbalashi/dilum-editorial . No unpublished sources in this public repo.
- `src/styles/editorial.css`: self-hosted Literata/Manrope; consistent palettes and one cycling theme button.
- [docs/editorial-workflow.md](docs/editorial-workflow.md): author/agent editing, setup and publishing.
- [docs/platform-decision.md](docs/platform-decision.md): first platform choice, boundaries and checks.
- [research](docs/research/2026-10-14-cms-search.md): primary-source CMS/search findings.

## Local and deploy

Node22.12+; `npm ci`. Production and website-preview builds both exclude drafts.
`SITE_PREVIEW=true` adds noindex, never draft access. Private authoring preview
uses the private repo's `scripts/preview.sh`; it loads external content locally,
never inCI. `npm run check:content` checks public boundaries in the build mode.
`astro dev stop` stops the Astro7 background development server.

GitHubActions builds `dist/` and deploys only that directory to existingCloudflare
Pages. Main is production; the codex/studio-navigation branch publishes a `journal-preview`
branch deployment with noindex/robots exclusion. No CMS/database server or reader
accounts required. Workflow credentials remain GitHub Secrets.

Shared strategy and internal idea bank: `/Users/khrustal/dev/2000nl-internal/docs/marketing/README.md`.
Private article sources live in dilum-editorial. Approved publication exports live here.

Navigation work: [plan and validation](docs/navigation-plan.md); [prepared article block inventory](docs/editorial-blocks.md).

Waitlist operations: [closed intake and historical storage](docs/waitlist-operations.md).

## Production checkout

The main-branch deploy builds `/checkout/` in Paddle Live mode using the
`PUBLIC_PADDLE_LIVE_CLIENT_TOKEN` GitHub Actions variable. This Paddle.js token
is public. The page accepts the provider's transaction link and returns to
`https://2000.dilum.io/billing/return`. 2000NL controls new purchase availability
and grants Premium from verified Paddle notifications.

## Sandbox checkout preview

Start the site locally with `npm run dev -- --port 4328`. Visit
`http://127.0.0.1:4328/checkout/?preview=year` for the design preview,
or use `preview=month` to show the monthly plan. The preview makes no
Paddle requests.

To exercise Paddle Sandbox, configure `PUBLIC_PADDLE_SANDBOX_CLIENT_TOKEN`
with the client-side token for the same Sandbox account as the app, then
open its server-created transaction link at `/checkout/?_ptxn=txn_…`.
Both checkout completion and the Back link return to the fixed URL set by
`PUBLIC_PADDLE_SANDBOX_RETURN_URL` or, by default, the staging app's
`/billing/return` route. For a local app set the full loopback return URL,
for example `http://127.0.0.1:3100/billing/return`. Only a Sandbox client
token and a transaction ID are used by this page.

The interactive design preview pairs this Astro dev server with the 2000NL
dev route at `http://127.0.0.1:3100/dev/checkout-preview`. It simulates the
same-tab trip to the website and back. The preview uses fixture prices and
never loads Paddle. The interactive return is enabled only in Astro dev.

## 2000nl public landing

The same studio build supplies a separate static bundle for the
`2000nl-app-landing` Cloudflare Pages project. Build and validate from the
reviewed revision, then package the branded bundle:

```sh
SITE_PREVIEW=false INCLUDE_DRAFTS=false npm run build
SITE_PREVIEW=false INCLUDE_DRAFTS=false npm run check:content
SITE_PREVIEW=false npm run package:2000nl
```

The bundle is written to `.pages-assets/2000nl-app-landing`. Release it from
inside that directory with the existing Cloudflare account credentials:

```sh
cd .pages-assets/2000nl-app-landing
wrangler pages deploy . --project-name=2000nl-app-landing --branch=main
```

The studio workflow deploys `dilum-landing` and verifies the branded bundle.
The separate Pages upload serves `2000nl.app/` and localized product routes
with their own sitemap. On release, check the English and localized pages,
the `/2000nl/` redirect, and `/robots.txt` and `/sitemap.xml` on both hosts.

Both production hosts use the existing Dilum Umami website. Filter by
`Hostname = 2000nl.app` to see the branded landing on its own. The `open_app`
event records clicks on the two landing links. Its `placement` identifies the
hero or bottom link and `locale` identifies the language of the landing page.
Application signups and other activity inside the app are measured separately.

Previous studio landing addresses redirect permanently to the matching
2000nl.app locale in production. Preview builds keep their local landing pages
for review. Published article links to the old landing resolve to the product
domain during rendering, including articles imported again from Ghost.
