# Hero asset notes

The supplied visual target is `reference.svg` (360 × 205). It is a schematic CUKING composition, not a screenshot of the original UNStudio site. Its text bounds span approximately 96% of the frame. The building converges at 51% horizontally; STUDIO. is centered near the upper letter area; metadata sits below the baseline.

The implementation preserves that structure with a viewport-height adaptation and the requested photographic detail. Desktop metadata uses three columns; narrow screens retain all five navigation entries and arrange metadata into two columns. No page sections below the hero were changed.

## Typography

Anton is an explicitly temporary fallback, locally bundled through `@fontsource/anton`. Its SIL Open Font License is in `node_modules/@fontsource/anton/LICENSE`; upstream: https://github.com/google/fonts/blob/main/ofl/anton/OFL.txt . No Druk file or license was present. Druk Condensed is available from https://commercialtype.com/catalog/druk_condensed .

To replace: add a properly web-licensed WOFF2 under `public/fonts/`, declare its @font-face, replace the Anton import/preload in `HeroSection.astro`, and set `--hero-display-font` to the licensed face. Match the font weight and adjust the SVG baseline/font-size for the new font's cap height. Text width is controlled once by `textLength`; all clipping references the same letterforms.

## Architecture

`architecture-source.png` was generated for this task; it is photorealistic artwork, not a documentary photograph of a real building. The optimized production WebP is about 152 KiB. The site has no third-party image requests.

Replace `HERO_ART.image` in `src/lib/hero-art.js`. Adjust `HERO_ART.silhouette` on the 1440 × 760 coordinate system to follow the new building outline. Both the letter mask and foreground emergence layer reference the same source, dimensions, and parallax transform. The foreground opacity mask reveals the upper building and blends back into the letterforms.

## Behavior

GSAP/ScrollTrigger: vertical type and image reveals, subtle STUDIO fade, staggered navigation/metadata, 22-unit photo parallax. The existing motion matchMedia excludes users who prefer reduced motion. No scroll interception, Lenis dependency, or loading screen was added. Without JavaScript the hero and native About disclosure remain visible and operable.

About uses the existing studio description inside a native navigation disclosure, since there is no About page or section. Escape closes it and restores focus. All other navigation destinations use existing anchors, including links from project pages.
