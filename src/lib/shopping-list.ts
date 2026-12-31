// Shopping list kept in this browser only (localStorage "fn_shopping").
import { GERMANY_INGREDIENTS, type Shop } from '@/data/germany-ingredients'

export type ShoppingItem = { id: string; text: string; recipe: string; recipeSlug: string; shop: Shop | 'Other'; de?: string; done: boolean }

const KEY = 'fn_shopping'

export function readList(): ShoppingItem[] {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] }
}

export function writeList(items: ShoppingItem[]) {
    try { localStorage.setItem(KEY, JSON.stringify(items)); window.dispatchEvent(new Event('fn-shopping')) } catch { /* private mode */ }
}

export function addRecipeToList(recipe: { title: string; slug: string }, lines: { qty: string; name: string }[]): number {
    const list = readList().filter(i => i.recipeSlug !== recipe.slug) // replace this recipe's old lines
    const added = lines.map((l, n) => {
        const g = GERMANY_INGREDIENTS.find(x => x.match.test(l.name.toLowerCase()))
        return {
            id: `${recipe.slug}-${n}`, text: `${l.qty ? l.qty + ' ' : ''}${l.name}`.trim(), recipe: recipe.title, recipeSlug: recipe.slug,
            shop: g?.shop ?? 'Other', de: g?.de, done: false,
        } as ShoppingItem
    })
    writeList([...list, ...added])
    return added.length
}
