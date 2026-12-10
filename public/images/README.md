# Client Image Assets

Replace the placeholder `.png` files in this folder with final photography and artwork. Keep the exact filenames below so no code changes are required (`src/data/site.ts` already points to these paths).

## Required Files

1. **`Umasankar S.png`** — Hero Cut-Out Portrait
   - **Recommended dimensions:** `900 × 1125 px` (4:5 portrait)
   - **Format:** Transparent PNG (`.png`) with clean background removal around the subject (chest/waist-up studio portrait works best).
   - **Notes:** Centered above the oversized `"Umasankar S"` wordmark with a bottom fade into `#0A0A0A`.

2. **`poster.png`** — About Section Editorial Poster Card
   - **Recommended dimensions:** `960 × 1200 px` (4:5 vertical)
   - **Format:** `.png` (or update `about.posterSrc` in `src/data/site.ts` if supplying `.jpg`/`.webp`).
   - **Notes:** Speaking, mentorship, or studio lifestyle photograph in warm/dark tones.

3. **`og-image.png`** — Social Sharing Open Graph Image (Optional static override)
   - **Recommended dimensions:** `1200 × 630 px`
   - **Format:** `.png`
   - **Notes:** Dynamic Open Graph generation is already active at `src/app/opengraph-image.tsx`. If you prefer a custom static banner, keep `og-image.png` updated and point `openGraph.images` in `src/app/layout.tsx` to `/images/og-image.png`.
