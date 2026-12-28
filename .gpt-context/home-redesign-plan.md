# Homepage redesign and reviews page

[Mobile visual discrepancies and acceptance criteria](home-mobile-visual-audit.md)

This implementation plan follows the December 28, 2026 mobile mockup. A checked box indicates that the work was completed and verified. Paths below are relative to `apps/web`. See [navigation and SEO](seo-requirements.md), [architecture](architecture.md), [FSD](fsd-rules.md), [analytics](dtc-bundles-s7-analytics.md), and [product data](products/luvlae-berberine-patches.md).

## Agreed navigation

| Action | Destination |
|---|---|
| First View Product | `/products/berberine-patches` without query parameters |
| Read All Reviews | `/reviews` |
| Explore more stories | `/reviews#routine-stories` |

Customer Reviews, Read Customer Reviews, and the linked ratings also lead to `/reviews`. The final Choose Your Pack links to `#purchase` on Home. Keep the link to the dedicated film page.

The default and localized root layouts share the compact `SiteHeader`. The announcement appears above it on the homepage. Buttons and interactive controls use the shared `--color-accent` token from `globals.css`, with distinct styling for destructive actions and a light pink outline on dark surfaces. New embedded Stripe sessions use the matching button color in their persisted create parameters.

## Implementation stages and acceptance criteria

### 0. Preparation

- [ ] Capture baseline screenshots of Home, Product, and the cart. Compare the hero, gallery, application, and story photos, the film poster, and the final photo with the mockup. List missing originals, captions, and usage rights. Use original assets or approved substitutes for publication.
- [ ] Confirm the reviews URL, repeated purchase behavior, and desktop layout before release. The mockup shows 2-Pack as the primary selection and 1-Pack at the repeated CTA. Use one shared selection by default. If a fixed 1-Pack is required, show its own price and add the `standard` offer while keeping the main selection.
- [ ] Verify the evidence for the rating, review count, sales figures, and quotes. Distinguish buyers from units sold. Publish supported claims and label illustrative material accurately. Check the terms against `/shipping` and `/returns`.

#### Asset and content review

- The pre-redesign Home was compared with the mockup using a local screenshot at 390 px. Separate baseline screenshots for Product and the cart were not captured.
- The hero uses the existing model cutout from `public/images/luvlae-promo-woman-patches-cutout.png`. Application stills and the new Home poster come from `public/video/product-video.mp4`. The photo stories and final photo use assets in `public/images`. The Home gallery uses existing packaging images and application stills. The stills and derived WebP files come from those source assets.
- Originals for the final photo and banner in the mockup were not found in the repository. The current implementation uses an existing photo and an application still. Publication rights for the missing originals and any relationship between the photos and the review authors remain unverified. The three Home stories use supplied texts with a disclosure about the illustrations. The reviews page also labels generated examples.
- The Home rating and review count come from the shared dictionary. The sales badge uses the existing units-sold figure. The provenance and calculation of these figures remain independently unverified and require a pre-release check. The owner approved “(Upgraded GLP-1)” as the subtitle of the Home purchase heading. The owner confirmed that the product was developed in the USA, and the Still curious banner displays the origin badge. Home omits the buyer count and the previous expert quote. The policy strip was checked against the published Shipping and Returns text.
- Both Home purchase controls share the same selection. At 760px and wider the three homepage carousels become three-column grids, the gallery sits beside the purchase form, and the guides and final section use two columns. Home shows inline navigation from 1041px. All viewport sizes use the same wide model image and animated headline. Visual acceptance is tracked separately.

### 1. Reviews page before removing the full list from Home

- [ ] Add the static route `app/(default)/reviews/page.tsx` and the `src/_pages/reviews` slice following the About Product pattern. Move the full list, `ReviewRow`, and `MoreReviews`. Keep the first five visible and the remainder expandable, with all text available in server-rendered HTML. Give distinct stories their own section so Explore more stories leads to additional content.
- [ ] Use the shared dictionary for the preview, full list, and existing Product and checkout consumers. Verify ordering, uniqueness, and attribution. Follow FSD boundaries between page slices.
- [ ] Add the H1, title, description, canonical URL, Open Graph and Twitter metadata, an entry in `app/sitemap.ts`, and `pageLastModified` once the page is ready for indexing. Preserve stage restrictions and omit `AggregateRating`.
- [ ] Update the legacy `/#reviews-heading` links in `HomePage`, `FeedbackOverview`, and `ProductPage`. Keep the `reviews` and `reviews-heading` anchors on the Home preview for external links. Check direct navigation, reload, browser Back, and both links to the reviews page and stories section.

### 2. Purchase controls and gallery

- [ ] Move `ProductGallery` from `src/_pages/product` to a shared widget with Home and Product variants. On Home, show thumbnails to the right of the preview below 760px. From 760px, the preview fills the gallery width and thumbnails sit in a row beneath it. Keep the accessible selected state and preserve Product behavior.
- [ ] Separate selection state from `PurchaseForm` rendering in `src/features/shopping-cart`. Keep `?offer=` handling and browser history in the Product adapter. Share local selection between both Home purchase controls without `router.push`. Preserve server composition and caching for `HomePage`.
- [ ] Replace the `PurchaseOffers` links with a compact `PackSelector`. Read `purchaseOffers`, currency, price, quantity, and stock from the current catalog. Display configured Home slots in order. Use `resolveOfferRequest` and `selectPurchaseOffer` to start with the highlighted pack or `standard` if it is in the slots. Otherwise, let shoppers choose a pack. Link to Product when there are no slots. Keep a sold-out pack selected.
- [ ] Show savings only when the price of individual boxes exceeds the pack price. Calculate in minor currency units. Use 2 × $19.99 − $29.99 = $9.99 as a reference case. Update the radio selection, Pack total, primary button price, and repeated CTA together.
- [ ] Use `useCart` and `add(toCartOffer(offer, selected), 1)`. Verify that `CartDrawer` opens with one pack, the correct `offerId`, and the correct total. Handle busy and pending states, purchase limits, missing prices, disabled sales, insufficient stock, and cart update errors. Keep the policy links.
- [ ] Adapt offer-list analytics to the radio group. Preserve `home_purchase_offers`, item positions, the 50% visibility threshold, and deduplication. Emit `select_item` on an explicit selection change and let the existing cart emit `add_to_cart` once. Reserve Product `view_item` for the Product page.

### 3. Upper homepage and styling

- [ ] Compose the mockup sections in `src/_pages/home/ui/HomePage`. Use the shared pink accent for CTAs and keep the blue panels, dark text, and decorative underlines scoped to Home. Verify the shared `SiteHeader` across routes, including the cart count, menu, and keyboard controls.
- [ ] Build the announcement bar, centered logo, and hero with the model on the right and the rating and card on the left. Keep one meaningful H1 that identifies the product. Remove the old promotional badges and expert quote.
- [ ] Follow the hero with Your patch in real life, including swipes, captions, and indicators. Then place View Product, the shipping and guarantee strip with its footnote, and the dark brand strip. Follow with the product name, benefits, gallery, and purchase controls from Stage 2.
- [ ] Keep copy in `src/shared/config/i18n/messages/en.yaml`. Reserve image dimensions and prioritize the main hero image. Verify readability and prevent overlap across widths from 320 to 430 px.

### 4. Lower homepage

- [ ] Update `StoriesCarousel` with photos, a pink quote area, categories, pagination, and Explore more stories. Follow it with Still curious, its banner, eight links in two columns, and the repeated purchase control. From 760px, the banner fills the left column beside the guide links and purchase control stacked on the right.
- [ ] Replace the previous featured section, `FeedbackOverview`, and full review list with Your routine. Your words., short cards, and Read All Reviews. Keep photo stories distinct from text reviews.
- [ ] Move `ProductVideo` below the reviews. Preserve [playback and the dedicated film route](home-video.md). End the page with a photo, rating, Choose Your Pack, policy terms, a reviews link, and the existing footer.
- [ ] Test all carousels for touch swipes, keyboard access, visible focus, accessible names, and reduced motion. Keep the next card partially visible within the carousel and prevent document-level horizontal scrolling.

### 5. Verification and release

- [ ] Extend the selection and cart tests, `tests/offer-list-analytics.test.ts`, and the link, sitemap, and SSR checks. Cover 1/2/3-Pack, price changes, no Best Value offer, sold-out packs, the repeated CTA, returning from the cart, and direct Product links with `?offer=`.
- [ ] From `apps/web`, run `pnpm lint`, `pnpm typecheck`, `pnpm test:server`, and `DEPLOY_ENV=stage pnpm build:vinext`. Compare Home at widths of 320, 390, 430, 768, and 1440 px. Check iOS Safari, Android Chrome, hero loading, CLS, and video playback.
- [ ] On stage, follow both purchase paths to checkout without payment. Test both reviews links and the return flow. Confirm that stage sends no live analytics. Verify Product, the shared header and footer, caching, and price updates.
- [ ] Release Home once the reviews route is ready and the commercial terms have been checked. To roll back, restore the previous Home composition and links while keeping the published reviews route available. Update project context after implementation.

Stages 1 and 2 can proceed independently, and styling can run in parallel. The lower sections depend on the reviews route and purchase controls. API, database, Stripe, and catalog price changes are outside the redesign scope.
