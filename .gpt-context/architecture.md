# Luvlae.com architecture and technology

## Storefront edge cache — 2026-11-15 (local, not deployed)

`/` and `/products/berberine-patches` changed from `force-dynamic` to `revalidate = 300`. `vite.config.ts` now uses `workersCacheCdnAdapter()` (was `staticAssetsAdapter()`; only one CDN slot exists), and `cloudflare.config.ts` spreads `createWorkersCacheConfig()` (cached/uncached response entrypoints, `CF_VERSION_METADATA`). Cached HTML is served by Workers Cache without starting the app; stale entries revalidate in the background inside our Worker.

Freshness: mutating commerce routes are wrapped with `withStorefrontRevalidation` ([storefront-cache.server.ts](../apps/web/src/_app/commerce/storefront-cache.server.ts)), which calls `revalidatePath` for both pages after a 2xx response (admin product/offer/storefront/inventory, order cancel/restock/refund, checkout session/resolve/mock/cancel, Stripe webhook). `tests/storefront-cache.test.ts` enforces the list; add new stock/price writers there. Writes outside a request (scheduled handler) cannot purge, since purge needs `ctx.cache`; the TTL bounds them. A purge deletes the entry, so the next visitor pays one SSR. Purge failures are logged and do not fail the write.

The PDP no longer reads `searchParams` on the server (it would make it dynamic); `?offer=` is applied on the client behind `<Suspense>` in `ProductPurchase`/`ProductViewEvent`. As of 2026-11-17, server HTML and direct URLs without an offer default to the current catalog highlight (Best Value), falling back to standard when absent. Explicit offer query values still select that pack after hydration. Mongo errors now propagate (no `.catch(() => null)`), so a priceless page is never cached; on a cold miss with Mongo down the visitor gets an error.

Unverified until stage deploy: actual edge HIT (`cf-cache-status`), whether `ctx.cache.purge` by tag is global across data centres, and TTFB gain. Local `vite preview` does not emulate Workers Cache.

## Production migrations applied — 2026-11-10

After the user updated permissions and explicitly requested a retry, the standard migrate and check commands succeeded using `apps/web/.env.production.local`, with target verified as `luvlae_production`. Remote markers confirm008-dtc-bundles and009-locked-shipping applied on2026-11-10; remaining migration locks0. Transaction rollback check passed. This supersedes the earlier failed collMod attempt and historical no-production-migration statements. No catalog provisioning, price/stock adjustment, deployment or provider operation was performed.

## Stage migration applied — 2026-11-10

At the user’s explicit request, the existing `apps/web/.env.local` connection was verified as `luvlae_stage` and the standard CLI `migrate` then `check` commands completed successfully under Node22. Remote `_migrations` confirms008-dtc-bundles and009-locked-shipping applied on2026-11-10; earlier001–007 markers were already present. No migration locks remain. No catalog provisioning, price/stock adjustment, deploy, provider operation or production migration was performed. Historical statements below about no remote migration describe the earlier implementation phase; this stage verification supersedes them.

## DTC offers implementation — 2026-11-09 (local, not deployed)

One physical SKU shares box inventory across virtual `standard` and embedded Product.offers. Stable IDs, catalog versions and independent inventory versions support audited admin CRUD, draft/publish/archive, homepage slots and stock adjustments. Checkout quantities are sets; reservations, commitment and restock aggregate physical boxes across same-SKU lines. Historical snapshots and exact persisted checkout requests remain compatible.

Home reads the catalog at request time, keeps View Product links and passes an offer ID to the PDP selector. Cart v3 uses composite SKU/offer keys, explicit replacement/merging and atomic physical-stock limits. New checkout uses packs-v2 with a server-normalized contiguous-US shipping address, frozen Customer/Session requests and ownership-protected lookup recovery. Policies/About use the existing design/images and YAML string/keyed-record dictionary. See [technical solution](dtc-bundles-technical-solution.md), [execution evidence](dtc-bundles-execution.md) and [rollout](dtc-bundles-rollout.md).

Additive migrations008/009 and catalog provisioning are separate operations; neither has been applied remotely. `SALES_TERMS_POLICY_VERSION` and `SALES_TERMS_EFFECTIVE_AT` activate optional new-order policy snapshots only at/after the explicit timestamp; both blank means no activation, a malformed pair blocks new creation, and exact replays preserve old snapshots. The same behavior covers Stripe reservations and mock orders. Cloudflare bindings, Turbo task hashes and artifact reuse checks include both settings. Admin order details show captured policy version/date. No activation date was invented.

Real Stripe sandbox address locking, inclusive-tax semantics and restricted-key permissions remain release prerequisites, alongside policy date/legacy applicability and the requested 2-Pack Best Value wording despite 3-Pack's lower per-box price. External warehouse/Amazon stock synchronization is not implemented.

### Dictionary runtime shape

The current [dictionary loader](../apps/web/src/shared/lib/i18n/getDictionary.server.ts) accepts only string leaves and keyed records, not arrays/numbers/booleans. YAML content lists must use keyed objects and render through Object.values. Dictionary generation and TypeScript alone do not validate this runtime invariant; test actual getDictionary loading. An initial About array-based draft caused a global rendering failure during local QA and was converted to keyed records before acceptance.

## Canonical storefront and analytics — 2026-10-27

The canonical public origin is centralized at `apps/web/src/shared/config/site` as `https://www.luvlae.com`. App metadata/discovery/JSON-LD use it, and Next config has an apex-only 308 preserving path/query. Upstream domain redirects still need verification after deployment; the audit observed an external 307 before this change. Product Offer markup shares the existing request-scoped MongoDB offer with the visible UI, so catalog edits update both on the next SSR request. The user confirmed USD 19.99 as production retail pricing; no DB price write was needed here.

Ecommerce tracking lives in client-safe `shared/lib/analytics` with generic `shared/ui/EcommerceEvent`, entity-level product/order mapping, cart action hooks and page composition. Guest order projection authorizes purchase analytics only for a succeeded associated live CheckoutAttempt in production. Events contain product/order-number snapshots, not customer details, guest access IDs/tokens or Stripe payloads. See [SEO implementation and collection limits](seo-requirements.md#direct-sales-seo-implementation--2026-10-27).

## Stripe restricted API keys — 2026-10-27

The shared Stripe adapter accepts standard (`sk_`) and restricted (`rk_`) server API keys with a nonempty suffix in the configured test/live mode. Cross-mode keys, publishable keys and live operation outside both production markers remain rejected. Prefix acceptance does not prove the restricted key's provider permissions; target-runtime checkout/refund/reconciliation verification remains required. See [launch runbook](../apps/web/docs/stripe-live-readiness.md).

## Production Atlas provisioning — 2026-10-27

Subsequent user-authorized catalog provisioning created `LUVLAE-BERBERINE-60` in production at USD 1.00 (100 cents), with sales enabled and initial stock 132, zero reserved. Name/description and stock were copied from the observed stage product; this is user-requested payment-verification pricing/stock, not independently verified retail terms or physical inventory. Creation used the existing transactional `createProduct` service and recorded `product.create` in the audit journal. Two active production administrators existed at provisioning time. Later price/stock changes should use the admin workflow; no test-seed migration or checkout-mode change was performed.

Production database `luvlae_production` was initialized using the separate migration principal and explicitly loaded ignored `apps/web/.env.production.local` (Node 22). Migrations `001-commerce`, `002-mock-order-mode`, `004-stripe-request-snapshot`, `005-refunds`, `006-notifications`, and `007-admin-notifications` completed; `db:check` verified transaction rollback. Post-migration verification found 15 collections, zero products/orders/admins, no migration locks and no retained transaction probes. Test seed `003` was not run. Local access using `luvlae_prod_runtime` was subsequently verified with `db:check`: migration-marker read, transactional insert/abort and absence of the rolled-back probe all passed. Cloudflare production secret configuration/connectivity remain unverified. The explicit production env file avoids `.env.local` stage values taking precedence when running operational commands.

## Transactional email implementation — 2026-10-23

Resend is selected for initial up-to-10-orders/day usage. Implemented in `apps/web`: repository-owned email-compatible HTML/text templates using the website palette, transactional MongoDB notification jobs, payment/fulfillment/cancellation/refund hooks, leased dispatch with frozen provider payloads, signed delivery callbacks, suppression and authorized admin history/retry. As of 2026-10-26, `luvlae.com` is verified in Resend and a direct test send from `notify@luvlae.com` succeeded. Stage and production use one always-on email implementation, Worker entrypoint and scheduler; there is no recipient redirect, allowlist, runtime switch, or build activation gate. Both send to actual buyer/admin recipients, while stage subjects carry `[STAGE]`. See the [email runbook](../apps/web/docs/email.md) and [research](email-integration.md).

Migrations `006-notifications` and `007-admin-notifications` are additive and must be applied explicitly. Administrator alerts query active `adminUsers` with nested `notify.orders=true` and recheck eligibility before sending; existing/new accounts default to false. Stage and production each require their own `RESEND_API_KEY` and `RESEND_WEBHOOK_SECRET` Worker secrets. Sender/reply/origin settings are public text bindings with environment-appropriate defaults. Credentials remain in ignored local settings or Worker secrets, never public configuration.

A synthetic local message was accepted by Resend and a local disabled workerd scheduled invocation returned ok. Deployed stage secrets, migrations, webhook registration, scheduler/Stripe order journey and actual inbox rendering remain separate operational verification. Private order email links across devices still require an access-recovery feature; templates use order summaries and carrier links meanwhile.

## Latest commerce update — 2026-10-21

The product route server-renders price/stock; the browser cart uses Zustand without Context, and protected guest orders render on the server. Admin loads private data through individually authorized client APIs. Embedded Stripe Checkout is implemented with included US delivery/tax and a 30-minute reservation for new sessions, isolated test/live configuration, and `STRIPE_CHEKOUT_DISABLED=true` as its pause switch. Stage also supports explicitly gated mock checkout.

Admin cancellation before shipment now requests a full remaining refund, blocks shipping immediately and restores committed inventory once after success. Shipped/delivered and legacy paid cancelled orders support money-only refunds. Stripe-originated partial/full refunds update financial state only. Migration005, provider event processing and bounded operator recovery support these workflows; live deployment/provider verification remains separate. Shared Drawer provides animated exit followed by content unmount for cart/orders; admin initial loads use skeletons/spinners. See [refund work](refund-implementation.md), [admin UI](admin-ui.md), [current storefront](commerce-ui.md) and [Stripe runbook](../apps/web/docs/stripe-local.md). Historical pending-UI/Amazon-only sections below describe earlier stages.

## Status and agreed requirements

The initial monorepo and Next.js app were created on 2026-10-02. Cloudflare Workers integration is configured and a GitHub Actions workflow is implemented. As verified on 2026-10-18, production workflow runs #12 and #13 succeeded on 2026-10-12 after transient deployment retries were added; #13 deployed current commit `398b900`. `https://www.luvlae.com/` serves vinext responses, and the apex redirects to `www`; account-level domain mapping remains uninspected. See the [deployment audit](deployment.md) for evidence and artifact measurements. The homepage and initial product/information routes are implemented. A commerce server foundation now exists; the stage Atlas migration and rollback check are verified, and payments/UI remain pending (see implementation update below). The user selected these requirements:

- Next.js, using the latest suitable stable release **at implementation time**, App Router, and TypeScript.
- Static generation (SSG) and server rendering (SSR), chosen per route.
- Feature-Sliced Design (FSD) for application code.
- A Turborepo monorepo from the start.
- Room for a small backend for on-site payment and possibly a small admin area later.
- Named exports by default, single quotes, semicolons, and trailing commas in multiline structures; detailed conventions are in [fsd-rules.md](fsd-rules.md) and [eslint-rules.md](eslint-rules.md).
- SCSS Modules for component styles, with each module named `styles.module.scss`; shared design tokens use CSS custom properties.
- Internationalization uses English at the unprefixed URL (`/`, `/products`) and locale prefixes for future languages (`/fr`, `/fr/products`). Translation source files use YAML. See [i18n architecture](#internationalization) below.
- The new site will be built from scratch using the user-provided [Figma homepage](https://www.figma.com/design/GwBCFwQF7ScFBZ0ua5mzrg/Sandbox?node-id=154-6351) as its visual reference.

Initial pinned toolchain: Next.js and `eslint-config-next` 16.3.8, React 19.2.8, Turborepo 2.11.6, pnpm 9.15.0, and Node.js >=22.0.0. Node 22 is required by the selected vinext toolchain. Check current release and security guidance before upgrades; these versions are the initial setup, not a policy to stay on them indefinitely. On 2026-10-18 the user selected MongoDB Atlas for orders; stage connectivity, schema migration and transaction rollback are verified. Stripe checkout has been requested and assessed, but is not implemented. The content system and email provider remain undecided. See the [QA environment proposal](qa-environment.md) for proposed isolation and deployment workflow; stage deployment is configured locally; database/payment/email isolation remains proposed and no remote stage deployment has been verified.

## Cloudflare deployment

- Cloudflare Workers is the selected hosting platform. The app uses Cloudflare's recommended vinext adapter, currently pinned at 1.0.1. vinext is in beta; run `vinext check` and review compatibility when upgrading it or Next.js.
- The app keeps the standard Next.js `dev`, `build`, and `start` commands. Cloudflare commands are `pnpm build:cloudflare`, `pnpm preview:cloudflare`, and `pnpm deploy:cloudflare` from the repository root. Cloudflare deploy requires `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`; these credentials belong in the local environment or GitHub Secrets, never in tracked files.
- Public routes opt into build-time prerendering and Cloudflare Static Assets. Their HTML/RSC is stored under internal hashed cache paths, with no public-path HTML aliases: requests to `/` and other pages still enter the Worker, which reads prebuilt responses through `ASSETS.fetch`. Matched images, CSS, JS, and fonts use asset-first routing. Routes without static generation can render in the Worker at request time. Future non-default locales live under `app/(localized)/[lang]`. `app/(default)` provides unprefixed English routes, and Proxy redirects explicit `/en/...` URLs to their unprefixed canonical paths.
- YAML files in `src/shared/config/i18n/messages/` remain the translation source. `scripts/generate-dictionaries.mjs` parses them into the committed `src/shared/config/i18n/dictionary-sources.json` bundle input before Next.js and vinext development, builds, and type checks. This avoids runtime filesystem reads in Workers while retaining YAML authoring.
- `apps/web/cloudflare.config.ts` selects `luvlae-web` for production and `luvlae-web-stage` for stage; `.github/workflows/cloudflare-workers.yml` runs lint and type checks, builds stage on pull requests, deploys pushes to `main` to `luvlae-web-stage`, and deploys creation/updates of the current `release/release-x.y.z` branch. Current means the highest numeric version (major, then minor, then patch) among existing remote release branches; the event SHA must still be that branch’s head. All release runs share production concurrency. See [deployment policy](deployment.md#production-release-policy--2026-10-18). The required `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` GitHub Actions secrets are configured. `turbo.json` passes them through only for the uncached deploy task, since Turborepo's strict environment mode otherwise filters them out. These are CI credentials, not automatically Worker runtime bindings. `ASSETS` and four required MongoDB runtime secret names are declared in Worker configuration; Remote MongoDB secret values remain unverified (local stage connectivity is verified; see below). A persistent ISR/data cache is not configured; the initial Static Assets cache is read-only and updates on deployment.
- The deployment workflow retries only transient Cloudflare API failures (429/5xx or a malformed 200 response reported as `APIError`), up to three attempts. Retries reuse the successful vinext build with `--skip-build`; deterministic build and configuration failures stop immediately.

## Planned shape

The workspace currently has one deployable app, `apps/web`, with root `turbo.json`, `pnpm-workspace.yaml`, and `pnpm-lock.yaml`. The package manager is pnpm. Reserve `packages/` for genuinely shared code or tooling; do not split a single-use domain into packages merely because this is a monorepo. `apps/api` or `apps/admin` may be added later if their size or deployment needs justify separate apps.

Keep the Next.js `apps/web/app/` directory focused on route entry points, layouts, metadata files, and Route Handlers. Place FSD code in `apps/web/src/` according to [fsd-rules.md](fsd-rules.md). Route files compose or re-export page code from FSD; route-specific Next.js exports remain easy to find in the route entry point. Packages outside `apps/web` are workspace packages, not automatically FSD layers.

## Development commands

- `pnpm dev` — run the Next.js development server through Turborepo.
- `pnpm build` — production build through Turborepo (Next.js Webpack builder). The default Turbopack build stalled locally during the 2026-10-06 implementation; the Webpack build completed successfully.
- `pnpm lint` — ESLint for the workspace app.
- `pnpm typecheck` — generate current Next.js route types and run the TypeScript check for the workspace app.
- `pnpm start` — start the built app through Turborepo.
- `pnpm build:cloudflare` — build the Workers output through Turborepo.
- `pnpm preview:cloudflare` — build and preview in the local Workers runtime.
- `pnpm deploy:cloudflare` — build and deploy the Worker; requires Cloudflare credentials.

The app uses Next.js App Router, TypeScript, Sass, CSS Modules, and an ESLint flat config. Shared TypeScript defaults live in `tsconfig.base.json`; app aliases map `@/*` to `apps/web/src/*`.

## Rendering and content

- Prerender public, non-personalized content when its source and update workflow permit it: home, product, evidence, safety, instructions, and guides. Choose a deliberate revalidation or redeployment path when content changes.
- Use request-time rendering for customer order views. Admin loads private data on the client through authorized API requests. Do not enable `output: 'export'` for an application expected to use SSR, Route Handlers, and payment callbacks.
- Keep Server Components by default. Introduce Client Components only around interactions or browser-only APIs. Keep secrets, privileged data access, and provider credentials on the server.
- Keep product facts separate from page presentation so a future CMS or admin workflow can replace the data source. The exact initial content format is undecided.

The marketing homepage lives in `src/_pages/home/`. The original Figma-based homepage is preserved at `/about-product` in `src/_pages/about-product/`, with reusable navigation, footer, links, and reveal motion in `src/widgets/` and `src/shared/ui/`. Product and lifestyle images live in `public/images/` with descriptive filenames; reusable SVG icons live in `public/images/icons/`. The Manrope font is self-hosted in `public/fonts/`. English page copy is authored in `src/shared/config/i18n/messages/en.yaml`. The indexable product route uses `src/_pages/product/`. The Ingredients route has its own `src/_pages/ingredients/` composition with copy in the YAML dictionary; other preliminary educational routes use `src/_pages/information/model/pages.ts` and explicit static entry points in `app/(default)/`. Those information routes remain `noindex` until current label and evidence details are verified. `app/sitemap.ts` lists only indexable routes. Motion uses CSS and a small IntersectionObserver wrapper, with reduced-motion support. The product gallery uses native radio controls and CSS image transitions; its FAQ uses native `details` with CSS `::details-content` animation so basic interaction does not depend on hydration. The Figma file supplied a desktop homepage; exact mobile frames were not verified, so responsive layouts are implementation decisions.

The current conversion is an outbound Amazon click. The URL map, content evidence rules, metadata, structured data, indexing, and analytics requirements are in [seo-requirements.md](seo-requirements.md). In particular, do not publish a consolidated ingredient list or wear time until the conflicting source records are resolved; see [the product note](products/luvlae-berberine-patches.md). Do not model Amazon price, availability, or reviews as on-site purchase data.

Optional GA4 wiring lives in `src/_app/analytics/`. It is disabled unless `NEXT_PUBLIC_GA_MEASUREMENT_ID` is supplied at build time. GitHub Actions reads this as a repository Actions variable; the Cloudflare workflow passes it to the build, and Turborepo accounts for it in build/deploy tasks. Amazon links carry explicit event/location attributes; the client tracker sends `amazon_outbound_click` when GA4 is configured. See `apps/web/README.md` for setup.

## Internationalization

- English is the default locale and has no URL prefix. Future non-default locales use a prefix, for example `/fr/products`.
- `apps/web/proxy.ts` redirects explicit `/en/...` paths to unprefixed canonical URLs. The `(default)` App Router group serves English routes without a URL prefix, and `(localized)/[lang]` serves future non-default locales at prefixed URLs. The root page prerenders for `/`, but its generated HTML is stored under an internal cache key and served through the Worker.
- Supported locales are enumerated in `src/shared/config/i18n/locales.ts`. The initial locale list contains only `en`; future non-default locale params are generated at build time.
- YAML source dictionaries live in `src/shared/config/i18n/messages/<locale>.yaml`. Shared site navigation, footer, and informational UI copy belong in the dictionary; `src/shared/lib/i18n/interpolate.ts` replaces `{{name}}` placeholders with supplied text or numeric values. `scripts/generate-dictionaries.mjs` validates and compiles dictionaries into `src/shared/config/i18n/dictionary-sources.json`; server-only loading and shape validation live in `src/shared/lib/i18n/`. Keep browser components from importing the server loader.
- Public pages load translations while rendering on the server, then static routes embed translated output at build time. Future request-rendered routes use the bundled dictionary data at runtime without filesystem reads. Do not read request headers or cookies in public page/layout rendering just to select a language. Locale selection is explicit in the URL.
- When adding a locale, add its code and YAML file, validate it against the dictionary contract/key structure, generate its route params, and add locale-aware canonical/alternate metadata. The current default English canonical URL omits `/en`.

The route prefix behavior follows Next.js App Router's dynamic segment and Proxy model. See [internationalization](https://nextjs.org/docs/app/guides/internationalization), [Proxy](https://nextjs.org/docs/app/getting-started/proxy), and [output file tracing](https://nextjs.org/docs/app/api-reference/config/next-config-js/output).

## MongoDB environment declarations

`apps/web/.env.example` declares `NEXT_MONGODB_USERNAME`, `NEXT_MONGODB_PASSWORD`, `NEXT_MONGODB_URI`, and `NEXT_MONGODB_DB_NAME`. `apps/web/cloudflare.config.ts` declares the same names as required runtime secrets for both Workers. Set values separately in Cloudflare before deploying this configuration; declarations do not provision values. MongoDB credentials are not passed through GitHub Actions or build-time configuration. Local development targets stage. Prefer a credential-free URI; the driver receives username/password separately and strips embedded credentials from legacy URIs in memory. Remote Worker secrets remain unverified. Local stage Atlas and local Workers-driver connectivity are verified; migration `001-commerce` and an explicit transaction rollback check completed after `dbAdmin` was granted. See the implementation update below.

## Future server boundary

The user also requires admin product editing and stock quantity management, with checkout rejected when available stock is insufficient. The proposed database model reserves stock transactionally before creating a payable order/session, consumes reservations once on payment, and releases them only after provider reconciliation; see [database-model.md](database-model.md). Direct-sale stock is administrator-supplied; reservation duration remains undecided.

On 2026-10-18 the user requested planning on-site purchases and admin order/price management: USA, USD, existing Stripe account, manual order processing/shipping by a manager, and admin email/password login without email verification. See [the commerce plan](commerce-plan.md) for proposed scope, payment lifecycle, runtime pricing, authentication, delivery phases, and unresolved decisions. These requirements are confirmed; the implementation details remain proposals and no commerce integration exists yet.

If on-site payment is approved, begin with server-side operations and Route Handlers inside `apps/web` while the backend remains small. Keep order calculation and payment state on the server; treat callbacks/webhooks and Server Actions as public entry points that require validation and appropriate authorization. Add persistent storage, provider integration, and admin authentication only against concrete requirements. Reassess a separate `apps/api` or `apps/admin` when independent deployment or substantial backend logic makes it useful.

## Open decisions

- Exact shared tooling packages as packages are introduced.
- Account-level custom-domain mapping verification and persistent ISR/data cache, if needed.
- Content authoring workflow and whether a CMS is needed.
- Exact mobile layouts from the Figma design and final design-token extraction. Current responsive breakpoints are implementation decisions in the component SCSS Modules.
- Scope, market, provider, data model, and operational requirements for on-site checkout.
- Admin users, roles, and whether the admin lives in `apps/web` or a separate app.

## References

- [Next.js App Router documentation](https://nextjs.org/docs/app)
- [Turborepo repository structure](https://turborepo.dev/docs/crafting-your-repository/structuring-a-repository)
- [FSD with Next.js](https://feature-sliced.design/docs/guides/tech/with-nextjs)

## Marketing homepage (2026-10-10)

- `/` leads with a full-width blue gradient campaign panel whose portrait and copy share a centered, content-width-constrained inner layout. It uses an extended transparent portrait derived from the user-supplied image, product-format copy, and an Amazon 2-pack CTA. The original product hero follows it, then four lifestyle/photo quote cards, three featured testimonials, a second purchase CTA, and all 15 user-supplied review texts. The last ten reviews use a small client-side animated Show more/Hide reviews disclosure.
- `/about-product` preserves the previous homepage composition with its own metadata/canonical and is included in the header, footer, and sitemap. `/about` remains the existing brand information page. The dictionary uses `home` for the marketing page and `aboutProduct` for the previous composition.
- Optimized, metadata-free WebP derivatives of four supplied `public/images/main/` portraits are used on the homepage; originals remain unchanged. Source `AD21085F-6A11-4143-9C89-2B6191FCDB15.jpeg` is actually HEIF and is not used by the page.
- The campaign CTA and both Add to Cart links open the existing Amazon ASIN, with `amazon_outbound_click` locations `home_promo`, `home_hero`, and `home_cta`. No local cart is implemented.
- The marketing homepage uses CSS entrance animation for the gradient, cutout portrait, and individually staggered campaign headline lines, plus existing staggered hero entrances, the shared IntersectionObserver `Reveal` component for one-time scroll entrances, and restrained hover motion. `prefers-reduced-motion` disables entrance and hover motion, and campaign content stays visible without JavaScript.

## Stage deployment (2026-10-18)

- `DEPLOY_ENV=stage|production` selects Cloudflare builds/deployments (default production). `apps/web/scripts/cloudflare.mjs` sets build-time `NEXT_PUBLIC_APP_ENV`, runs Vite with the selected mode, cleans old build output, preserves vinext caching headers while adding stage noindex directives, writes an environment marker, and checks marker/Worker name and indexing headers before deploying with vinext `--env <mode> --skip-build`. Turborepo hashes deployment environment inputs. Preview uses the same mode. Unknown environments fail.
- Stage is `luvlae-web-stage` on its automatic Cloudflare `workers.dev` hostname; no custom domain, preview URLs disabled. Existing repository CI credentials are reused for the same Cloudflare account. No local credentials/auth profiles were available to provision or verify it remotely.
- The stage Worker configuration declares `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` as runtime secrets. Supply sandbox values directly in Cloudflare for `luvlae-web-stage`; no values are tracked or passed through GitHub Actions. Production Stripe secrets are not declared by this stage-only change.
- Stage GA4 is disabled both by blanking the measurement ID and gating the component. Stage robots disallows `/`; sitemap is empty. The shared `src/_app/cloudflare/worker.ts` adds `X-Robots-Tag` to stage responses, including prerender cache hits; static asset responses get it through a generated `_headers` file. `next.config` headers alone did not cover prerendered HTML in the tested runtime.
- Public content canonical/structured-data origins stay at their existing production values; no checkout/callback origin is introduced before those features exist. Stage has no private data or access control configured by this change. Cloudflare Access and separate provider credentials remain future account/integration work.
- CI serializes stage separately from production and checks that a stage run still matches remote `main` before each upload attempt. PRs build without deploying. Release selection remains numeric major/minor/patch.

## Commerce server foundation — 2026-10-18

- Implemented in `src/_app/commerce`, with thin `app/api` routes and focused server-only MongoDB/API/security adapters in `shared/lib`. No separate API app or frontend changes. MongoDB driver 6.21.0 and Zod 4.6.5 are locked; connections are request-scoped for Workers rather than shared across request contexts.
- Products, orders, checkout attempts/events, financial transaction history, admins/sessions, audit and login throttling have typed models and an explicit code-first migration. Prices/stock/SKU are admin-supplied. Product/admin/order APIs and a protected financial-history API are implemented; product/order writes use versions, operation IDs and transactional audit. Internal order/reservation creation is atomic.
- Embedded Checkout creates Sessions with valid keys unless STRIPE_CHEKOUT_DISABLED=true. Webhook processing validates test/live mode and provider state and atomically updates orders, inventory and payment observations. Migration004 stores immutable provider parameters/API version before network calls; applied to local stage Atlas. An operator reconciliation CLI repairs associations/replays real events with cursor pagination. See [integration plan](stripe-checkout-integration.md) and [live readiness](../apps/web/docs/stripe-live-readiness.md). Scheduled reconciliation, disputes and email dispatch remain pending. Admin refund/cancellation workflows and commerce UI are implemented; see [refund work](refund-implementation.md) and [admin UI](admin-ui.md).
- Stage build and local replica-set tests pass. Local workerd can reach stage Atlas. Password hashing now uses PBKDF2-HMAC-SHA256/100,000 with a random salt to respect the deployed Workers cap; the original local 600,000 check missed that limit. Per the user, administrator accounts will be recreated/reset; legacy hashes are rejected. See [admin authentication](admin-ui.md). The initial `collMod` permission issue was resolved by the user granting `dbAdmin`; migration and rollback checks completed on stage. No remote production actions were performed. CLI confirmation failures now report `DB_CONFIRMATION_REQUIRED` explicitly.
- Commands, endpoint contracts, operational permissions, test coverage and limitations: [commerce API runbook](../apps/web/docs/commerce-api.md). Migration commands are app-local and deliberately excluded from build/deploy.

## Contact page (2026-10-21)

- `/contact` is a statically rendered, indexable support page included in the sitemap, with its own title/description/canonical and visible breadcrumbs matching BreadcrumbList data. Composition lives in `apps/web/src/_pages/contact/`; English copy is in `src/shared/config/i18n/messages/en.yaml`.
- User-supplied contact details: `luvlae.care@gmail.com`, a typical response time of 1–2 business days, operator EverMotion Parts LLC, and business mailing address 308 S Bolivar Ave, Cleveland, MS 38732, United States. These were supplied for publication, not independently verified. The page states that physical returns are not accepted and products must not be sent to the business address or fulfillment warehouse.
- The shared footer links to `/contact`; a small accessible `mailto:` envelope icon without a circular outline sits next to the copyright. Contact-page email links use the same dictionary email value. All four Helpful Links now point to implemented policy pages; no missing policy routes are linked.

## Shipping policy (2026-10-21)

- `/shipping` statically renders the user-supplied Shipping Policy, with page metadata, canonical, BreadcrumbList matching visible breadcrumbs, and a sitemap entry. Page composition: `apps/web/src/_pages/shipping/`; copy: `shippingPage` in the English YAML dictionary.
- Shipping Policy is linked from the shared footer and Contact Us Helpful Links. Both in-copy Contact Us references link to `/contact`. No development notes or status badges are displayed.
- Published policy states contiguous-US delivery only, 1–2 business days of processing, typical delivery 3–7 business days after shipping, shipping included in product cost, and emailed tracking. These are user-supplied policy statements; implementing this page does not verify or change checkout delivery restrictions, fulfillment, or email dispatch.

## Returns and cancellation policy (2026-10-21)

- `/returns` statically renders the user-supplied Returns & Refunds Policy and Cancellation Policy, with one H1, H2 refund sections and cancellation heading, and H3 cancellation subsections. Includes metadata/canonical, matching visible/schema breadcrumbs, and sitemap entry. Composition is in `apps/web/src/_pages/returns/`; English YAML copy is under `returnsPage`.
- Linked from the shared footer and both the Contact Us returns paragraph and Helpful Links. In-copy Contact Us links point to `/contact`; website links use HTTPS; the cancellation reference links to `/returns`.
- Policy states a 30-day guarantee for eligible first direct purchases, no physical returns, approved refunds processed within 5 business days, and cancellation only before fulfillment. Contact Us’s earlier return-address instructions were aligned with the supplied no-physical-returns policy. These are published user-supplied policies; automated refund/cancellation processing is not implemented by this content change.

## Terms of Service (2026-10-21)

- `/terms` statically renders the supplied Terms of Service with the supplied update date October 21, 2026, one H1, 11 numbered sections, metadata/canonical, visible/schema breadcrumbs, and a sitemap entry. Composition: `apps/web/src/_pages/terms/`; English YAML: `termsPage`.
- Terms are linked in the shared footer and Contact Us Helpful Links. Related policies link to `/shipping`, `/returns`, and `/returns#cancellation-policy`; Cancellation Policy also has a direct footer link. Privacy Policy now links to `/privacy`. Website links use HTTPS and the support email uses `mailto:`.
- Published terms are user-supplied content, not independently verified legal or operational behavior. This change does not alter order acceptance, checkout consent, payment, or refund logic.

## Privacy Policy (2026-10-21)

- `/privacy` statically renders the user-supplied privacy text with its supplied update date October 20, 2026. Descriptive section headings organize the original paragraphs/lists; support-email placeholders resolve to the established `luvlae.care@gmail.com`. No development notes are displayed.
- Composition: `apps/web/src/_pages/privacy/`; English YAML: `privacyPage`. Includes page metadata/canonical, visible/schema breadcrumbs, and sitemap entry. Contact Us Helpful Links, Terms Related Policies, and the footer all link to `/privacy`. Website and Stripe privacy links use HTTPS; support links use `mailto:`.
- Policy copy is user-supplied, not an independent audit of privacy practices. This content change does not enable analytics, advertising, marketing subscriptions, cookie consent, or privacy-request automation.

## Header navigation — 2026-11-15

The default and localized root layouts render `SiteHeader` once. The announcement uses the current pathname to appear above the header on the homepage. SiteHeader product links use `?offer=best-value`, resolved client-side against the current PDP catalog highlight (fallback: standard). Product view analytics resolves the same alias to the real offer ID and price. The header does not fetch catalog data, preserving existing page caching. HeaderLink uses `usePathname` and `aria-current` for desktop and mobile active navigation, independently of offer query strings.

## Homepage section motion — 2026-11-15

`_pages/home/ui/HomeMotion` keeps the main landmark and SSR children, then observes its direct section/aside children for one-time opacity fades. A child-list MutationObserver also registers sections inserted later by streamed rendering/hydration; a WeakSet prevents duplicate registration. The promo retains its existing load animation and is excluded from observer hiding to preserve its LCP path. Below-fold sections fade on entry; keyboard focus reveals its section immediately. No JavaScript/IntersectionObserver and reduced-motion visitors retain visible content. Existing nested Reveal details remain. PurchaseOffers also wraps its own content container in Reveal so the heading, cards and policies animate together on viewport entry. The effect changes opacity only, without layout movement or additional dependencies.
