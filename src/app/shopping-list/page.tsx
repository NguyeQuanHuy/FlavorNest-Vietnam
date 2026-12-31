'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { readList, writeList, type ShoppingItem } from '@/lib/shopping-list';

const ORDER = ['Supermarkt', 'Metzgerei', 'Fischtheke', 'Asia-Markt', 'Other'] as const;
const LABEL: Record<string, string> = { Supermarkt: 'Supermarket (REWE, EDEKA, Lidl, Aldi…)', Metzgerei: 'Butcher / meat counter', Fischtheke: 'Fish counter', 'Asia-Markt': 'Asian shop', Other: 'Other' };
const sans = { fontFamily: "'DM Sans', sans-serif" } as const;
const serif = { fontFamily: "'Playfair Display', serif" } as const;

export default function ShoppingListPage() {
    const [items, setItems] = useState<ShoppingItem[] | null>(null);
    const [copied, setCopied] = useState(false);
    useEffect(() => {
        const load = () => setItems(readList());
        load();
        window.addEventListener('fn-shopping', load);
        return () => window.removeEventListener('fn-shopping', load);
    }, []);

    const groups = useMemo(() => ORDER.map(shop => ({ shop, list: (items ?? []).filter(i => i.shop === shop) })).filter(g => g.list.length), [items]);
    const recipes = useMemo(() => [...new Map((items ?? []).map(i => [i.recipeSlug, i.recipe])).entries()], [items]);
    const update = (next: ShoppingItem[]) => { setItems(next); writeList(next); };
    const toggle = (id: string) => update((items ?? []).map(i => (i.id === id ? { ...i, done: !i.done } : i)));
    const removeRecipe = (slug: string) => update((items ?? []).filter(i => i.recipeSlug !== slug));
    const copy = async () => {
        const text = groups.map(g => `${LABEL[g.shop]}\n${g.list.filter(i => !i.done).map(i => `- ${i.text}${i.de ? ` (${i.de})` : ''}`).join('\n')}`).join('\n\n');
        try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* not allowed */ }
    };

    return (
        <main className="mx-auto px-5 pb-20 pt-28" style={{ maxWidth: 760, color: '#2D1A0E' }}>
            <h1 style={{ ...serif, fontSize: 'clamp(2rem, 6vw, 2.8rem)', fontWeight: 700, margin: '0 0 8px' }}>Shopping list</h1>
            <p style={{ ...sans, fontSize: 16, color: '#6B5544', margin: '0 0 24px' }}>Sorted by shop, with the German name to ask for. Saved only in this browser.</p>

            {items && items.length === 0 && (
                <div className="rounded-2xl bg-white p-6" style={{ border: '1px solid rgba(75,46,26,0.12)' }}>
                    <p style={{ ...sans, fontSize: 16, margin: '0 0 12px' }}>Your list is empty. Open a recipe and tap <strong>🛒 Add to shopping list</strong>.</p>
                    <Link href="/recipes" style={{ ...sans, color: '#B45309', fontWeight: 700 }}>Browse recipes →</Link>
                </div>
            )}

            {recipes.length > 0 && (
                <div className="mb-6 flex flex-wrap gap-2">
                    {recipes.map(([slug, title]) => (
                        <span key={slug} className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5" style={{ ...sans, fontSize: 14, border: '1px solid rgba(75,46,26,0.15)' }}>
                            <Link href={`/recipes/${slug}`} style={{ color: '#2D1A0E' }}>{title}</Link>
                            <button type="button" onClick={() => removeRecipe(slug)} aria-label={`Remove ${title}`} style={{ minWidth: 28, minHeight: 28, border: 0, background: 'transparent', cursor: 'pointer', color: '#B45309', fontSize: 16 }}>×</button>
                        </span>
                    ))}
                </div>
            )}

            {groups.map(g => (
                <motion.section key={g.shop} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-5 rounded-2xl bg-white p-5" style={{ border: '1px solid rgba(75,46,26,0.12)' }}>
                    <h2 style={{ ...serif, fontSize: '1.2rem', fontWeight: 700, margin: '0 0 8px' }}>{LABEL[g.shop]}</h2>
                    {g.list.map(i => (
                        <label key={i.id} className="flex cursor-pointer items-start gap-3 py-2.5" style={{ ...sans, fontSize: 16, minHeight: 44, borderTop: '1px solid #F5EDE3', color: i.done ? '#8A7565' : '#2D1A0E', textDecoration: i.done ? 'line-through' : 'none' }}>
                            <input type="checkbox" checked={i.done} onChange={() => toggle(i.id)} style={{ width: 20, height: 20, marginTop: 2, flexShrink: 0, accentColor: '#B45309' }} />
                            <span>{i.text}{i.de && <span lang="de" style={{ color: '#B45309', fontWeight: 600 }}> · {i.de}</span>}<br /><small style={{ color: '#8A7565' }}>{i.recipe}</small></span>
                        </label>
                    ))}
                </motion.section>
            ))}

            {items && items.length > 0 && (
                <div className="flex flex-wrap gap-3">
                    <button type="button" onClick={copy} style={{ ...sans, minHeight: 44, padding: '0 20px', borderRadius: 999, border: 0, background: '#2D1A0E', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>{copied ? '✓ Copied' : 'Copy list'}</button>
                    <button type="button" onClick={() => update([])} style={{ ...sans, minHeight: 44, padding: '0 20px', borderRadius: 999, border: '1.5px solid #2D1A0E', background: 'transparent', color: '#2D1A0E', fontWeight: 700, cursor: 'pointer' }}>Clear list</button>
                </div>
            )}
        </main>
    );
}
