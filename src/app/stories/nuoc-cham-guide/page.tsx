'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const URL = 'https://flavor-nest-vietnam.vercel.app/stories/nuoc-cham-guide';
const HERO = '/images/recipes/cha-gio.jpg';

const sans = { fontFamily: 'DM Sans, sans-serif' } as const;
const serif = { fontFamily: 'Playfair Display, serif' } as const;

// ── Content ─────────────────────────────────────────────────────────────────

// Base recipe for 4 people (about 200 ml of sauce)
const BASE = [
    { name: 'Warm water', qty: 8, unit: 'tbsp' },
    { name: 'Sugar', qty: 2.5, unit: 'tbsp' },
    { name: 'Fish sauce', qty: 3, unit: 'tbsp' },
    { name: 'Lime juice (about 1½ limes)', qty: 2.5, unit: 'tbsp' },
    { name: 'Garlic, finely chopped', qty: 2, unit: 'cloves' },
    { name: 'Fresh red chilli, finely chopped', qty: 1, unit: '' },
];

const STYLES = [
    {
        vi: 'Nước chấm miền Nam',
        en: 'Southern style, sweet and clear',
        for: 'Chả giò, cơm tấm, bánh xèo, fresh spring rolls',
        how: 'The base recipe on this page. It is sweeter than the Northern style, and some cooks use a splash of coconut water instead of plain water.',
        link: { t: 'Cơm tấm', h: '/recipes/com-tam' },
    },
    {
        vi: 'Nước chấm bún chả',
        en: 'Hanoi style, light and served warm',
        for: 'Bún chả, served as a bowl of sauce to dip noodles and pork into',
        how: 'Use roughly twice the water, a little rice vinegar with the lime, and add thin slices of green papaya or carrot and kohlrabi. Serve it lukewarm with the grilled pork floating in it.',
        link: { t: 'Bún chả Hà Nội', h: '/recipes/bun-cha-hanoi' },
    },
    {
        vi: 'Nước mắm gừng',
        en: 'Ginger fish sauce',
        for: 'Poached chicken, duck, steamed fish',
        how: 'Keep the base, then add a thumb of ginger pounded or grated very finely. Pound the ginger with the sugar first so it releases its juice.',
        link: { t: 'Vịt quay', h: '/recipes/vit-quay' },
    },
    {
        vi: 'Nước chấm chay',
        en: 'Vegan dipping sauce',
        for: 'Vegetarian spring rolls, tofu, anyone who skips fish',
        how: 'Replace the fish sauce with light soy sauce, or with a vegan fish sauce if you can find one. Cut the sugar slightly, because soy sauce is less salty than fish sauce.',
        link: { t: 'Fresh spring rolls', h: '/recipes/fresh-spring-rolls' },
    },
];

const MISTAKES = [
    { m: 'Adding garlic and chilli to hot liquid', fix: 'Let the sugar water cool first. Garlic and chilli then float on top instead of sinking, and the garlic stays sharp.' },
    { m: 'Squeezing the lime too hard', fix: 'The white pith turns the sauce bitter. Squeeze gently and stop when the juice slows down.' },
    { m: 'Measuring once and serving', fix: 'Fish sauce brands differ in salt. Taste on a piece of cucumber or lettuce, not from the spoon, and adjust.' },
    { m: 'Making it days ahead with the lime in', fix: 'The lime goes flat after a day. Keep the sugar, water and fish sauce base in the fridge and add lime, garlic and chilli on the day.' },
];

const GERMANY = [
    { need: 'Fish sauce', buy: 'Asian shops stock many brands. Some large supermarkets carry one in the world-food aisle. Read the label: the first ingredient should be anchovy (Sardellen), then salt.' },
    { need: 'Limes', buy: 'Limetten are sold in most supermarkets. A lemon works in a pinch, but the sauce will taste flatter and more sour.' },
    { need: 'Fresh red chilli', buy: 'Supermarkets sell small packs of red chillies. Bird’s eye chillies from an Asian shop are hotter and closer to the original.' },
    { need: 'Sugar', buy: 'Plain white sugar dissolves fastest. Palm sugar is lovely but takes longer, so melt it in the warm water first.' },
];

const FAQ = [
    {
        q: 'What is nước chấm?',
        a: 'Nước chấm is the Vietnamese dipping sauce made from fish sauce, lime juice, sugar, water, garlic and chilli. It is served with spring rolls, grilled meat, rice dishes and noodle salads.',
    },
    {
        q: 'What is the basic nước chấm ratio?',
        a: 'A good starting point for 4 people is 3 tablespoons of fish sauce, 2½ tablespoons of sugar, 2½ tablespoons of lime juice and 8 tablespoons of warm water, plus garlic and chilli. Adjust to taste, because fish sauce brands vary.',
    },
    {
        q: 'How long does nước chấm keep?',
        a: 'With lime, garlic and chilli in it, eat it within a day or two and keep it in the fridge. The base of fish sauce, sugar and water keeps for about a week in a clean, closed jar in the fridge.',
    },
    {
        q: 'Why does the garlic float in some nước chấm?',
        a: 'Garlic and chilli float when the sauce is sweet enough and cool when you add them. If they sink, the sauce may still be warm or may need a little more sugar.',
    },
    {
        q: 'Can I make nước chấm without fish sauce?',
        a: 'Yes. Use light soy sauce or a vegan fish sauce, and use a little less sugar. It tastes different, but it works well with vegetarian spring rolls and tofu.',
    },
];

const SCHEMA = [
    {
        '@context': 'https://schema.org',
        '@type': 'Recipe',
        name: 'Nước Chấm (Vietnamese Dipping Sauce)',
        description: 'The everyday Vietnamese dipping sauce of fish sauce, lime, sugar, garlic and chilli, with a ratio for any number of people and four regional variations.',
        image: [`https://flavor-nest-vietnam.vercel.app${HERO}`],
        author: { '@type': 'Person', name: 'Quan Huy Nguyen', url: 'https://flavor-nest-vietnam.vercel.app/about' },
        datePublished: '2026-12-29',
        prepTime: 'PT10M',
        totalTime: 'PT10M',
        recipeYield: '4 servings',
        recipeCategory: 'Sauce',
        recipeCuisine: 'Vietnamese',
        keywords: 'nuoc cham, nước chấm, vietnamese dipping sauce, fish sauce dipping sauce',
        recipeIngredient: BASE.map(i => `${i.qty} ${i.unit} ${i.name}`.replace(/\s+/g, ' ').trim()),
        recipeInstructions: [
            { '@type': 'HowToStep', text: 'Stir the sugar into the warm water until it dissolves completely, then let it cool.' },
            { '@type': 'HowToStep', text: 'Add the fish sauce and lime juice and stir.' },
            { '@type': 'HowToStep', text: 'Taste on a piece of cucumber or lettuce and adjust with more lime, sugar or fish sauce.' },
            { '@type': 'HowToStep', text: 'Scatter the garlic and chilli on top just before serving.' },
        ],
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
];

// ── Page ────────────────────────────────────────────────────────────────────

export default function NuocChamGuidePage() {
    return (
        <article style={{ backgroundColor: '#FAFAF7', color: '#2D1A0E' }}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />

            {/* Hero */}
            <header className="relative flex items-end overflow-hidden" style={{ minHeight: 'min(80vh, 700px)', background: '#2D1A0E' }}>
                <Image src={HERO} alt="Crispy Vietnamese spring rolls with a bowl of nước chấm dipping sauce" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(45,26,14,0.45) 0%, rgba(45,26,14,0.25) 22%, rgba(45,26,14,0.78) 58%, rgba(45,26,14,0.96) 100%)' }} />
                <motion.div initial={{ y: 24 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="relative mx-auto w-full px-6 pb-14 pt-32 sm:pb-20" style={{ maxWidth: 1100 }}>
                    <p style={{ ...sans, color: '#F5B041', fontSize: 14, fontWeight: 700, margin: '0 0 16px' }}>Essential guide · 10-minute sauce</p>
                    <h1 style={{ ...serif, color: '#fff', fontSize: 'clamp(2.2rem, 6vw, 4.2rem)', fontWeight: 700, lineHeight: 1.08, margin: '0 0 20px', maxWidth: 860 }}>
                        Nước Chấm: The Vietnamese Dipping Sauce
                    </h1>
                    <p style={{ ...sans, color: 'rgba(255,255,255,0.88)', fontSize: 'clamp(1.05rem, 2vw, 1.3rem)', lineHeight: 1.55, margin: '0 0 24px', maxWidth: 660 }}>
                        One ratio, four regional versions and the small mistakes that make it taste flat. Scale it for any table below.
                    </p>
                    <p style={{ ...sans, color: 'rgba(255,255,255,0.72)', fontSize: 14, margin: 0 }}>By Quan Huy Nguyen · December 29, 2026 · 7 min read</p>
                </motion.div>
            </header>

            <div className="mx-auto px-6 pb-16 pt-14 sm:pt-20" style={{ maxWidth: 740 }}>
                <P lead>
                    Almost every Vietnamese meal has a small bowl of nước chấm on the table. It is salty, sour, sweet and hot at the same time, and it is the reason a plain spring roll suddenly tastes like Vietnam.
                </P>
                <P>
                    The name just means &ldquo;dipping water&rdquo;. Every family makes it a little differently, and everyone thinks theirs is right. What follows is a reliable starting point, then the main regional versions, so you can make it your own.
                </P>
                <P>
                    If you want to understand the main ingredient first, read <A href="/stories/the-soul-of-vietnamese-cooking-fish-sauce">the story of Vietnamese fish sauce</A>.
                </P>

                <H2 id="recipe">The basic recipe</H2>
                <Scaler />
                <Steps items={[
                    'Stir the sugar into the warm water until you can no longer see any grains. Let it cool to room temperature.',
                    'Add the fish sauce and lime juice. Stir.',
                    'Taste on a piece of cucumber or lettuce, not from the spoon. Too salty: add water and lime. Too sour: add a pinch of sugar. Flat: add fish sauce, half a teaspoon at a time.',
                    'Scatter the garlic and chilli on top just before serving. If the sauce is cool and sweet enough, they float.',
                ]} />
                <Tip>
                    The balance you are aiming for: the first taste is sour and sweet, then salty, then the chilli. If salt comes first, add water.
                </Tip>

                <H2 id="styles">Four versions, and what to eat them with</H2>
                <div className="my-6 grid gap-5 sm:grid-cols-2">
                    {STYLES.map(s => (
                        <motion.div key={s.vi} whileHover={{ y: -3 }} transition={{ duration: 0.2 }}
                            className="flex flex-col rounded-2xl bg-white p-5" style={{ border: '1px solid rgba(75,46,26,0.12)' }}>
                            <h3 style={{ ...serif, fontSize: '1.25rem', fontWeight: 700, margin: '0 0 2px', lineHeight: 1.25 }}>{s.vi}</h3>
                            <p style={{ ...sans, fontSize: 14, color: '#6B5544', margin: '0 0 12px' }}>{s.en}</p>
                            <p style={{ ...sans, fontSize: 15, lineHeight: 1.6, margin: '0 0 8px' }}>{s.how}</p>
                            <p style={{ ...sans, fontSize: 15, lineHeight: 1.6, margin: '0 0 14px' }}><strong>Eat with:</strong> {s.for}</p>
                            <Link href={s.link.h} className="mt-auto hover:underline" style={{ ...sans, fontSize: 15, fontWeight: 700, color: '#B45309', textDecoration: 'none' }}>
                                {s.link.t} recipe →
                            </Link>
                        </motion.div>
                    ))}
                </div>

                <H2 id="mistakes">Four mistakes that make it taste flat</H2>
                <div className="my-6">
                    {MISTAKES.map(x => (
                        <div key={x.m} className="py-5" style={{ borderBottom: '1px solid rgba(75,46,26,0.14)' }}>
                            <p style={{ ...serif, fontSize: '1.15rem', fontWeight: 700, margin: '0 0 6px' }}>{x.m}</p>
                            <p style={{ ...sans, fontSize: 16, lineHeight: 1.6, margin: 0 }}>{x.fix}</p>
                        </div>
                    ))}
                </div>

                <H2 id="germany">Buying the ingredients in Germany</H2>
                <div className="my-6 overflow-hidden rounded-2xl bg-white" style={{ border: '1px solid rgba(75,46,26,0.12)' }}>
                    {GERMANY.map((g, i) => (
                        <div key={g.need} className="p-5" style={{ borderTop: i ? '1px solid rgba(75,46,26,0.1)' : 'none' }}>
                            <p style={{ ...sans, fontSize: 16, fontWeight: 700, margin: '0 0 4px' }}>{g.need}</p>
                            <p style={{ ...sans, fontSize: 16, lineHeight: 1.6, margin: 0 }}>{g.buy}</p>
                        </div>
                    ))}
                </div>
                <P>
                    For shop names and what to buy where, see <A href="/stories/where-to-buy-vietnamese-ingredients-germany">where to buy Vietnamese ingredients in Germany</A>. Auf Deutsch: <A href="/stories/vietnamesische-zutaten-kaufen">vietnamesische Zutaten kaufen</A>.
                </P>

                <H2 id="storage">Storing it</H2>
                <P>
                    Finished sauce with lime, garlic and chilli tastes best on the day. Keep leftovers in the fridge and use them within a day or two. If you cook Vietnamese food often, make a bigger jar of the base only: sugar, water and fish sauce. It keeps for about a week in the fridge in a clean, closed jar. Add fresh lime, garlic and chilli to each bowl.
                </P>

                <H2 id="faq">Common questions</H2>
                <div className="my-6">
                    {FAQ.map(f => (
                        <div key={f.q} className="py-5" style={{ borderBottom: '1px solid rgba(75,46,26,0.14)' }}>
                            <h3 style={{ ...serif, fontSize: '1.2rem', fontWeight: 700, margin: '0 0 8px' }}>{f.q}</h3>
                            <p style={{ ...sans, fontSize: 17, lineHeight: 1.65, margin: 0 }}>{f.a}</p>
                        </div>
                    ))}
                </div>

                <H2 id="more">Dishes that need nước chấm</H2>
                <ul className="my-6 list-none p-0">
                    {[
                        { t: 'Chả giò, crispy fried spring rolls', h: '/recipes/cha-gio' },
                        { t: 'Bánh xèo, crispy sizzling pancake', h: '/recipes/banh-xeo' },
                        { t: 'Bún chả Hà Nội, grilled pork with noodles', h: '/recipes/bun-cha-hanoi' },
                        { t: 'Bún bò Nam Bộ, beef noodle salad', h: '/recipes/bun-bo-nam-bo' },
                        { t: 'Cơm tấm, Saigon broken rice', h: '/recipes/com-tam' },
                        { t: 'Fresh shrimp and pork spring rolls', h: '/recipes/fresh-spring-rolls' },
                        { t: 'How to balance Vietnamese flavours', h: '/how-to/balance-flavors' },
                    ].map(l => (
                        <li key={l.h}>
                            <Link href={l.h} className="flex items-center justify-between gap-4 py-4 hover:underline" style={{ ...sans, fontSize: 17, fontWeight: 600, color: '#2D1A0E', borderBottom: '1px solid rgba(75,46,26,0.14)' }}>
                                {l.t}<span aria-hidden style={{ color: '#B45309' }}>→</span>
                            </Link>
                        </li>
                    ))}
                </ul>

                <p style={{ ...sans, fontSize: 13, lineHeight: 1.6, color: '#6B5544', margin: '40px 0 0' }}>
                    Photo via Wikimedia Commons: &ldquo;Vietnamese fried spring rolls in Ho Chi Minh City&rdquo; by Vyacheslav Argenberg, CC BY 4.0.
                </p>
                <p style={{ margin: '32px 0 0', textAlign: 'center' }}>
                    <Link href="/stories" style={{ ...sans, color: '#B45309', fontWeight: 700, fontSize: 15 }}>← Back to all stories</Link>
                </p>
            </div>
        </article>
    );
}

// ── Sub-components ──────────────────────────────────────────────────────────

function fmt(n: number) {
    const r = Math.round(n * 2) / 2;
    const whole = Math.floor(r);
    const half = r - whole ? '½' : '';
    return whole ? `${whole}${half}` : half || '0';
}

function Scaler() {
    const [people, setPeople] = useState(4);
    const f = people / 4;
    return (
        <section className="my-8 rounded-2xl bg-white p-5 sm:p-6" style={{ border: '1px solid rgba(75,46,26,0.12)' }}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h3 style={{ ...serif, fontSize: '1.2rem', fontWeight: 700, margin: 0 }}>For {people} people</h3>
                <div className="flex items-center gap-2" role="group" aria-label="Number of people">
                    {[2, 4, 6, 8].map(n => (
                        <button key={n} type="button" onClick={() => setPeople(n)} aria-pressed={people === n}
                            style={{ ...sans, minWidth: 44, minHeight: 44, borderRadius: 999, fontSize: 15, fontWeight: 700, cursor: 'pointer',
                                border: people === n ? '2px solid #B45309' : '1px solid rgba(75,46,26,0.25)',
                                background: people === n ? '#FEF3E2' : '#fff', color: '#2D1A0E' }}>
                            {n}
                        </button>
                    ))}
                </div>
            </div>
            <ul className="m-0 list-none p-0">
                {BASE.map(i => (
                    <li key={i.name} className="flex items-baseline justify-between gap-4 py-2.5" style={{ ...sans, fontSize: 16, borderTop: '1px solid rgba(75,46,26,0.08)' }}>
                        <span>{i.name}</span>
                        <motion.strong key={people} initial={{ opacity: 0.3 }} animate={{ opacity: 1 }} style={{ whiteSpace: 'nowrap' }}>
                            {fmt(i.qty * f)} {i.unit}
                        </motion.strong>
                    </li>
                ))}
            </ul>
            <p style={{ ...sans, fontSize: 14, color: '#6B5544', margin: '12px 0 0' }}>1 tbsp = 15 ml. Start here, then taste and adjust.</p>
        </section>
    );
}

function P({ children, lead }: { children: React.ReactNode; lead?: boolean }) {
    return <p style={{ ...sans, fontSize: lead ? '1.3rem' : '1.1rem', lineHeight: lead ? 1.6 : 1.75, color: lead ? '#4B2E1A' : '#2D1A0E', margin: '0 0 22px' }}>{children}</p>;
}

function A({ href, children }: { href: string; children: React.ReactNode }) {
    return <Link href={href} style={{ color: '#B45309', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 3 }}>{children}</Link>;
}

function H2({ id, children }: { id: string; children: React.ReactNode }) {
    return <h2 id={id} style={{ ...serif, fontSize: 'clamp(1.6rem, 4vw, 2.1rem)', fontWeight: 700, lineHeight: 1.2, margin: '64px 0 18px', scrollMarginTop: 112 }}>{children}</h2>;
}

function Steps({ items }: { items: string[] }) {
    return (
        <ol className="mb-8 list-decimal pl-6" style={{ ...sans, fontSize: '1.05rem', lineHeight: 1.65 }}>
            {items.map(i => <li key={i} className="mb-3 pl-1">{i}</li>)}
        </ol>
    );
}

function Tip({ children }: { children: React.ReactNode }) {
    return (
        <aside className="my-8 rounded-2xl p-5" style={{ ...sans, background: '#FEF3E2', borderLeft: '4px solid #D97706', fontSize: 16, lineHeight: 1.6 }}>
            <strong>Taste test:</strong> {children}
        </aside>
    );
}
