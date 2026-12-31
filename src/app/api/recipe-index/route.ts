import { recipeIndex } from '@/lib/recipe-index'

// Built once at build time and served from the CDN cache: the full card list for /recipes filters.
export const dynamic = 'force-static'

export function GET() {
    return Response.json(recipeIndex())
}
