'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import NewsletterForm from '@/components/NewsletterForm';

const URL = 'https://flavor-nest-vietnam.vercel.app/stories/where-to-buy-vietnamese-ingredients-germany';
const HERO = '/images/stories/cho-rau-ha-noi.jpg';

const sans = { fontFamily: 'DM Sans, sans-serif' } as const;
const serif = { fontFamily: 'Playfair Display, serif' } as const;

// ── Content ─────────────────────────────────────────────────────────────────

const SHOPS = [
    {
        icon: '🛒',
        name: 'Your normal supermarket',
        where: 'REWE, Edeka, Kaufland, Globus',
        good: 'Meat, eggs, herbs like coriander and mint, limes, chillies, shallots, ginger, jasmine rice. Larger stores also have an "Asia" or world-food shelf with rice paper, rice noodles, coconut milk and sometimes fish sauce.',
        tip: 'Big stores stock far more than small city branches. If your local REWE City has nothing, try the large REWE, Edeka or Kaufland on the edge of town.',
    },
    {
        icon: '🏷️',
        name: 'Discounters',
        where: 'Lidl, Aldi Nord, Aldi Süd, Penny, Netto',
        good: 'Cheap basics: rice, coconut milk, spring onions, chillies, limes. A few times a year Lidl (with its Vitasia brand) and Aldi run Asian theme weeks with extra noodles, sauces and frozen dumplings.',
        tip: 'Theme-week items are gone when they are gone. Check the weekly flyer (Prospekt) before you make a special trip.',
    },
    {
        icon: '🏮',
        name: 'Asian supermarkets',
        where: 'Go Asia (80 branches, mostly in larger cities) and independent "Asia-Markt" shops',
        good: 'Everything the supermarket lacks: fish sauce in several strengths, rice paper in every size, bánh phở and bún noodles, Thai basil, frozen lemongrass and banana leaves, pork bones for broth, Tết rice cakes in January.',
        tip: 'Independent shops run by Vietnamese families often carry fresher herbs and seasonal Vietnamese products than the big chains. Ask: most owners are happy to help.',
    },
    {
        icon: '🏬',
        name: 'Vietnamese wholesale markets',
        where: 'Dong Xuan Center, Herzbergstraße, Berlin-Lichtenberg',
        good: 'Often called Europe\'s largest Vietnamese wholesale market: several halls of grocers, butchers, fresh herbs, kitchen tools and small restaurants. The closest thing to a market in Hanoi.',
        tip: 'Worth a trip if you live in or visit Berlin. Eat lunch there, then shop: you will recognise more on the shelves after a bowl of bún.',
    },
    {
        icon: '📦',
        name: 'Online shops',
        where: 'Asian grocery web shops and marketplaces that ship within Germany',
        good: 'Dry goods that keep: fish sauce, rice paper, noodles, dried spices, a mortar, a phin coffee filter. Useful if the nearest Asian shop is an hour away.',
        tip: 'Skip fresh herbs online, they rarely survive the post. Check the best-before date (MHD) and the shipping cost before you fill the basket.',
    },
];

const WHERE = [
    { what: 'Fish sauce', super: 'Sometimes, on the Asia shelf', asia: 'Always, several grades', note: 'The one thing worth a special trip.' },
    { what: 'Rice paper, rice noodles', super: 'Often, 1–2 kinds', asia: 'Every size and shape', note: 'Rice paper for fresh rolls: 22 cm.' },
    { what: 'Coriander, mint', super: 'Yes, fresh herbs aisle', asia: 'Yes, bigger bunches', note: 'Supermarket pots last longer on a windowsill.' },
    { what: 'Thai basil, perilla, rau răm', super: 'Rarely', asia: 'Often', note: 'Ask which day the fresh herbs arrive, and shop that day.' },
    { what: 'Lemongrass, galangal', super: 'Large stores only', asia: 'Fresh and frozen', note: 'Frozen chopped lemongrass is a real time-saver.' },
    { what: 'Pork belly, beef shank, bones', super: 'Butcher counter', asia: 'Often, cut for broth', note: 'Ask the butcher: "Schweinebauch mit Schwarte", "Rinderhesse".' },
    { what: 'Banana leaves, pandan', super: 'No', asia: 'Freezer section', note: 'For bánh tét, giò lụa and steamed cakes.' },
    { what: 'Bánh chưng, giò lụa, mứt', super: 'No', asia: 'In the weeks before Tết', note: 'Ask your shop when they expect them.' },
];

const WORDS = [
    { vi: 'Nước mắm', en: 'fish sauce', de: 'Fischsauce' },
    { vi: 'Bánh tráng', en: 'rice paper', de: 'Reispapier' },
    { vi: 'Bánh phở', en: 'flat rice noodles', de: 'Reisbandnudeln' },
    { vi: 'Bún', en: 'rice vermicelli', de: 'Reisnudeln (dünn) / Vermicelli' },
    { vi: 'Gạo nếp', en: 'sticky rice', de: 'Klebreis' },
    { vi: 'Sả', en: 'lemongrass', de: 'Zitronengras' },
    { vi: 'Riềng', en: 'galangal', de: 'Galgant' },
    { vi: 'Ngò / rau mùi', en: 'coriander', de: 'Koriander' },
    { vi: 'Húng quế', en: 'Thai basil', de: 'Thai-Basilikum' },
    { vi: 'Giá', en: 'bean sprouts', de: 'Sojasprossen (Mungbohnensprossen)' },
    { vi: 'Hành lá', en: 'spring onions', de: 'Frühlingszwiebeln' },
    { vi: 'Chanh', en: 'limes', de: 'Limetten' },
    { vi: 'Thịt ba chỉ', en: 'pork belly, skin on', de: 'Schweinebauch mit Schwarte' },
    { vi: 'Bắp bò', en: 'beef shank', de: 'Rinderhesse' },
    { vi: 'Lá chuối', en: 'banana leaves', de: 'Bananenblätter (TK)' },
];

const FAQ = [
    {
        q: 'Is there a Vietnamese supermarket in my city?',
        a: 'Most German cities with a university have at least one Asian supermarket, and many are run by Vietnamese families. Search your map app for "Asia Markt" or "Asia Supermarkt" plus your town. Berlin, Leipzig and the other big eastern cities have especially large Vietnamese communities, because many Vietnamese came to East Germany as contract workers before 1990.',
    },
    {
        q: 'Do Lidl and Aldi sell fish sauce?',
        a: 'Not reliably. It sometimes appears during their Asian theme weeks, but it is not a fixed part of the range everywhere. Large REWE, Edeka and Kaufland stores are a better bet, and an Asian shop is the safe one.',
    },
    {
        q: 'Is Thai fish sauce fine for Vietnamese cooking?',
        a: 'Yes, for cooking and marinades. Thai and Vietnamese fish sauces are made the same way, from anchovies and salt. For dipping sauce (nước chấm), where you taste it most, a Vietnamese bottle of around 30 to 40°N tastes rounder and less sharp.',
    },
    {
        q: 'Can I get fresh Vietnamese herbs in winter?',
        a: 'Yes, but less of them. Coriander and mint are in every supermarket all year. Thai basil and perilla still arrive at Asian shops in winter, just less often and at higher prices. Buy them when you see them and keep them in a box lined with damp kitchen paper.',
    },
    {
        q: 'What should I buy on my first trip to an Asian shop?',
        a: 'Fish sauce, rice paper, one pack of flat rice noodles, one pack of thin vermicelli, and a bag of frozen chopped lemongrass. With those five and a normal supermarket you can cook most of the recipes on this site.',
    },
];

const SCHEMA = [
    {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Where to Buy Vietnamese Ingredients in Germany',
        description: 'Which German shops stock Vietnamese ingredients: supermarkets, discounters, Asian supermarkets, Berlin\'s Dong Xuan Center and online shops, with German shopping words and a fish sauce label guide.',
        image: `https://flavor-nest-vietnam.vercel.app${HERO}`,
        datePublished: '2026-12-27',
        dateModified: '2026-12-27',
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

export default function WhereToBuyVietnameseIngredientsGermanyPage() {
    return (
        <article style={{ backgroundColor: '#FAFAF7', color: '#2D1A0E' }}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />

            {/* Hero */}
            <header className="relative flex items-end overflow-hidden" style={{ minHeight: 'min(80vh, 700px)', background: '#2D1A0E' }}>
                <Image src={HERO} alt="Bundles of fresh herbs and vegetables at a morning market in Hanoi" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(45,26,14,0.5) 0%, rgba(45,26,14,0.3) 22%, rgba(45,26,14,0.8) 58%, rgba(45,26,14,0.96) 100%)' }} />
                <motion.div initial={{ y: 24 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="relative mx-auto w-full px-6 pb-14 pt-32 sm:pb-20" style={{ maxWidth: 1100 }}>
                    <p style={{ ...sans, color: '#F5B041', fontSize: 14, fontWeight: 700, margin: '0 0 16px' }}>Food Guide · Germany</p>
                    <h1 style={{ ...serif, color: '#fff', fontSize: 'clamp(2.2rem, 6vw, 4.2rem)', fontWeight: 700, lineHeight: 1.08, margin: '0 0 20px', maxWidth: 880 }}>
                        Where to Buy Vietnamese Ingredients in Germany
                    </h1>
                    <p style={{ ...sans, color: 'rgba(255,255,255,0.88)', fontSize: 'clamp(1.05rem, 2vw, 1.3rem)', lineHeight: 1.55, margin: '0 0 24px', maxWidth: 680 }}>
                        What your normal supermarket already has, what needs one trip to an Asian shop, and the German words that get you there.
                    </p>
                    <p style={{ ...sans, color: 'rgba(255,255,255,0.72)', fontSize: 14, margin: 0 }}>By Quan Huy Nguyen · December 27, 2026 · 8 min read · <Link href="/stories/vietnamesische-zutaten-kaufen" lang="de" hrefLang="de" style={{ color: '#F5B041' }}>Auf Deutsch lesen</Link></p>
                </motion.div>
            </header>

            <div className="mx-auto px-6 pb-16 pt-14 sm:pt-20" style={{ maxWidth: 760 }}>
                <P lead>
                    Most of a Vietnamese meal is already in a German supermarket: pork, eggs, rice, limes, chillies, shallots, coriander and mint. The rest, above all fish sauce, fits in one shopping bag from an Asian shop and lasts for months.
                </P>
                <P>
                    This guide sorts the shops by what they are good for, so you know where to go for what. Ranges differ from branch to branch, so treat it as a map, not a promise.
                </P>

                {/* Jump links */}
                <nav aria-label="On this page" className="my-8 flex flex-wrap gap-2">
                    {[['#shops', 'The five places to shop'], ['#what-where', 'What to buy where'], ['#words', 'German shopping words'], ['#fish-sauce', 'Reading a fish sauce label'], ['#tet', 'Shopping for Tết 2027'], ['#faq', 'Questions']].map(([h, t]) => (
                        <a key={h} href={h} className="rounded-full px-3.5 py-2 text-[14px] font-semibold transition-colors hover:bg-[#FDE7C7]" style={{ ...sans, background: '#FEF3E2', color: '#92400E', textDecoration: 'none' }}>{t}</a>
                    ))}
                </nav>

                <H2 id="shops">The five places to shop</H2>
                <div className="my-6 flex flex-col gap-4">
                    {SHOPS.map((s, i) => (
                        <motion.section
                            key={s.name}
                            // slide only, never hide: content stays visible without JS and for crawlers
                            initial={{ y: 14 }}
                            whileInView={{ y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.45, delay: i * 0.04 }}
                            className="rounded-2xl bg-white p-5 sm:p-6"
                            style={{ border: '1px solid rgba(75,46,26,0.12)' }}
                        >
                            <div className="flex items-start gap-4">
                                <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-[26px]" style={{ background: '#FEF3E2' }}>{s.icon}</span>
                                <div className="min-w-0">
                                    <h3 style={{ ...serif, fontSize: '1.3rem', fontWeight: 700, margin: '0 0 2px', lineHeight: 1.25 }}>{s.name}</h3>
                                    <p style={{ ...sans, fontSize: 14.5, color: '#6B5544', margin: 0 }}>{s.where}</p>
                                </div>
                            </div>
                            <p style={{ ...sans, fontSize: 16.5, lineHeight: 1.65, margin: '14px 0 10px' }}><strong>Good for:</strong> {s.good}</p>
                            <p className="rounded-xl px-4 py-3" style={{ ...sans, fontSize: 15.5, lineHeight: 1.55, margin: 0, background: '#FFFBF3', border: '1px dashed rgba(217,119,6,0.35)' }}>
                                <span aria-hidden>💡 </span>{s.tip}
                            </p>
                        </motion.section>
                    ))}
                </div>

                <H2 id="what-where">What to buy where</H2>
                <P>The quick version. If an item says &ldquo;Sometimes&rdquo; at the supermarket, look there first and keep the Asian shop as plan B.</P>
                <div className="my-6 overflow-x-auto rounded-2xl bg-white" style={{ border: '1px solid rgba(75,46,26,0.12)' }}>
                    <table className="w-full min-w-[620px] border-collapse text-left" style={{ ...sans, fontSize: 15 }}>
                        <thead>
                            <tr style={{ background: '#FEF3E2', color: '#4B2E1A' }}>
                                <th scope="col" className="px-4 py-3 font-bold">Ingredient</th>
                                <th scope="col" className="px-4 py-3 font-bold">Supermarket</th>
                                <th scope="col" className="px-4 py-3 font-bold">Asian shop</th>
                                <th scope="col" className="px-4 py-3 font-bold">Good to know</th>
                            </tr>
                        </thead>
                        <tbody>
                            {WHERE.map(r => (
                                <tr key={r.what} style={{ borderTop: '1px solid rgba(75,46,26,0.1)' }}>
                                    <th scope="row" className="px-4 py-3 font-semibold" style={{ color: '#2D1A0E' }}>{r.what}</th>
                                    <td className="px-4 py-3" style={{ color: r.super === 'No' || r.super === 'Rarely' ? '#9A8573' : '#2D1A0E' }}>{r.super}</td>
                                    <td className="px-4 py-3">{r.asia}</td>
                                    <td className="px-4 py-3" style={{ color: '#6B5544' }}>{r.note}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <P>
                    Can&apos;t find something at all? Our <A href="/ingredients">ingredient swaps</A> list what to use instead, and the{' '}
                    <A href="/how-to/vietnamese-pantry">Vietnamese pantry guide</A> explains what each staple does.
                </P>

                <H2 id="words">German shopping words</H2>
                <P>Labels in Asian shops are often in Vietnamese, Thai or Chinese, with a German sticker on the back. These are the words to look for, or to show a shop assistant on your phone.</P>
                <div className="my-6 overflow-hidden rounded-2xl bg-white" style={{ border: '1px solid rgba(75,46,26,0.12)' }}>
                    {WORDS.map((w, i) => (
                        <div key={w.vi} className="grid grid-cols-1 gap-0.5 px-4 py-3 sm:grid-cols-[1fr_1fr_1.3fr] sm:gap-4" style={{ borderTop: i ? '1px solid rgba(75,46,26,0.1)' : 'none' }}>
                            <span style={{ ...serif, fontSize: 16.5, fontWeight: 700 }}>{w.vi}</span>
                            <span style={{ ...sans, fontSize: 15, color: '#6B5544' }}>{w.en}</span>
                            <span lang="de" style={{ ...sans, fontSize: 15.5, fontWeight: 700, color: '#92400E' }}>{w.de}</span>
                        </div>
                    ))}
                </div>

                <H2 id="fish-sauce">How to read a fish sauce label</H2>
                <P>
                    Vietnamese fish sauce bottles show a number with <strong>°N</strong>, for example 30°N or 40°N. It is the total nitrogen in grams per litre, a measure of how much fish protein is in the bottle. Higher means more concentrated, more savoury and usually more expensive.
                </P>
                <ul className="my-6 list-none p-0" style={{ ...sans, fontSize: 16.5, lineHeight: 1.6 }}>
                    {[
                        ['Around 20–25°N', 'Mostly salty, often diluted. Fine for cooking, flat in a dipping sauce.'],
                        ['Around 30–35°N', 'The everyday sweet spot for cooking, marinades and nước chấm.'],
                        ['40°N and up', 'First-press "nước mắm nhỉ". Strong and rich: use a little, and taste it in dipping sauce where it shines.'],
                    ].map(([h, t]) => (
                        <li key={h} className="mb-3 rounded-xl bg-white px-4 py-3" style={{ border: '1px solid rgba(75,46,26,0.1)' }}>
                            <strong style={{ color: '#92400E' }}>{h}:</strong> {t}
                        </li>
                    ))}
                </ul>
                <P>
                    Then turn the bottle round. A good fish sauce lists few ingredients: anchovies (Sardellen) and salt, sometimes a little sugar. A long list with flavour enhancers and colouring usually means a cheaper blend. For the full story, read <A href="/stories/the-soul-of-vietnamese-cooking-fish-sauce">the soul of Vietnamese cooking: fish sauce</A>.
                </P>

                <H3>The freezer section is your friend</H3>
                <P>
                    Some of the hardest things to find fresh are easy to find frozen: chopped lemongrass, banana leaves, pandan leaves, grated coconut and even some Vietnamese herbs. Frozen lemongrass goes straight into marinades and broths, and banana leaves only need a dip in hot water before you fold them.
                </P>

                <H2 id="tet">Shopping for Tết 2027</H2>
                <P>
                    Tết falls on Saturday 6 February 2027. Asian shops start stocking bánh chưng, bánh tét, giò lụa and candied fruit in the weeks before, and the last weekend gets crowded. Shop for dry goods by mid-January, and ask your shop when the rice cakes arrive so you can reserve one.
                </P>
                <P>
                    All the dates and a countdown are in <A href="/stories/tet-2027">Tết 2027: when is Vietnamese New Year</A>. For a full menu, shopping list and day-by-day plan, see <A href="/stories/tet-dinner-from-supermarket">Tết dinner from your supermarket</A>. To make the classics yourself: <A href="/recipes/banh-tet">bánh tét</A>, <A href="/recipes/gio-lua">giò lụa</A>, <A href="/recipes/dua-hanh">dưa hành</A>, <A href="/recipes/mut-gung">mứt gừng</A>.
                </P>

                <H2 id="faq">Questions</H2>
                <div className="my-6">
                    {FAQ.map(f => (
                        <div key={f.q} className="py-5" style={{ borderBottom: '1px solid rgba(75,46,26,0.14)' }}>
                            <h3 style={{ ...serif, fontSize: '1.2rem', fontWeight: 700, margin: '0 0 8px' }}>{f.q}</h3>
                            <p style={{ ...sans, fontSize: 17, lineHeight: 1.65, margin: 0 }}>{f.a}</p>
                        </div>
                    ))}
                </div>

                {/* Newsletter */}
                <section className="my-12 rounded-2xl p-6 sm:p-8" style={{ background: '#2D1A0E', color: '#fff' }}>
                    <p style={{ ...sans, color: '#F5B041', fontSize: 13, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 10px' }}>Newsletter</p>
                    <h2 style={{ ...serif, fontSize: 'clamp(1.4rem, 3.5vw, 1.8rem)', fontWeight: 700, lineHeight: 1.25, margin: '0 0 10px' }}>Real Vietnamese food, from your supermarket</h2>
                    <p style={{ ...sans, fontSize: 16, lineHeight: 1.6, color: 'rgba(255,255,255,0.82)', margin: '0 0 18px' }}>
                        New recipes with easy swaps, and shopping tips for cooking Vietnamese in Europe. A printable pantry checklist is on its way to subscribers.
                    </p>
                    <NewsletterForm source="stories" tone="dark" layout="row" />
                </section>

                <p style={{ ...sans, fontSize: 13, lineHeight: 1.6, color: '#6B5544', margin: '40px 0 0' }}>
                    Photo via Wikimedia Commons: Hanoi greens market by P. Hughes, CC BY 4.0. Shop ranges, branches and theme weeks change; check with your local store.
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
