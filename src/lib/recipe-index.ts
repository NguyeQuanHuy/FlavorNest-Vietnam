// Server-only: the card index for /recipes (used by the page for the first cards and by /api/recipe-index for the rest)
import fs from 'fs'
import path from 'path'
import { isSharp } from '@/lib/image-quality'
import { getAllRecipes } from '@/data/index'
import { STORIES } from '@/data/stories-data'
import FACETS from '@/data/recipe-facets.generated.json'
import { toMinutes } from '@/lib/minutes'
import type { ContentItem } from '@/app/recipes/_components/RecipesClient'

const pub = path.join(process.cwd(), 'public')
const hasFile = (img?: string) => !!img && (img.startsWith('http') || fs.existsSync(path.join(pub, img)))
const storyHasPage = (slug: string) => fs.existsSync(path.join(process.cwd(), 'src/app/stories', slug, 'page.tsx'))
// 0 = crisp photo, 1 = small photo, 2 = no photo yet
const tierOf = (img?: string): 0 | 1 | 2 => (isSharp(img) ? 0 : hasFile(img) ? 1 : 2)

let cache: ContentItem[] | null = null

/** every card, recipes with a real photo first (stable within each tier) */
export function recipeIndex(): ContentItem[] {
    if (cache) return cache
    const facets = FACETS as Record<string, { min: number | null; easy: boolean }>
    const recipes = getAllRecipes()
    const recipeSlugs = new Set(recipes.map(r => r.slug))
    const items: ContentItem[] = recipes.map(r => ({
        slug: r.slug, title: r.title, subtitle: r.subtitle, image: r.image, region: r.region,
        difficulty: r.difficulty, time: r.time, tags: r.tags.slice(0, 3), category: r.category,
        minutes: toMinutes(r.time) ?? facets[r.slug]?.min ?? null,
        easyShop: facets[r.slug]?.easy ?? false,
        tier: tierOf(r.image),
    }))
    for (const s of STORIES) {
        if (recipeSlugs.has(s.slug) || !storyHasPage(s.slug)) continue
        items.push({
            slug: `stories/${s.slug}`, title: s.title, subtitle: s.subtitle, image: s.image, region: 'All',
            difficulty: 'Easy', time: s.readTime, tags: [s.tag, s.category], category: 'Stories',
            minutes: null, easyShop: false, tier: tierOf(s.image),
        })
    }
    cache = items.map((it, i) => ({ it, i })).sort((a, b) => a.it.tier - b.it.tier || a.i - b.i).map(x => x.it)
    return cache
}
