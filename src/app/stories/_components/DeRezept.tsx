'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

// German recipe article (Rezept) with checkable ingredients, steps, shopping
// tips for Germany, FAQ and Recipe + FAQPage JSON-LD in German.

const SITE = 'https://flavor-nest-vietnam.vercel.app';
const sans = { fontFamily: 'DM Sans, sans-serif' } as const;
const serif = { fontFamily: 'Playfair Display, serif' } as const;

export type DeRezeptData = {
    path: string;              // e.g. /stories/sommerrollen-rezept
    enPath: string;            // English recipe
    kicker: string;
    title: string;             // H1 and schema name
    lead: string;
    intro: string[];
    image?: { src: string; alt: string; credit: string };
    published: string;         // ISO date
    publishedLabel: string;    // "30. Dezember 2026"
    prepMin: number;
    cookMin: number;
    servings: number;
    difficulty: string;
    keywords: string;
    groups: { title: string; items: string[] }[];
    steps: { title: string; text: string; tip?: string }[];
    shopping: { need: string; where: string }[];
    faq: { q: string; a: string }[];
    more: { t: string; h: string }[];
};

function iso(min: number) {
    const h = Math.floor(min / 60), m = min % 60;
    return `PT${h ? h + 'H' : ''}${m ? m + 'M' : ''}` || 'PT0M';
}

export default function DeRezept({ r }: { r: DeRezeptData }) {
    const total = r.prepMin + r.cookMin;
    const schema = [
        {
            '@context': 'https://schema.org',
            '@type': 'Recipe',
            inLanguage: 'de',
            name: r.title,
            description: r.lead,
            ...(r.image ? { image: [`${SITE}${r.image.src}`] } : {}),
            author: { '@type': 'Person', name: 'Quan Huy Nguyen', url: `${SITE}/about` },
            datePublished: r.published,
            prepTime: iso(r.prepMin),
            cookTime: iso(r.cookMin),
            totalTime: iso(total),
            recipeYield: `${r.servings} Portionen`,
            recipeCuisine: 'Vietnamesisch',
            keywords: r.keywords,
            recipeIngredient: r.groups.flatMap(g => g.items),
            recipeInstructions: r.steps.map(s => ({ '@type': 'HowToStep', name: s.title, text: s.text })),
        },
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            inLanguage: 'de',
            mainEntity: r.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
    ];

    return (
        <article lang="de" style={{ backgroundColor: '#FAFAF7', color: '#2D1A0E' }}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            <header className="relative flex items-end overflow-hidden" style={{ minHeight: r.image ? 'min(78vh, 680px)' : 'auto', background: 'radial-gradient(circle at 70% 30%, #6B3A1E 0%, #2D1A0E 70%)' }}>
                {r.image && <Image src={r.image.src} alt={r.image.alt} fill priority sizes="100vw" style={{ objectFit: 'cover' }} />}
                {r.image && <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(45,26,14,0.45) 0%, rgba(45,26,14,0.25) 22%, rgba(45,26,14,0.8) 58%, rgba(45,26,14,0.96) 100%)' }} />}
                <motion.div initial={{ y: 24 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="relative mx-auto w-full px-6 pb-14 pt-32 sm:pb-20" style={{ maxWidth: 1100 }}>
                    <p style={{ ...sans, color: '#F5B041', fontSize: 14, fontWeight: 700, margin: '0 0 16px' }}>{r.kicker}</p>
                    <h1 style={{ ...serif, color: '#fff', fontSize: 'clamp(2.1rem, 6vw, 4rem)', fontWeight: 700, lineHeight: 1.08, margin: '0 0 20px', maxWidth: 860 }}>{r.title}</h1>
                    <p style={{ ...sans, color: 'rgba(255,255,255,0.88)', fontSize: 'clamp(1.05rem, 2vw, 1.3rem)', lineHeight: 1.55, margin: '0 0 24px', maxWidth: 660 }}>{r.lead}</p>
                    <p style={{ ...sans, color: 'rgba(255,255,255,0.72)', fontSize: 14, margin: 0 }}>
                        Von Quan Huy Nguyen · {r.publishedLabel} · <Link href={r.enPath} hrefLang="en" style={{ color: '#F5B041' }}>Read in English</Link>
                    </p>
                </motion.div>
            </header>

            <div className="mx-auto px-6 pb-16 pt-10 sm:pt-14" style={{ maxWidth: 740 }}>
                <dl className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                        ['Vorbereitung', `${r.prepMin} Min.`],
                        ['Kochen', `${r.cookMin} Min.`],
                        ['Portionen', String(r.servings)],
                        ['Schwierigkeit', r.difficulty],
                    ].map(([k, v]) => (
                        <div key={k} className="rounded-xl bg-white p-3" style={{ border: '1px solid rgba(75,46,26,0.12)' }}>
                            <dt style={{ ...sans, fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6B5544' }}>{k}</dt>
                            <dd style={{ ...serif, fontSize: '1.2rem', fontWeight: 700, margin: '4px 0 0' }}>{v}</dd>
                        </div>
                    ))}
                </dl>

                {r.intro.map((p, i) => <P key={i} lead={i === 0}>{p}</P>)}

                <H2 id="zutaten">Zutaten</H2>
                {r.groups.map(g => <Checklist key={g.title} title={g.title} items={g.items} />)}

                <H2 id="zubereitung">Zubereitung</H2>
                <ol className="my-6 list-none p-0">
                    {r.steps.map((s, i) => (
                        <li key={s.title} className="mb-7 flex gap-4">
                            <span aria-hidden className="flex shrink-0 items-center justify-center rounded-full" style={{ ...sans, width: 36, height: 36, background: '#D97706', color: '#fff', fontWeight: 700 }}>{i + 1}</span>
                            <div>
                                <h3 style={{ ...serif, fontSize: '1.2rem', fontWeight: 700, margin: '4px 0 6px' }}>{s.title}</h3>
                                <p style={{ ...sans, fontSize: 17, lineHeight: 1.65, margin: 0 }}>{s.text}</p>
                                {s.tip && <p className="mt-3 rounded-xl p-3" style={{ ...sans, fontSize: 15, lineHeight: 1.55, background: '#FEF3E2', margin: '12px 0 0' }}><strong>Tipp:</strong> {s.tip}</p>}
                            </div>
                        </li>
                    ))}
                </ol>

                <H2 id="einkauf">Wo bekomme ich die Zutaten?</H2>
                <div className="my-6 overflow-hidden rounded-2xl bg-white" style={{ border: '1px solid rgba(75,46,26,0.12)' }}>
                    {r.shopping.map((s, i) => (
                        <div key={s.need} className="p-5" style={{ borderTop: i ? '1px solid rgba(75,46,26,0.1)' : 'none' }}>
                            <p style={{ ...sans, fontSize: 16, fontWeight: 700, margin: '0 0 4px' }}>{s.need}</p>
                            <p style={{ ...sans, fontSize: 16, lineHeight: 1.6, margin: 0 }}>{s.where}</p>
                        </div>
                    ))}
                </div>
                <P>
                    Mehr dazu: <A href="/stories/vietnamesische-zutaten-kaufen">Vietnamesische Zutaten kaufen in Deutschland</A>.
                </P>

                <H2 id="faq">Häufige Fragen</H2>
                <div className="my-6">
                    {r.faq.map(f => (
                        <div key={f.q} className="py-5" style={{ borderBottom: '1px solid rgba(75,46,26,0.14)' }}>
                            <h3 style={{ ...serif, fontSize: '1.2rem', fontWeight: 700, margin: '0 0 8px' }}>{f.q}</h3>
                            <p style={{ ...sans, fontSize: 17, lineHeight: 1.65, margin: 0 }}>{f.a}</p>
                        </div>
                    ))}
                </div>

                <H2 id="mehr">Mehr vietnamesische Rezepte</H2>
                <ul className="my-6 list-none p-0">
                    {r.more.map(l => (
                        <li key={l.h}>
                            <Link href={l.h} className="flex items-center justify-between gap-4 py-4 hover:underline" style={{ ...sans, fontSize: 17, fontWeight: 600, color: '#2D1A0E', borderBottom: '1px solid rgba(75,46,26,0.14)' }}>
                                {l.t}<span aria-hidden style={{ color: '#B45309' }}>→</span>
                            </Link>
                        </li>
                    ))}
                </ul>

                {r.image && <p style={{ ...sans, fontSize: 13, lineHeight: 1.6, color: '#6B5544', margin: '40px 0 0' }}>{r.image.credit}</p>}
                <p style={{ margin: '32px 0 0', textAlign: 'center' }}>
                    <Link href="/stories" style={{ ...sans, color: '#B45309', fontWeight: 700, fontSize: 15 }}>← Alle Geschichten</Link>
                </p>
            </div>
        </article>
    );
}

function P({ children, lead }: { children: React.ReactNode; lead?: boolean }) {
    return <p style={{ ...sans, fontSize: lead ? '1.25rem' : '1.1rem', lineHeight: lead ? 1.6 : 1.75, color: lead ? '#4B2E1A' : '#2D1A0E', margin: '0 0 22px' }}>{children}</p>;
}

function A({ href, children }: { href: string; children: React.ReactNode }) {
    return <Link href={href} style={{ color: '#B45309', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 3 }}>{children}</Link>;
}

function H2({ id, children }: { id: string; children: React.ReactNode }) {
    return <h2 id={id} style={{ ...serif, fontSize: 'clamp(1.6rem, 4vw, 2.1rem)', fontWeight: 700, lineHeight: 1.2, margin: '56px 0 18px', scrollMarginTop: 112 }}>{children}</h2>;
}

function Checklist({ title, items }: { title: string; items: string[] }) {
    const [done, setDone] = useState<string[]>([]);
    const toggle = (i: string) => setDone(d => (d.includes(i) ? d.filter(x => x !== i) : [...d, i]));
    return (
        <section className="my-6 rounded-2xl bg-white p-5 sm:p-6" style={{ border: '1px solid rgba(75,46,26,0.12)' }}>
            <div className="mb-2 flex items-baseline justify-between gap-4">
                <h3 style={{ ...serif, fontSize: '1.2rem', fontWeight: 700, margin: 0 }}>{title}</h3>
                <span aria-live="polite" style={{ ...sans, fontSize: 14, color: '#6B5544', whiteSpace: 'nowrap' }}>{done.length} von {items.length}</span>
            </div>
            {items.map(i => {
                const on = done.includes(i);
                return (
                    <label key={i} className="flex cursor-pointer items-center gap-3 py-2.5" style={{ ...sans, fontSize: 16, lineHeight: 1.45, minHeight: 44, color: on ? '#7A6555' : '#2D1A0E', textDecoration: on ? 'line-through' : 'none' }}>
                        <input type="checkbox" checked={on} onChange={() => toggle(i)} className="shrink-0" style={{ width: 20, height: 20, accentColor: '#B45309' }} />
                        {i}
                    </label>
                );
            })}
        </section>
    );
}
