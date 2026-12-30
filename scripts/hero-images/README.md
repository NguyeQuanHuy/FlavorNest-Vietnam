# Hero images for recipes without a photo

1. `node scripts/hero-images/find.mjs --limit 40`
   Searches Wikimedia Commons (free licences only: CC0, public domain, CC BY, CC BY-SA; no NC/ND; at least 800 px)
   and writes `candidates.json` + `review.html`. Run again to continue with the next 40 (it resumes).
2. Open `scripts/hero-images/review.html` in the browser. Pick a photo ONLY if it clearly shows this exact dish.
   Cards marked "broader search" come from a shorter query (e.g. "Bánh căn" for "Bánh căn Nha Trang"): check twice.
   Click **Download choices.json**.
3. `node scripts/hero-images/apply.mjs "$HOME\Downloads\choices.json"`
   Saves 1280 px jpg + webp at each page's heroImage path, writes the credit line to `src/data/image-credits.json`
   (shown on the photo, required by CC BY/BY-SA) and refreshes the SEO data.
4. `npm run dev`, check a few pages, then commit `public/images/recipes`, `src/data/image-credits.json`,
   `src/data/recipe-seo.generated.json`, `src/data/recipes-missing-hero.generated.json`.

`candidates.json`, `review.html`, `CREDITS.tsv` are working files: do not commit candidates/review.
