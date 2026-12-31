'use client';

// "Where to buy in Germany" (automatic, from src/data/germany-ingredients.ts) + "Add to shopping list".
import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { matchGermanIngredients } from '@/data/germany-ingredients';
import { addRecipeToList } from '@/lib/shopping-list';

const SHOP_LABEL: Record<string, string> = { Supermarkt: 'Supermarket', 'Asia-Markt': 'Asian shop', Metzgerei: 'Butcher / meat counter', Fischtheke: 'Fish counter' };
const sans = { fontFamily: "'DM Sans', sans-serif" } as const;

export function AddToShoppingList({ title, slug, lines }: { title: string; slug: string; lines: { qty: string; name: string }[] }) {
    const [added, setAdded] = useState(0);
    return (
        <div style={{ margin: '4px 0 20px' }}>
            <button type="button" onClick={() => setAdded(addRecipeToList({ title, slug }, lines))}
                style={{ ...sans, width: '100%', minHeight: 44, borderRadius: 999, border: '1.5px solid #2D1A0E', background: added ? '#2D1A0E' : 'transparent', color: added ? '#fff' : '#2D1A0E', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
                {added ? `✓ ${added} items on your shopping list` : '🛒 Add to shopping list'}
            </button>
            <AnimatePresence>
                {added > 0 && (
                    <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ ...sans, fontSize: 13, textAlign: 'center', margin: '8px 0 0' }}>
                        <Link href="/shopping-list" style={{ color: '#B45309', fontWeight: 700 }}>Open shopping list →</Link> (sorted by shop, with German names)
                    </motion.p>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function GermanyShopping({ names }: { names: string[] }) {
    const rows = matchGermanIngredients(names);
    if (rows.length < 3) return null;
    return (
        <section aria-labelledby="fn-de-shop" style={{ maxWidth: 860, margin: '-16px auto 40px', padding: '0 24px' }}>
            <div style={{ background: '#fff', border: '1px solid rgba(75,46,26,0.12)', borderRadius: 16, padding: 'clamp(18px, 3vw, 28px)' }}>
                <p style={{ ...sans, color: '#B45309', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 6px' }}>🇩🇪 Shopping in Germany</p>
                <h2 id="fn-de-shop" style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.3rem, 2.6vw, 1.6rem)', fontWeight: 700, color: '#2D1A0E', margin: '0 0 14px', lineHeight: 1.2 }}>Where to buy the ingredients</h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10, gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
                    {rows.map(({ name, item }) => (
                        <li key={item.id} style={{ ...sans, border: '1px solid #F0E6DA', borderRadius: 12, padding: '12px 14px', color: '#2D1A0E' }}>
                            <p style={{ fontSize: 13, color: '#6B5544', margin: '0 0 2px' }}>{name}</p>
                            <p lang="de" style={{ fontSize: 16, fontWeight: 700, margin: '0 0 4px' }}>{item.de}</p>
                            <p style={{ fontSize: 13, margin: 0 }}><span style={{ color: '#B45309', fontWeight: 700 }}>{SHOP_LABEL[item.shop]}</span>{item.swap ? <> · {item.swap}</> : null}</p>
                        </li>
                    ))}
                </ul>
                <p style={{ ...sans, fontSize: 14, color: '#6B5544', margin: '14px 0 0' }}>
                    Shop guide: <Link href="/stories/where-to-buy-vietnamese-ingredients-germany" style={{ color: '#B45309', fontWeight: 600 }}>where to buy Vietnamese ingredients in Germany</Link> · <Link href="/stories/vietnamesische-zutaten-kaufen" hrefLang="de" style={{ color: '#B45309', fontWeight: 600 }}>auf Deutsch</Link>
                </p>
            </div>
        </section>
    );
}
