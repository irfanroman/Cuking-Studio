# Hero masking correction

final result: passed

## Reference and comparison

Reference: C:/Users/PAVILION/AppData/Local/Temp/codex-clipboard-409e718d-4cc3-4358-be5f-755c1aefa5fb.jpg (1600 × 786).
Implementation: docs/hero-redesign/desktop-corrected.jpg, captured at 1600 × 786 CSS viewport; source and implementation shown together in the same browser-tool response. Browser screenshot surface has a scrollbar gutter and display scaling; proportions were compared visually, not by exact pixel subtraction.
Mobile evidence: docs/hero-redesign/mobile-corrected.jpg at 390 × 844 CSS viewport.
State: top of page, intro finished, About closed.

## Earlier failures and corrections

- P1: An opaque black rectangle in an alpha mask revealed the whole photograph. Alpha masks use opacity, not black/white luminance. Replaced this with a shared letterform clipPath.
- P1: The photograph's black sky erased the charcoal fill. Added a building silhouette clip inside the text clip, leaving #262626 visible around the architecture.
- P1: A charcoal text overlay hid or dimmed the photograph. Moved the solid charcoal text underneath the image.
- P2: The photograph was cropped differently from its silhouette. Both now use the same 1440 × 760 coordinates and stretch consistently with the SVG.
- P2: Foreground emergence was absent. Added a separate registered building layer with an explicit luminance fade, limited to the upper part of the composition.
- Restored data-hero-type so the existing vertical entrance animation targets a real element.

Post-fix source/implementation comparison confirms readable CUKING, solid charcoal outside the building, correctly clipped lower photo, restrained upper overlap, and centered white STUDIO. The thin rule sits above the metadata, per the user's follow-up request.

## Fidelity surfaces

Typography: Anton is the previously accepted temporary locally hosted fallback. A licensed Druk Condensed Super file is still unavailable. Single shared glyph definition spans 95.6% of the SVG width. STUDIO. uses Inter.
Layout: header plus hero ends exactly at viewport bottom (786px desktop, 844px mobile); metadata subordinate at bottom. Screenshot reference has slightly different vertical padding; this is minor polish.
Colors: #080808 background, #262626 text, #F5F5F5 foreground, #A0A0A0 supporting labels.
Image: existing generated architectural asset reused, sharp local WebP, no newly generated replacement. Nested silhouette/text clips and a separate upper emergence layer.
Content: CUKING STUDIO., all requested labels, five existing navigation destinations.

## Verification

- Browser-rendered desktop and mobile inspected after intro completion.
- No horizontal overflow at 1600px or 390px.
- Browser warnings/errors query returned none.
- Existing GSAP matchMedia excludes animation when reduced motion is requested. No OS preference was changed.
- Other sections and form unchanged by this correction.
- Production build checked separately after final changes.

No unresolved P0/P1/P2 issue against the supplied screenshot with the disclosed temporary font. Druk replacement remains a font-asset dependency, not a claim of exact Druk fidelity.
