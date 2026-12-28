// ─────────────────────────────────────────────────────────────────────────────
//  app/newsletter/pantry-checklist/page.tsx
//  Free printable lead magnet for newsletter subscribers (linked from the
//  double opt-in confirm page). Not indexed. Print / "Save as PDF" = 2 A4 pages.
//  TODO(Huy): add your own lines to HUY_NOTES — real experience only
//  (which items you struggled to find, your Asia shop, a family tip).
// ─────────────────────────────────────────────────────────────────────────────

import type { Metadata } from 'next';
import Link from 'next/link';
import PrintButton from './PrintButton';

export const metadata: Metadata = {
    title: 'The Vietnamese Pantry Checklist for Germany',
    robots: { index: false, follow: true },
};

const sans = { fontFamily: "'DM Sans', sans-serif" } as const;
const serif = { fontFamily: "'Playfair Display', Georgia, serif" } as const;

const ITEMS: [string, string, string, string][] = [
    ['Fish sauce (nước mắm)', 'Salt and savoury depth in almost every dish', 'Asia shop; Asia shelf at some REWE / Edeka', 'Light soy sauce + a pinch of salt (marinades only)'],
    ['Jasmine rice', 'Everyday rice', 'REWE, Lidl, Aldi, Kaufland', 'Basmati (less sticky)'],
    ['Flat rice noodles (bánh phở)', 'Phở', 'Asia shop; Asia shelf at REWE / Kaufland', 'Any flat Reisbandnudeln'],
    ['Rice vermicelli (bún)', 'Bún chả, spring rolls, salads', 'Asia shop; Kaufland', 'Thin Reisnudeln'],
    ['Rice paper (bánh tráng)', 'Fresh spring rolls', 'Asia shop; Asia shelf at REWE', '—'],
    ['Star anise, cinnamon, cloves', 'Phở broth', 'Spice aisle: Sternanis, Zimtstange, Gewürznelken', '—'],
    ['Sugar, white and brown', 'Caramel sauce, balance', 'Every supermarket', 'Honey in marinades'],
    ['Garlic and shallots', 'The base of almost everything', 'Every supermarket (Schalotten)', 'Red onion for shallot'],
    ['Lemongrass (sả)', 'Grilled pork, soups', 'Asia shop, fresh or frozen; some REWE / Edeka', 'Frozen chopped lemongrass'],
    ['Fresh chilli', 'Heat', 'Every supermarket', 'Chilli flakes'],
    ['Limes', 'Dipping sauce, phở', 'Every supermarket (Limetten)', 'Lemon, but use less'],
    ['Coriander, mint, Thai basil', 'The herb plate', 'Coriander and mint: supermarket. Thai basil: Asia shop', 'Normal basil + extra mint'],
    ['Spring onion', 'Garnish, scallion oil', 'Every supermarket (Frühlingszwiebeln)', 'Chives (Schnittlauch)'],
    ['Neutral oil', 'Frying', 'Sunflower or rapeseed oil, every supermarket', '—'],
    ['Roasted peanuts, unsalted', 'Toppings and sauces', 'Every supermarket', 'Cashews'],
];

const FIRST_RECIPES: [string, string, string][] = [
    ['Fresh spring rolls (gỏi cuốn)', '/recipes/fresh-spring-rolls', 'No cooking skills needed. A good first try with rice paper.'],
    ['Grilled lemongrass pork', '/recipes/grilled-lemongrass-pork', 'Fish sauce, lemongrass, sugar, garlic: the pantry at work.'],
    ['Phở bò (weekend project)', '/recipes/pho-bo', 'The spices, the noodles and a big pot. Worth one Saturday.'],
];

// Huy's own lines go here (real experience only). Empty = section hidden.
const HUY_NOTES: string[] = [];

const SITE = 'flavor-nest-vietnam.vercel.app';

export default function PantryChecklistPage() {
    return (
        <main className="px-5 pb-16 pt-28 print:p-0" style={{ background: '#F5EDE3', minHeight: '100vh', ...sans, color: '#2D1A0E' }}>
            <style>{`
                @media print {
                    @page { size: A4; margin: 12mm; }
                    body { background: #fff !important; }
                    header, footer, nav { display: none !important; }
                    .fn-table { font-size: 13.5px !important; line-height: 1.3; }
                    .fn-table td, .fn-table th { padding: 3px 5px !important; }
                    .fn-sheet h1 { font-size: 26px !important; }
                    main { background: #fff !important; padding: 0 !important; }
                    .fn-sheet { box-shadow: none !important; border: none !important; padding: 0 !important; margin: 0 !important; }
                    .fn-break { break-before: page; }
                    a { color: #2D1A0E !important; text-decoration: none !important; }
                }
            `}</style>

            <div className="mx-auto max-w-[860px]">
                <div className="print:hidden mb-6 flex flex-wrap items-center justify-between gap-4">
                    <p style={{ fontSize: 15, color: 'rgba(75,46,26,0.75)', margin: 0, maxWidth: 520 }}>Thanks for subscribing. Here is your checklist: print it, or save it as a PDF for your phone.</p>
                    <PrintButton />
                </div>

                {/* ── Page 1 ── */}
                <section className="fn-sheet rounded-[24px] bg-white p-6 sm:p-10" style={{ boxShadow: '0 24px 60px -30px rgba(45,26,14,0.45)' }}>
                    <p style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.16em', color: '#D97706', textTransform: 'uppercase', margin: '0 0 8px' }}>FlavorNest Vietnam · Free checklist</p>
                    <h1 style={{ ...serif, fontSize: 'clamp(1.8rem, 4.5vw, 2.5rem)', fontWeight: 700, lineHeight: 1.1, margin: '0 0 8px' }}>The Vietnamese Pantry Checklist for Germany</h1>
                    <p style={{ fontSize: 16, lineHeight: 1.6, color: '#4B2E1A', margin: '0 0 22px' }}>
                        15 things that let you cook real Vietnamese food from a German supermarket, where to find them, and what to use if you can&apos;t.
                    </p>

                    <div className="overflow-x-auto">
                        <table className="fn-table w-full min-w-[640px] border-collapse text-left print:min-w-0" style={{ fontSize: 13.5 }}>
                            <thead>
                                <tr style={{ background: '#FEF3E2', color: '#4B2E1A' }}>
                                    <th className="w-8 px-2 py-2"><span className="sr-only">Got it</span></th>
                                    <th className="px-2 py-2 font-bold">Item</th>
                                    <th className="px-2 py-2 font-bold">Why</th>
                                    <th className="px-2 py-2 font-bold">Where in Germany</th>
                                    <th className="px-2 py-2 font-bold">If you can&apos;t find it</th>
                                </tr>
                            </thead>
                            <tbody>
                                {ITEMS.map(([item, why, where, swap]) => (
                                    <tr key={item} style={{ borderTop: '1px solid rgba(75,46,26,0.12)', breakInside: 'avoid' }}>
                                        <td className="px-2 py-2 align-top"><span aria-hidden className="inline-block h-4 w-4 rounded" style={{ border: '1.5px solid #B45309' }} /></td>
                                        <td className="px-2 py-2 align-top font-semibold">{item}</td>
                                        <td className="px-2 py-2 align-top" style={{ color: '#4B2E1A' }}>{why}</td>
                                        <td className="px-2 py-2 align-top">{where}</td>
                                        <td className="px-2 py-2 align-top" style={{ color: '#6B5544' }}>{swap}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* ── Page 2 ── */}
                <section className="fn-sheet fn-break mt-6 rounded-[24px] bg-white p-6 sm:p-10" style={{ boxShadow: '0 24px 60px -30px rgba(45,26,14,0.45)' }}>
                    <h2 style={{ ...serif, fontSize: '1.6rem', fontWeight: 700, margin: '0 0 14px' }}>Your shopping plan</h2>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 print:grid-cols-2">
                        <div className="rounded-2xl p-5" style={{ background: '#FFFBF3', border: '1px dashed rgba(217,119,6,0.45)' }}>
                            <h3 style={{ ...serif, fontSize: '1.15rem', fontWeight: 700, margin: '0 0 6px' }}>🛒 One Asia-shop trip (lasts months)</h3>
                            <p style={{ fontSize: 14.5, lineHeight: 1.6, margin: 0 }}>Fish sauce, rice paper, flat rice noodles, vermicelli, frozen lemongrass, and Thai basil if it is fresh that day.</p>
                        </div>
                        <div className="rounded-2xl p-5" style={{ background: '#FFFBF3', border: '1px dashed rgba(217,119,6,0.45)' }}>
                            <h3 style={{ ...serif, fontSize: '1.15rem', fontWeight: 700, margin: '0 0 6px' }}>🥬 Weekly supermarket run</h3>
                            <p style={{ fontSize: 14.5, lineHeight: 1.6, margin: 0 }}>Herbs, limes, chillies, spring onions, and the meat or tofu for the week.</p>
                        </div>
                    </div>

                    <h2 style={{ ...serif, fontSize: '1.6rem', fontWeight: 700, margin: '28px 0 12px' }}>Cook these three first</h2>
                    <ol className="m-0 list-none p-0">
                        {FIRST_RECIPES.map(([t, href, why], i) => (
                            <li key={href} className="mb-3 flex gap-3">
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold text-white" style={{ background: '#D97706' }}>{i + 1}</span>
                                <div>
                                    <Link href={href} style={{ ...serif, fontSize: '1.08rem', fontWeight: 700, color: '#2D1A0E' }}>{t}</Link>
                                    <span className="hidden print:inline" style={{ fontSize: 12, color: '#6B5544' }}> · {SITE}{href}</span>
                                    <p style={{ fontSize: 14.5, lineHeight: 1.55, color: '#4B2E1A', margin: '2px 0 0' }}>{why}</p>
                                </div>
                            </li>
                        ))}
                    </ol>

                    <h2 style={{ ...serif, fontSize: '1.6rem', fontWeight: 700, margin: '28px 0 12px' }}>Keep it fresh</h2>
                    <ul className="m-0 list-none p-0" style={{ fontSize: 14.5, lineHeight: 1.6 }}>
                        <li className="mb-2">🐟 <strong>Fish sauce:</strong> cool, dark cupboard. It slowly darkens over time; that is normal.</li>
                        <li className="mb-2">🌿 <strong>Herbs:</strong> wrap in damp kitchen paper and keep in a box in the fridge.</li>
                        <li className="mb-2">🍋 <strong>Lemongrass:</strong> freeze whole stalks and slice straight from the freezer.</li>
                    </ul>

                    {HUY_NOTES.length > 0 && (
                        <div className="mt-6 rounded-2xl p-5" style={{ background: '#F5EDE3' }}>
                            <h3 style={{ ...serif, fontSize: '1.15rem', fontWeight: 700, margin: '0 0 6px' }}>From my kitchen</h3>
                            {HUY_NOTES.map(n => <p key={n} style={{ fontSize: 14.5, lineHeight: 1.6, margin: '0 0 6px' }}>{n}</p>)}
                        </div>
                    )}

                    <p style={{ fontSize: 13, color: '#6B5544', margin: '26px 0 0', borderTop: '1px solid rgba(75,46,26,0.12)', paddingTop: 12 }}>
                        From Huy at FlavorNest Vietnam: real Vietnamese food, from your supermarket. Shop ranges differ by branch; check your local store. More: {SITE}/stories/where-to-buy-vietnamese-ingredients-germany
                    </p>
                </section>
            </div>
        </main>
    );
}
