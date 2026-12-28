'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const URL = 'https://flavor-nest-vietnam.vercel.app/stories/tet-dinner-from-supermarket';
const HERO = '/images/recipes/thit-kho-tau.jpg';

const sans = { fontFamily: 'DM Sans, sans-serif' } as const;
const serif = { fontFamily: 'Playfair Display, serif' } as const;

// ── Content ─────────────────────────────────────────────────────────────────

const MENU = [
    {
        vi: 'Thịt Kho Hột Vịt',
        en: 'Caramelised pork belly and eggs',
        why: 'The heart of a Southern Tết table. It tastes better on day two, so you cook it before the holiday.',
        swap: 'Coconut water from a carton works. Choose one with no added sugar. Hen eggs replace duck eggs.',
        slug: 'thit-kho-hot-vit',
        image: '/images/recipes/thit-kho-tau.jpg',
        alt: 'Bowl of thịt kho, braised pork belly with egg in dark caramel broth',
        tag: 'Make ahead',
    },
    {
        vi: 'Chả Giò',
        en: 'Crispy fried spring rolls',
        why: 'The dish that disappears first. Roll them in the morning, fry them just before you sit down.',
        swap: 'Use grated carrot instead of taro, and chopped brown mushrooms instead of wood ear.',
        slug: 'cha-gio',
        image: '/images/recipes/cha-gio.jpg',
        alt: 'Plate of fried Vietnamese spring rolls with lettuce and dipping sauce',
        tag: 'Fry fresh',
    },
    {
        vi: 'Bánh Chưng or Bánh Tét',
        en: 'Sticky rice cake with mung bean and pork',
        why: 'The one dish that says Tết more than any other. It also needs 8 to 10 hours of boiling, or about 3 hours in a pressure cooker.',
        swap: 'Buy it. Asian shops often sell it, sometimes frozen, in the weeks before Tết. Ask early.',
        slug: 'banh-chung',
        image: '/images/recipes/banh-chung.jpg',
        alt: 'Square bánh chưng rice cake with one slice cut out',
        tag: 'Buy it',
    },
];

const SUPERMARKET = [
    '1 kg pork belly, skin on',
    '10 eggs (6 for the pork, 1 yolk for the rolls, a few spare)',
    '250 g minced pork',
    '150 g raw prawns',
    '1 whole chicken, about 1.5 kg',
    '1 litre coconut water, no added sugar',
    '600 g small shallots',
    'Garlic, fresh ginger, 2 bunches of spring onions',
    '1 large carrot, 150 g brown mushrooms, 1 cucumber',
    'Butterhead lettuce, mint, coriander',
    '4 limes and 2 fresh red chillies',
    'White wine vinegar, sugar, salt, black pepper',
    'Neutral oil for frying (700 ml) and a little sesame oil',
    'Jasmine rice, 600 g',
    'Five kinds of fruit for the table',
];

const ASIAN_SHOP = [
    'Fish sauce',
    'Rice paper, 16 to 18 cm rounds',
    'Glass noodles, 1 small pack',
    'Dark soy sauce',
    'Bánh chưng or bánh tét, 1 large',
];

const SWAPS = [
    { want: 'fresh coconut water', use: 'Carton coconut water', note: 'Skip coconut milk. It turns the braise heavy and cloudy.' },
    { want: 'taro for the spring rolls', use: 'Carrot, grated and squeezed dry', note: 'Water is what makes rolls burst, so squeeze hard.' },
    { want: 'wood ear mushroom', use: 'Brown mushrooms, chopped and fried dry', note: 'You lose some crunch but keep the savoury taste.' },
    { want: 'rau răm and perilla', use: 'Mint and coriander', note: 'Use plenty. The herbs are half the dish.' },
    { want: 'pearl onions for dưa hành', use: 'Small shallots', note: 'Same size, same bite, easy to find.' },
    { want: 'gấc for red sticky rice', use: 'Leave the dish out', note: 'Nothing copies gấc properly. Put red fruit on the table instead.' },
];

const PLAN = [
    { when: 'By Saturday 23 January', what: 'Make one trip to an Asian shop, or order online. Buy fish sauce, rice paper and glass noodles, and ask when bánh chưng arrives.' },
    { when: 'Sunday 31 January', what: 'Pickle the shallots. They need at least a day and stay good in the fridge for two weeks.' },
    { when: 'Wednesday 3 February', what: 'Buy the pork belly, eggs, coconut water and dry goods.' },
    { when: 'Thursday 4 February', what: 'Cook the thịt kho. Cool it, then put it in the fridge within two hours.' },
    { when: 'Friday 5 February, morning', what: 'Buy the chicken, mince, prawns, herbs and fruit. Mix the filling, roll the spring rolls, cover and chill.' },
    { when: 'Friday, 2 hours before dinner', what: 'Poach the chicken. Lift the set fat off the thịt kho and reheat it until it bubbles all the way through.' },
    { when: 'Friday, last 30 minutes', what: 'Cook the rice, fry the rolls, slice the rice cake and set out the pickles.' },
];

const FAQ = [
    {
        q: 'When is Tết in 2027?',
        a: 'Tết falls on Saturday 6 February 2027 and opens the Year of the Goat. The big family dinner is usually on the evening before, Friday 5 February.',
    },
    {
        q: 'What is the easiest Tết dish for a beginner?',
        a: 'Thịt kho hột vịt. It is a one-pot braise that needs no special equipment, and you can cook it a day or two ahead.',
    },
    {
        q: 'Can I cook a Tết dinner without an Asian shop?',
        a: 'Mostly. Pork belly, eggs, chicken, shallots, herbs and coconut water are common supermarket items, and many large supermarkets also stock fish sauce and rice paper. Bánh chưng is the hard one. If you cannot find it, serve jasmine rice and keep the rest of the menu.',
    },
    {
        q: 'How do I make a vegetarian Tết dinner?',
        a: 'Braise firm tofu, mushrooms and eggs in coconut water with soy sauce instead of fish sauce. Fill the spring rolls with carrot, mushroom, glass noodles and crumbled tofu.',
    },
];

const SCHEMA = [
    {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Tết Dinner from Your Supermarket: A Vietnamese New Year Menu',
        description: 'A Vietnamese New Year dinner for six, with a shopping list, honest swaps and a day-by-day plan for Tết 2027.',
        image: `https://flavor-nest-vietnam.vercel.app${HERO}`,
        datePublished: '2026-12-25',
        dateModified: '2026-12-25',
        author: { '@type': 'Person', name: 'Quan Huy Nguyen' },
        publisher: { '@type': 'Organization', name: 'FlavorNest Vietnam' },
        mainEntityOfPage: URL,
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
];

// ── Page ────────────────────────────────────────────────────────────────────

export default function TetDinnerFromSupermarketPage() {
    return (
        <article style={{ backgroundColor: '#FAFAF7', color: '#2D1A0E' }}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />

            {/* Hero */}
            <header className="relative flex items-end overflow-hidden" style={{ minHeight: 'min(86vh, 760px)', background: '#2D1A0E' }}>
                <Image src={HERO} alt="Bowl of thịt kho hột vịt, the braised pork and egg dish served at Tết" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(45,26,14,0.5) 0%, rgba(45,26,14,0.3) 22%, rgba(45,26,14,0.78) 55%, rgba(45,26,14,0.96) 100%)' }} />
                <motion.div initial={{ y: 24 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="relative mx-auto w-full px-6 pb-14 pt-32 sm:pb-20" style={{ maxWidth: 1100 }}>
                    <p style={{ ...sans, color: '#F5B041', fontSize: 14, fontWeight: 700, margin: '0 0 16px' }}>Tết 2027 · Saturday 6 February</p>
                    <h1 style={{ ...serif, color: '#fff', fontSize: 'clamp(2.2rem, 6vw, 4.2rem)', fontWeight: 700, lineHeight: 1.08, margin: '0 0 20px', maxWidth: 860 }}>
                        Tết Dinner from Your Supermarket
                    </h1>
                    <p style={{ ...sans, color: 'rgba(255,255,255,0.88)', fontSize: 'clamp(1.05rem, 2vw, 1.3rem)', lineHeight: 1.55, margin: '0 0 24px', maxWidth: 660 }}>
                        A Vietnamese New Year menu for six, with one shopping list, swaps that work and a plan that spreads the cooking over a week.
                    </p>
                    <p style={{ ...sans, color: 'rgba(255,255,255,0.72)', fontSize: 14, margin: 0 }}>By Quan Huy Nguyen · December 25, 2026 · 7 min read</p>
                </motion.div>
            </header>

            <div className="mx-auto px-6 pb-16 pt-14 sm:pt-20" style={{ maxWidth: 740 }}>
                <P lead>
                    You can put a proper Tết dinner on the table with ordinary supermarket shopping and five things from an Asian shop. You don&apos;t need banana leaves, a 12-hour boil or a week off work.
                </P>
                <P>
                    Tết is the Vietnamese Lunar New Year. In 2027 it falls on Saturday 6 February, and the meal that matters most is the night before, when the family eats together to close the old year. That makes it a Friday evening, so this plan moves much of the work to the days before.
                </P>
                <P>
                    For what each dish means, read{' '}
                    <A href="/stories/tet-food-traditions">what Vietnamese families eat at Tết and why</A>. This page is about getting it cooked. All the key dates, with a countdown, are in <A href="/stories/tet-2027">Tết 2027: when is Vietnamese New Year</A>.
                </P>

                <H2 id="menu">The menu for six</H2>
                <P>Three main dishes, a poached chicken, a jar of pickles and plain rice. Between them you get rich, crisp, sour and fresh, and only the spring rolls need you at the stove right before dinner.</P>

                <div className="my-8 flex flex-col gap-6">
                    {MENU.map(d => (
                        <Link key={d.slug} href={`/recipes/${d.slug}`} className="group block overflow-hidden rounded-2xl bg-white sm:flex" style={{ border: '1px solid rgba(75,46,26,0.12)', textDecoration: 'none', color: 'inherit' }}>
                            <div className="relative h-52 shrink-0 sm:h-auto sm:w-60">
                                <Image src={d.image} alt={d.alt} fill sizes="(max-width: 640px) 100vw, 240px" style={{ objectFit: 'cover' }} />
                            </div>
                            <div className="p-5 sm:p-6">
                                <span style={{ ...sans, fontSize: 13, fontWeight: 700, color: '#92400E', background: '#FEF3E2', padding: '4px 10px', borderRadius: 999 }}>{d.tag}</span>
                                <h3 style={{ ...serif, fontSize: '1.35rem', fontWeight: 700, margin: '12px 0 2px', lineHeight: 1.25 }}>{d.vi}</h3>
                                <p style={{ ...sans, fontSize: 15, color: '#6B5544', margin: '0 0 12px' }}>{d.en}</p>
                                <p style={{ ...sans, fontSize: 16, lineHeight: 1.6, margin: '0 0 10px' }}>{d.why}</p>
                                <p style={{ ...sans, fontSize: 16, lineHeight: 1.6, margin: '0 0 14px' }}><strong>Swap:</strong> {d.swap}</p>
                                <span className="group-hover:underline" style={{ ...sans, fontSize: 15, fontWeight: 700, color: '#B45309' }}>Open the recipe →</span>
                            </div>
                        </Link>
                    ))}
                </div>

                <H3>Quick pickled shallots (dưa hành)</H3>
                <P>
                    The <A href="/recipes/dua-hanh">traditional version</A> ferments for five to seven days. This one uses vinegar and is ready the next day. Don&apos;t skip it, because the sour crunch is what keeps the pork from feeling heavy.
                </P>
                <Steps items={[
                    'Pour boiling water over 500 g small shallots, wait one minute, drain and peel.',
                    'Heat 300 ml white wine vinegar, 200 ml water, 6 tbsp sugar and 1 tbsp salt until the sugar dissolves.',
                    'Pack the shallots into a clean jar and pour the hot brine over so they are fully covered.',
                    'Cool, close and refrigerate for at least 24 hours. Eat within two weeks.',
                ]} />

                <H3>Poached chicken with lime, salt and pepper (gà luộc)</H3>
                <P>Boiled chicken sounds plain. With good salt, black pepper and lime it holds its own next to the pork, and the broth is a free soup.</P>
                <Steps items={[
                    'Put a 1.5 kg chicken in a pot with sliced ginger, two spring onions and 1 tbsp salt. Cover with cold water.',
                    'Bring to a gentle simmer, skim, and cook for 35 to 40 minutes with the water barely moving.',
                    'Turn off the heat, cover and rest for 20 minutes. The thickest part of the thigh should reach 74 °C and the juices should run clear.',
                    'Chop into pieces. Mix 2 tsp salt with 1 tsp ground black pepper and the juice of a lime for dipping.',
                ]} />

                <H2 id="shopping">Your shopping list</H2>
                <P>Tap an item to tick it off. Stock differs from shop to shop, so look in the world-food aisle of a large supermarket before you make a separate trip. Not sure where to go? See <A href="/stories/where-to-buy-vietnamese-ingredients-germany">where to buy Vietnamese ingredients in Germany</A>.</P>
                <Checklist title="Supermarket" items={SUPERMARKET} />
                <Checklist title="Asian shop or world-food aisle" items={ASIAN_SHOP} />

                <H2 id="swaps">Swaps that work, and one that doesn&apos;t</H2>
                <div className="my-6">
                    {SWAPS.map(s => (
                        <div key={s.want} className="py-5" style={{ borderBottom: '1px solid rgba(75,46,26,0.14)' }}>
                            <p style={{ ...sans, fontSize: 15, color: '#6B5544', margin: '0 0 4px' }}>Can&apos;t find {s.want}?</p>
                            <p style={{ ...serif, fontSize: '1.2rem', fontWeight: 700, margin: '0 0 4px' }}>{s.use}</p>
                            <p style={{ ...sans, fontSize: 16, lineHeight: 1.6, margin: 0 }}>{s.note}</p>
                        </div>
                    ))}
                </div>
                <P>Fish sauce is the other ingredient without a good replacement. If you buy a single thing for this meal, buy that.</P>

                <H2 id="plan">The plan, day by day</H2>
                <ol className="my-6 list-none p-0" style={{ borderLeft: '2px solid #D97706' }}>
                    {PLAN.map(p => (
                        <li key={p.when} className="relative pb-7 pl-6">
                            <span aria-hidden className="absolute rounded-full" style={{ width: 12, height: 12, left: -7, top: 7, background: '#D97706' }} />
                            <p style={{ ...sans, fontSize: 16, fontWeight: 700, margin: '0 0 4px' }}>{p.when}</p>
                            <p style={{ ...sans, fontSize: 17, lineHeight: 1.6, margin: 0 }}>{p.what}</p>
                        </li>
                    ))}
                </ol>

                <H2 id="table">Setting the table</H2>
                <P>
                    Everything goes in the middle at the same time. Each person gets a bowl of rice and takes a little of each dish, so there are no courses to manage. Put the pickles next to the pork, the herbs next to the spring rolls and a small bowl of dipping sauce within everyone&apos;s reach.
                </P>
                <P>
                    Many families set out a plate of five fruits, <em>mâm ngũ quả</em>. The exact fruits change by region, so choose five that look good together. Many homes also offer the food at the family altar before anyone eats.
                </P>
                <P>
                    To wish someone a happy new year, say <strong>Chúc mừng năm mới</strong>. It sounds roughly like &ldquo;chook moong nam moy&rdquo;.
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

                <H2 id="more">More for your Tết table</H2>
                <ul className="my-6 list-none p-0">
                    {[
                        { t: 'Bánh tét, the Southern rice cake', h: '/recipes/banh-tet' },
                        { t: 'Canh khổ qua, stuffed bitter melon soup', h: '/recipes/canh-kho-qua-nhoi-thit' },
                        { t: 'Giò lụa, Vietnamese pork sausage', h: '/recipes/gio-lua' },
                        { t: 'Xôi gấc, red sticky rice', h: '/recipes/xoi-gac' },
                        { t: 'Fresh spring rolls, a lighter starter', h: '/recipes/fresh-spring-rolls' },
                    ].map(l => (
                        <li key={l.h}>
                            <Link href={l.h} className="flex items-center justify-between gap-4 py-4 hover:underline" style={{ ...sans, fontSize: 17, fontWeight: 600, color: '#2D1A0E', borderBottom: '1px solid rgba(75,46,26,0.14)' }}>
                                {l.t}<span aria-hidden style={{ color: '#B45309' }}>→</span>
                            </Link>
                        </li>
                    ))}
                </ul>

                <p style={{ ...sans, fontSize: 13, lineHeight: 1.6, color: '#6B5544', margin: '40px 0 0' }}>
                    Photos via Wikimedia Commons: &ldquo;Thịt kho hột vịt&rdquo; by Baoothersks, CC BY-SA 4.0. &ldquo;Vietnamese fried spring rolls in Ho Chi Minh City&rdquo; by Vyacheslav Argenberg, CC BY 4.0. &ldquo;Bánh chưng&rdquo; by pmquan, CC BY 2.0.
                </p>
                <p style={{ margin: '32px 0 0', textAlign: 'center' }}>
                    <Link href="/stories" style={{ ...sans, color: '#B45309', fontWeight: 700, fontSize: 15 }}>← Back to all stories</Link>
                </p>
            </div>
        </article>
    );
}

// ── Sub-components ──────────────────────────────────────────────────────────

function P({ children, lead }: { children: React.ReactNode; lead?: boolean }) {
    return <p style={{ ...sans, fontSize: lead ? '1.3rem' : '1.1rem', lineHeight: lead ? 1.6 : 1.75, color: lead ? '#4B2E1A' : '#2D1A0E', margin: '0 0 22px' }}>{children}</p>;
}

function A({ href, children }: { href: string; children: React.ReactNode }) {
    return <Link href={href} style={{ color: '#B45309', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 3 }}>{children}</Link>;
}

function H2({ id, children }: { id: string; children: React.ReactNode }) {
    return <h2 id={id} style={{ ...serif, fontSize: 'clamp(1.6rem, 4vw, 2.1rem)', fontWeight: 700, lineHeight: 1.2, margin: '64px 0 18px', scrollMarginTop: 112 }}>{children}</h2>;
}

function H3({ children }: { children: React.ReactNode }) {
    return <h3 style={{ ...serif, fontSize: '1.35rem', fontWeight: 700, lineHeight: 1.3, margin: '40px 0 12px' }}>{children}</h3>;
}

function Steps({ items }: { items: string[] }) {
    return (
        <ol className="mb-8 list-decimal pl-6" style={{ ...sans, fontSize: '1.05rem', lineHeight: 1.65 }}>
            {items.map(i => <li key={i} className="mb-3 pl-1">{i}</li>)}
        </ol>
    );
}

function Checklist({ title, items }: { title: string; items: string[] }) {
    const [done, setDone] = useState<string[]>([]);
    const toggle = (i: string) => setDone(d => (d.includes(i) ? d.filter(x => x !== i) : [...d, i]));
    return (
        <section className="my-6 rounded-2xl bg-white p-5 sm:p-6" style={{ border: '1px solid rgba(75,46,26,0.12)' }}>
            <div className="mb-2 flex items-baseline justify-between gap-4">
                <h3 style={{ ...serif, fontSize: '1.2rem', fontWeight: 700, margin: 0 }}>{title}</h3>
                <span aria-live="polite" style={{ ...sans, fontSize: 14, color: '#6B5544', whiteSpace: 'nowrap' }}>{done.length} of {items.length}</span>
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
