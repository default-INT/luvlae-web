# Mobile homepage visual audit

**Status** — The mobile updates were reviewed in local Chrome at 390 × 844. The remaining composition differences are recorded below. See the [homepage redesign plan](home-redesign-plan.md).

Luna Light compared the local homepage at 390 × 844 CSS pixels with the original mockup dated December 28, 2026 (1159 × 11808 pixels, attachment `codex-clipboard-b0d0470a-6f9c-4693-be3a-bb8b1115a77b.png`). All 18 images loaded. The audit relied on visual inspection without an automated overlay. Exact font sizes and spacing were not measured. The repository does not contain a full-page screenshot of the current implementation.

## Visual discrepancies and required changes

P1 indicates major differences in composition, P2 covers differences within individual elements, and P3 covers minor details. The section order matches the mockup.

| Section | Priority | Observation | Required changes and checks at 390 px |
|---|---|---|---|
| Hero | P1 | The model appears larger, with a different pose and crop. The headline is narrower, smaller, and lower. | Use the original photo or the closest available match. Scale the model down and keep the packaging visible on the right. Move the left-aligned headline up and enlarge it to span three lines, “A little patch.” / “A simpler” / “routine.” Keep the underline, rating, badge, and card visible without overlap. |
| Your patch in real life | P1 | The heading fits on one line. | Increase the font size and constrain the text width so the heading wraps as “Your patch in” / “real life”. |
| First slide | P2 | The slide uses a different close-up and the caption “Peel a patch”. | Use a wider shot showing the patch being peeled off its backing. Change the caption to “Peel & apply”. Keep the edge of the next slide visible. |
| View Product and policy strip | P3 | The button and strip elements are more compact, and the icons differ. | Compare the button height and spacing with the mockup scaled to the same width. Match the truck and shield outlines more closely. Keep the divider and ensure the footnote remains legible. |
| Product benefits | P1 | All three benefits use the same checkmark. | Use distinct outline icons — a sparkle for Easy to apply, an eye for Discreet design, and a bag for Travel-friendly. |
| Gallery | P2 | The packaging appears larger, with less space around it. | Reduce the main image size within the gallery. Keep the vertical thumbnail column on the right. |
| So many everyday stories | P1 | The photo differs and the face is cropped more tightly. | Choose a portrait with the packaging that matches the mockup. Use a wider crop that keeps both the face and the product visible. |
| Stories — text | P2 | The heading is smaller, and an additional disclosure appears below the section. | Enlarge the heading and check the underline and spacing. Retain the disclosure that the examples are illustrative and allow room for it in the layout. |
| Still curious? | P1 | The banner shows a close-up of an arm where the mockup shows a wider view of a woman. | Choose a wide shot with a woman on the left applying a patch to her shoulder. Keep the light blue background and two-column navigation. Add the owner-confirmed “Developed in the USA” badge on the right. |
| Your routine. Your words. | P1 | The heading lacks prominence relative to the cards. | Enlarge the heading. Keep the two lines and second-line underline already defined in the component. Preserve the card width and keep the edge of the next card visible. |
| Final CTA | P1 | The model and crop differ. The smaller heading fits on one line. | Choose a landscape photo of a woman wearing light blue with the patch visible. Enlarge the heading so it wraps as “Ready to make it” / “your ritual?” Check the image proportions and the gap between the image and the rating. |

## Implementation context

The audit table records the visual scope for this pass. Use the reference mockup at the same width as the browser capture when reviewing the implementation. The audit established relative differences. Assess font sizes, crops, and gaps at 390 px, then confirm they scale to smaller and wider screens.

| Area | Current implementation and change boundary |
|---|---|
| Hero, routine, stories, guide, reviews heading, final CTA | The hero markup, images, styles, and animation live in [HomeHero](../apps/web/src/_pages/home/ui/HomeHero/). [HomeGuides](../apps/web/src/_pages/home/ui/HomeGuides/) owns “Still curious?”, its navigation links and the repeat purchase form. It uses Reveal for scroll entry. [HomePage](../apps/web/src/_pages/home/ui/HomePage/) composes the sections. Keep the product identifier in the H1. The reviews heading already has an explicit break and underline. |
| Routine slide copy and replacement image descriptions | Edit `home.redesign` in [en.yaml](../apps/web/src/shared/config/i18n/messages/en.yaml). Update the first slide caption to “Peel & apply” and make sure its alt text describes the chosen image. Check alt text and reserved dimensions for every replacement image. |
| Purchase benefits and gallery | The benefits are in [HomePurchaseSection](../apps/web/src/_pages/home/ui/HomePurchase/HomePurchaseSection/HomePurchaseSection.tsx). Use the three distinct outlines from the audit and keep their adjacent text labels. Adjust image sizing in the [ProductGallery Home variant](../apps/web/src/widgets/ProductGallery/styles.module.scss), keeping the Product variant and thumbnail interactions intact. |
| View Product and policy strip | Adjust the first button in the Home page styles if needed. The icons and terms are in [HomePolicyLinks](../apps/web/src/_pages/home/ui/HomePolicyLinks/HomePolicyLinks.tsx). Scope spacing and icon adjustments to the top strip. |
| Carousel layout | Keep the shared [StoriesCarousel](../apps/web/src/_pages/home/ui/StoriesCarousel/StoriesCarousel.tsx) controls and accessibility behavior. Verify the next-card edge in the routine and reviews carousels after the layout changes. |

Start with the P1 composition changes. The hero currently uses a WebP derived from the existing model cutout. The first routine slide and Still curious banner use frames from the existing product video. The stories use repository lifestyle photos, and the final CTA uses an existing landscape photo. Check for the mockup originals and their usage rights before replacing these images. Where a cleared original is unavailable, use the closest cleared asset and record the substitution in the acceptance results.

Apply the P2 image sizing and typography adjustments next, then compare the P3 button and policy details. Keep the existing section order, shared pack selection, catalog-backed prices, and cart behavior. Treat the reviews and film links as regression checks. Preserve the story disclosure and the separate pre-release evidence check for published metrics.

### Images used in the local implementation

- The first routine slide and Still curious banner use frames extracted from the existing product film at 11.55 s and 8.28 s, respectively. The banner uses the wider shot with the model on the left. The first slide still uses the film's close-up sequence.
- The hero keeps the existing model cutout at a smaller mobile scale. Stories use the existing portraits in a taller image area that shows more of each photo. The final CTA keeps the existing landscape photo of the model in blue. The exact mockup photos were unavailable in the repository.

## Elements to preserve

- The announcement bar, header, dark brand strip, pack selector, total, guarantees, and video section closely match the mockup. No specific changes are needed for these elements.
- The second purchase button follows the main pack selection. With 2-Pack selected, both buttons show $29.99 in the test catalog. Do not hardcode the 1-Pack at $19.99 shown in the mockup.
- Preserve the [agreed navigation](home-redesign-plan.md#agreed-navigation). Keep the footer beyond the portion shown in the mockup. The Next.js indicator appears only in development.
- Retain the pre-release check of published metrics described in the [product notes](products/luvlae-berberine-patches.md).

## Acceptance checks after future changes

- [ ] Verify the availability and usage rights of the original photos for the hero, first slide, Stories, Still curious, and final CTA. Record which sections still use substitute images.
- [x] At 390 × 844, scroll through the page, wait for the media to load, and capture a full-page screenshot. Scale the mockup and screenshot to the same width. Align each section at its top edge and compare line breaks, image scale, and spacing.
- [ ] At widths of 320, 390, and 430 px, check for clipped text, overlapping elements, and horizontal page scrolling. Confirm that buttons remain accessible and carousels respond to swipes.
- [ ] Check carousel keyboard controls, visible focus, and reduced motion. At 768 and 1440 px, check the desktop layout and confirm the Product gallery retains its existing appearance and controls.
- [x] Verify View Product, both reviews destinations, the film link, and the final Choose Your Pack anchor. Change the selected pack and confirm both purchase buttons show its price and add one selected pack to the cart.

## Local visual review at 390 px

The review below predates the approved mobile hero replacement. At widths up to 640 px, Home uses the transparent 1800 × 900 WebP at `public/images/main/luvlae-home-model-mobile.webp`. The new source includes both arms and places the model farther left within the image. The mobile offset accounts for the new transparent margins. Manual visual review is pending.

- The hero, routine, reviews, and final CTA headings wrap as specified. The carousel shows the edge of the next card. The benefits use three distinct icons, the gallery keeps its right-hand thumbnail column, and the document stays within the 390 px viewport.
- The hero model sits lower than in the mockup and the top of her head is cropped. The first routine card starts lower and its peel frame is farther away. Stories and the final CTA still use different portraits. The Still curious banner shows the seated model and packaging without the shoulder application shown in the mockup.
- In the local test catalog, both purchase buttons followed the 1-, 2-, and 3-Pack selection. Each button added one 2-Pack at $29.99. The 2-Pack with a valid offer UUID persisted after reload. Product opened without offer parameters, the reviews and stories links reached their destinations, and the film, shipping, and returns pages opened. Choose Your Pack scrolled to `#purchase`. The test ended at the cart.

## Mobile hero follow-up

The attached first-screen mockup supersedes the earlier hero composition notes above. At widths up to 640 px, the announcement and Home header are shorter, the model and packaging are larger and higher, and the headline has three lines with one curved underline that draws from left to right on load. On load the photo and sales badge fade in sequentially, the three headline lines enter from top to bottom, the underline draws, and the review card fades in. All elements appear immediately with reduced motion enabled. The existing mobile cutout is still used. The product name remains available in the H1 for assistive technology. The linked rating, illustrated sales badge, and review card sit above the photo. The compact cart hides its visible zero count and keeps its 44 px button height and accessible count.

Chrome checks at 320, 390, and 430 px confirmed three headline lines and no horizontal page overflow.

## Routine section follow-up

The homepage keeps the hero entrance on load. Below the hero, [Reveal](../apps/web/src/shared/ui/Reveal/Reveal.tsx) renders visible server markup and the [scroll animation script](../apps/web/public/scripts/reveal-on-scroll.js) observes each marked section independently of React hydration, including streamed content. A section animates once as it enters the viewport. Reduced-motion users see the content immediately, and keyboard focus reveals pending content immediately.

[HomeRoutine](../apps/web/src/_pages/home/ui/HomeRoutine/) owns the routine slides. StoriesCarousel transitions the active indicator color and width when the active slide changes. The first View Product CTA follows the routine in [HomePage](../apps/web/src/_pages/home/ui/HomePage/). At widths up to 640 px, it sticks to the bottom of the viewport only while its normal position below the routine is off screen. Both Home routes use viewport-fit=cover. A zero-width sticky grid centers the full-width CTA to avoid Safari sampling a wide sticky bar. CSS reserves the bottom safe-area inset plus 0.75rem without scroll listeners. Once the button reaches its normal position, it scrolls with the page. It links directly to the product page. The shared Reveal animation respects reduced motion, and the CTA uses [ArrowUpRightIcon](../apps/web/src/shared/ui/ArrowUpRightIcon/).

StoriesCarousel renders its track and pagination on the server. [The homepage carousel script](../apps/web/public/scripts/stories-carousel.js) handles scrolling, pagination, and keyboard navigation independently of React hydration. It selects the slide closest to the scroll-snap start.

[HomeStories](../apps/web/src/_pages/home/ui/HomeStories/) owns the Stories section. When the heading enters view, its two parts animate in sequence and the curved underline draws under “everyday stories.” Hero and Stories share the stroke and animation keyframes. Reduced motion keeps the heading and underline visible immediately.

The Still curious banner now uses the approved generated photo ([WebP](../apps/web/public/images/main/luvlae-still-curious-banner.webp)) of a woman applying a patch against a light blue background. The owner confirmed US development and approved the [WebP badge](../apps/web/public/images/main/still-curious-origin-badge.webp), which is positioned over the right side of the banner.

[HomeReviews](../apps/web/src/_pages/home/ui/HomeReviews/) owns the homepage reviews section and shares the scroll-triggered heading sequence with HomeStories and the curved stroke with HomeHero.

[HomeRitual](../apps/web/src/_pages/home/ui/HomeRitual/) owns the final CTA and uses the same scroll-triggered heading sequence and curved underline as HomeReviews. It displays the approved [generated portrait](../apps/web/public/images/main/luvlae-home-ritual.webp).

HomeRoutine uses a compact layout and the three supplied WebP photos showing a patch being peeled, a patch on an upper arm, and the box and patch sheet in a handbag. The homepage purchase gallery uses five supplied WebP graphics in the Home layout. The box and patch sheet opens first, followed by daily wear, application steps, everyday activities, and the calendar graphic.
