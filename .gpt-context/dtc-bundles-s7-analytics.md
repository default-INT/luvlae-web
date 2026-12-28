# DTC bundles — S7 Home offer-list analytics

Home's general View Product buttons (promo, hero and lower CTA) use `?offer=best-value`. Each offer card uses its own `?offer=<offerId>` and labels the action “Select <pack>”.

`PurchaseOffers` keeps server-rendered cards and adds a small client wrapper. IntersectionObserver records only cards at least 50% within the viewport. Each offer is counted once per mounted list; the seen set survives effect recreation. Newly visible cards may produce separate batches, retaining their original Home positions. Only offer-card links produce `select_item`; selection does not add to cart.

The product mapper uses `home_purchase_offers` as stable list ID, zero-based displayed index, SKU as item_id, stable offerId as item_variant, and USD pack price/quantity=1. The list adapter has a separate contract with no aggregate financial value for alternative offers. The explicit allowlist excludes arbitrary fields and uses existing page URL/referrer sanitization. Existing canonical-origin, production and GA-ID gating is retained. No external GA calls were made in development.

`tests/offer-list-analytics.test.ts` covers list/selected fields, stable positions, no aggregate value, query/PII-field exclusion, stage/origin/missing-GA gates, real intersection thresholds, per-offer deduplication and observer cleanup/effect recreation. PDP view_item maps the resolved initial offer to stable ID and set price; cart add/remove/view events pass the selected offer ID even when the cart snapshot also contains the standard catalog option. Regressions cover invalid query fallback and pack event amounts. Independent medium review PASS after these corrections. Final full suite202/202, ESLint/typegen/tsc and stage build PASS; see the execution ledger for runtime limitations.

The stale email config assertion now verifies one exact scheduled trigger in stage and the same schedule plus the exact production fetch route, while retaining secret/text binding and entrypoint checks. No runtime configuration changed.

## Home redesign — December 2026

The Home pack selector replaces the linked offer cards. Its native radio group uses a local selection shared by the primary purchase form and the repeated CTA. The selection starts at the configured highlight, or standard if it occupies a Home slot and there is no highlight. With neither, shoppers choose from the configured slots. Empty slots yield a product link. A sold-out highlighted offer remains selected and cannot be purchased. Pack savings compare the configured prices in cents, using the standard box as the baseline. Both purchase buttons submit one selected pack to the cart store.

The same list and positions feed the 50% visibility observer. A user changing the selected radio emits `select_item`. Initial rendering and the repeated add-to-cart button do not emit a selection event. Cart analytics still come from the cart store. The product page retains its query-driven selection and browser history.
