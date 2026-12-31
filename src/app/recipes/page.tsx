// ─────────────────────────────────────────────────────────────────────────────
//  app/recipes/page.tsx — server wrapper
//  - SEO metadata for /recipes
//  - checks at build time which recipes really have a photo in /public,
//    so the client can show those first and a clean placeholder for the rest
// ─────────────────────────────────────────────────────────────────────────────

import type { Metadata } from 'next'
import { Suspense } from 'react'
import fs from 'fs'
import path from 'path'
import RecipesClient from './_components/RecipesClient'
import { isSharp } from '@/lib/image-quality'
import { getAllRecipes } from '@/data/index'
import { STORIES } from '@/data/stories-data'
import { getSiteStats } from '@/lib/site-stats'
import FACETS from '@/data/recipe-facets.generated.json'
import { toMinutes } from '@/lib/minutes'
import type { ContentItem } from './_components/RecipesClient'

export const metadata: Metadata = {
    title: 'Vietnamese Recipes — Phở, Bánh Mì, Bún & More',
    description:
        'Browse hundreds of authentic Vietnamese recipes by dish type and region — northern phở, central bún bò Huế, southern street food — tested in a home kitchen.',
    alternates: { canonical: '/recipes' },
}

function slugsWithImage(): string[] {
    const pub = path.join(process.cwd(), 'public')
    const ok = (img?: string) => !!img && (img.startsWith('http') || fs.existsSync(path.join(pub, img)))
    return [
        ...getAllRecipes().filter(r => ok(r.image)).map(r => r.slug),
        ...STORIES.filter(s => ok(s.image)).map(s => `stories/${s.slug}`),
    ]
}

function slugsWithSharpImage(): string[] {
    return [
        ...getAllRecipes().filter(r => isSharp(r.image)).map(r => r.slug),
        ...STORIES.filter(s => isSharp(s.image)).map(s => `stories/${s.slug}`),
    ]
}

// Stories that have their own page, as card slugs ("stories/<slug>")
function storyPages(): string[] {
    return STORIES.filter(s => fs.existsSync(path.join(process.cwd(), 'src/app/stories', s.slug, 'page.tsx'))).map(s => `stories/${s.slug}`)
}

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\s+/g, ' ').trim()

// Card data is built here on the server, so the full recipe files never ship to the browser.
function contentItems(): ContentItem[] {
    const facets = FACETS as Record<string, { min: number | null; easy: boolean }>
    const recipes = getAllRecipes()
    const recipeSlugs = new Set(recipes.map(r => r.slug))
    const items: ContentItem[] = recipes.map(r => ({
        slug: r.slug, title: r.title, subtitle: r.subtitle, image: r.image, region: r.region,
        difficulty: r.difficulty, time: r.time, rating: '',
        tags: r.tags.slice(0, 4), category: r.category,
        search: norm([r.title, r.subtitle, ...r.tags, (r.description || '').slice(0, 160), r.category, r.region].join(' ')),
        minutes: toMinutes(r.time) ?? facets[r.slug]?.min ?? null,
        easyShop: facets[r.slug]?.easy ?? false,
    }))
    const pages = new Set(storyPages())
    for (const s of STORIES) {
        if (recipeSlugs.has(s.slug) || !pages.has(`stories/${s.slug}`)) continue
        items.push({
            slug: `stories/${s.slug}`, title: s.title, subtitle: s.subtitle, image: s.image, region: 'All',
            difficulty: 'Easy', time: s.readTime, rating: '',
            tags: [s.tag, s.category], category: 'Stories', minutes: null, easyShop: false,
            search: norm([s.title, s.subtitle, s.tag, s.category, s.excerpt.slice(0, 160)].join(' ')),
        })
    }
    return items
}

export default function RecipesPage() {
    const withImage = slugsWithImage()
    const sharpImage = slugsWithSharpImage()
    return (
        <Suspense fallback={<div className="min-h-screen" style={{ background: '#FBF8F4' }} />}>
            <RecipesClient withImage={withImage} sharpImage={sharpImage} recipeCount={getSiteStats().recipes} content={contentItems()} />
        </Suspense>
    )
}
