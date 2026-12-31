// ─────────────────────────────────────────────────────────────────────────────
//  app/recipes/page.tsx — server wrapper
//  - SEO metadata for /recipes
//  - checks at build time which recipes really have a photo in /public,
//    so the client can show those first and a clean placeholder for the rest
// ─────────────────────────────────────────────────────────────────────────────

import type { Metadata } from 'next'
import RecipesClient from './_components/RecipesClient'
import { getSiteStats } from '@/lib/site-stats'
import { recipeIndex } from '@/lib/recipe-index'

export const metadata: Metadata = {
    title: 'Vietnamese Recipes — Phở, Bánh Mì, Bún & More',
    description:
        'Browse hundreds of authentic Vietnamese recipes by dish type and region — northern phở, central bún bò Huế, southern street food — tested in a home kitchen.',
    alternates: { canonical: '/recipes' },
}

// The first cards are in the HTML (fast first paint, crawlable links); the browser loads the full
// list from /api/recipe-index (static, cached) for filters and search.
export default function RecipesPage() {
    const all = recipeIndex()
    return (
        <RecipesClient recipeCount={getSiteStats().recipes} initial={all.slice(0, 48)} total={all.length} />
    )
}
