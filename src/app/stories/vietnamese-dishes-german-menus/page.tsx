'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const URL = 'https://flavor-nest-vietnam.vercel.app/stories/vietnamese-dishes-german-menus';
const HERO = '/images/recipes/hanoi-beef-pho.jpg';

const sans = { fontFamily: 'DM Sans, sans-serif' } as const;
const serif = { fontFamily: 'Playfair Display, serif' } as const;

// ── Content ─────────────────────────────────────────────────────────────────

const DISHES = [
    {
        n: 1,
        vi: 'Phở',
        menu: 'often listed as "Pho Bo" or "Reisbandnudelsuppe mit Rindfleisch"',
        what: 'Beef broth simmered for hours with charred onion, ginger, star anise and cinnamon, poured over flat rice noodles and thin slices of beef. Chicken phở (phở gà) is the lighter version.',
        tip: 'Ask for "tái" if you want the raw slices that cook in the hot broth at the table. Add lime and chilli to taste, but try the broth on its own first.',
        slug: 'pho-bo',
        cook: 'The full phở guide',
    },
    {
        n: 2,
        vi: 'Bún Bò Nam Bộ',
        menu: 'often "Bun Bo Nam Bo" or "Reisnudelsalat mit Rindfleisch"',
        what: 'A bowl without soup: cool rice vermicelli, lettuce and herbs, warm beef fried with lemongrass and garlic, peanuts, crispy shallots and a light fish-sauce dressing. Many people in Germany meet this dish before they meet phở.',
        tip: 'Mix the whole bowl before eating, so the sauce at the bottom reaches every noodle.',
        slug: 'bun-bo-nam-bo',
        cook: 'Make it at home in 30 minutes',
    },
    {
        n: 3,
        vi: 'Gỏi Cuốn',
        menu: 'almost always "Sommerrollen"',
        what: 'Soft rice paper rolled around prawns, pork, rice noodles and herbs. Nothing is fried. In Vietnam they come with a peanut-hoisin sauce or with nước chấm.',
        tip: 'They should be soft and slightly chewy. If the rice paper is hard, the rolls were made too long ago.',
        slug: 'fresh-spring-rolls',
        cook: 'Roll your own',
    },
    {
        n: 4,
        vi: 'Chả Giò / Nem Rán',
        menu: 'usually "Frühlingsrollen" or "Nem"',
        what: 'Crispy fried rolls filled with pork, glass noodles, mushrooms and vegetables. "Nem" is the Northern name and "chả giò" the Southern one, for nearly the same thing.',
        tip: 'Wrap a piece in lettuce with herbs and dip it in nước chấm. That is how they are eaten at home.',
        slug: 'cha-gio',
        cook: 'Crispy spring rolls recipe',
    },
    {
        n: 5,
        vi: 'Bánh Mì',
        menu: 'still written "Banh Mi", sometimes "vietnamesisches Baguette"',
        what: 'A light, crackly baguette with pâté, grilled or cold pork, pickled carrot and radish, cucumber, coriander and chilli. It arrived on German menus later than the others and is now easy to find in big cities.',
        tip: 'The bread should be airy and shatter when you bite it, not chewy like a French baguette.',
        slug: 'banh-mi',
        cook: 'Bánh mì at home with a supermarket baguette',
    },
];

const GLOSSARY = [
    { w: 'Phở', m: 'Flat rice noodles, usually in soup' },
    { w: 'Bún', m: 'Round rice noodles (vermicelli)' },
    { w: 'Cơm', m: 'Cooked rice, a rice dish' },
    { w: 'Bò', m: 'Beef' },
    { w: 'Gà', m: 'Chicken' },
    { w: 'Heo / Lợn', m: 'Pork (South / North)' },
    { w: 'Tôm', m: 'Prawns' },
    { w: 'Vịt', m: 'Duck' },
    { w: 'Chay', m: 'Vegetarian' },
    { w: 'Xào', m: 'Stir-fried' },
    { w: 'Nướng', m: 'Grilled' },
    { w: 'Chiên / Rán', m: 'Fried (South / North)' },
    { w: 'Tái', m: 'Rare (beef in phở)' },
    { w: 'Cay', m: 'Spicy' },
];

const FAQ = [
    {
        q: 'Why are there so many Vietnamese restaurants in Germany?',
        a: 'Germany has one of the largest Vietnamese communities in Europe. In West Germany many came as refugees from the late 1970s, and in East Germany many came as contract workers in the 1980s. After reunification, running a snack bar or restaurant was one of the few ways for many families to build a living, and the restaurants spread from there.',
    },
    {
        q: 'What is the most popular Vietnamese dish in Germany?',
        a: 'Phở and bún bò Nam Bộ are the dishes you find on almost every Vietnamese menu, together with Sommerrollen (gỏi cuốn) and Frühlingsrollen (chả giò or nem).',
    },
    {
        q: 'Is crispy duck (Ente kross) a Vietnamese dish?',
        a: 'Not in the form served in many German Asia restaurants. Crispy duck with sweet sauce and fried noodles with chicken belong to a pan-Asian menu that many restaurants offer alongside Vietnamese dishes. Vietnamese duck dishes are quite different, for example roast duck with ginger fish sauce.',
    },
    {
        q: 'What should I order for a first Vietnamese meal?',
        a: 'Start with Sommerrollen, then either phở or bún bò Nam Bộ. If the menu has a section with Vietnamese names and a short German description, that is usually where the family’s own cooking is.',
    },
];

const SCHEMA = [
    {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'The Five Vietnamese Dishes on Every German Menu',
        description: 'Phở, bún bò Nam Bộ, Sommerrollen, Frühlingsrollen and bánh mì: what they are, how to order them in Germany, and how to cook them at home.',
        image: `https://flavor-nest-vietnam.vercel.app${HERO}`,
        datePublished: '2026-12-29',
        dateModified: '2026-12-29',
        author: { '@type': 'Person', name: 'Quan Huy Nguyen', url: 'https://flavor-nest-vietnam.vercel.app/about' },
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

export default function VietnameseDishesGermanMenusPage() {
    return (
        <article style={{ backgroundColor: '#FAFAF7', color: '#2D1A0E' }}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />

            {/* Hero */}
            <header className="relative flex items-end overflow-hidden" style={{ minHeight: 'min(80vh, 700px)', background: '#2D1A0E' }}>
                <Image src={HERO} alt="A bowl of Hanoi beef phở with herbs and lime" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(45,26,14,0.45) 0%, rgba(45,26,14,0.25) 22%, rgba(45,26,14,0.8) 58%, rgba(45,26,14,0.96) 100%)' }} />
                <motion.div initial={{ y: 24 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="relative mx-auto w-full px-6 pb-14 pt-32 sm:pb-20" style={{ maxWidth: 1100 }}>
                    <p style={{ ...sans, color: '#F5B041', fontSize: 14, fontWeight: 700, margin: '0 0 16px' }}>Vietnamese food in Germany</p>
                    <h1 style={{ ...serif, color: '#fff', fontSize: 'clamp(2.2rem, 6vw, 4.2rem)', fontWeight: 700, lineHeight: 1.08, margin: '0 0 20px', maxWidth: 880 }}>
                        The Five Vietnamese Dishes on Every German Menu
                    </h1>
                    <p style={{ ...sans, color: 'rgba(255,255,255,0.88)', fontSize: 'clamp(1.05rem, 2vw, 1.3rem)', lineHeight: 1.55, margin: '0 0 24px', maxWidth: 660 }}>
                        What they are, how to order them, which dishes are not really Vietnamese, and how to cook all five with a German supermarket.
                    </p>
                    <p style={{ ...sans, color: 'rgba(255,255,255,0.72)', fontSize: 14, margin: 0 }}>By Quan Huy Nguyen · December 29, 2026 · 7 min read</p>
                </motion.div>
            </header>

            <div className="mx-auto px-6 pb-16 pt-14 sm:pt-20" style={{ maxWidth: 740 }}>
                <P lead>
                    Walk down almost any German high street and you will find a Vietnamese restaurant. Open the menu and five dishes are nearly always there. Here is what each one is, what to look for when you order, and how to cook it yourself.
                </P>
                <P>
                    Germany has one of the largest Vietnamese communities in Europe. Many families arrived as refugees in the West from the late 1970s, others as contract workers in the East in the 1980s. After 1990 many of them opened snack bars and restaurants, and Vietnamese food became part of everyday eating in Germany.
                </P>

                <H2 id="five">The five dishes</H2>
                <div className="my-6 flex flex-col gap-5">
                    {DISHES.map(d => (
                        <motion.section key={d.vi} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.5 }}
                            className="rounded-2xl bg-white p-5 sm:p-6" style={{ border: '1px solid rgba(75,46,26,0.12)' }}>
                            <div className="flex items-baseline gap-3">
                                <span aria-hidden style={{ ...serif, fontSize: '2rem', fontWeight: 700, color: '#D97706', lineHeight: 1 }}>{d.n}</span>
                                <h3 style={{ ...serif, fontSize: '1.45rem', fontWeight: 700, margin: 0, lineHeight: 1.2 }}>{d.vi}</h3>
                            </div>
                            <p style={{ ...sans, fontSize: 14, color: '#6B5544', margin: '6px 0 12px' }}>On the menu: {d.menu}</p>
                            <p style={{ ...sans, fontSize: 16, lineHeight: 1.65, margin: '0 0 10px' }}>{d.what}</p>
                            <p style={{ ...sans, fontSize: 16, lineHeight: 1.65, margin: '0 0 14px' }}><strong>Order tip:</strong> {d.tip}</p>
                            <Link href={`/recipes/${d.slug}`} className="hover:underline" style={{ ...sans, fontSize: 15, fontWeight: 700, color: '#B45309', textDecoration: 'none' }}>
                                {d.cook} →
                            </Link>
                        </motion.section>
                    ))}
                </div>

                <H2 id="not-vietnamese">What is on the menu but not really Vietnamese</H2>
                <P>
                    Many restaurants in Germany run two menus in one: their own Vietnamese dishes and a pan-Asian section that customers expected when the restaurants first opened. Crispy duck with sweet sauce (<em>Ente kross</em>), fried noodles with chicken, sweet-and-sour dishes and, more recently, sushi usually belong to that second part.
                </P>
                <P>
                    That is not a criticism. It is how many families kept a business going. But if you want the cooking a Vietnamese family eats at home, look for the dishes with Vietnamese names first, and ask what the staff eat themselves.
                </P>

                <H2 id="glossary">Read the menu: 14 words</H2>
                <P>Most Vietnamese dish names are built from a few words: the noodle or rice, the meat, and how it is cooked. Bún bò, for example, is simply &ldquo;rice noodles with beef&rdquo;.</P>
                <div className="my-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl sm:grid-cols-2" style={{ background: 'rgba(75,46,26,0.12)', border: '1px solid rgba(75,46,26,0.12)' }}>
                    {GLOSSARY.map(g => (
                        <div key={g.w} className="bg-white p-4">
                            <p style={{ ...serif, fontSize: '1.15rem', fontWeight: 700, margin: '0 0 2px' }}>{g.w}</p>
                            <p style={{ ...sans, fontSize: 15, lineHeight: 1.45, color: '#4B2E1A', margin: 0 }}>{g.m}</p>
                        </div>
                    ))}
                </div>
                <P>
                    For a longer list, open the <A href="/menu-decoder">Vietnamese menu decoder</A>. The sauce that comes with half these dishes is explained in <A href="/stories/nuoc-cham-guide">the nước chấm guide</A>.
                </P>

                <H2 id="home">Cooking them at home in Germany</H2>
                <P>
                    All five dishes work with an ordinary supermarket plus fish sauce, rice paper and rice noodles from an Asian shop. Each recipe linked above has a section on where to buy the ingredients in Germany and what to use instead. For shops, see <A href="/stories/where-to-buy-vietnamese-ingredients-germany">where to buy Vietnamese ingredients in Germany</A> (auf Deutsch: <A href="/stories/vietnamesische-zutaten-kaufen">vietnamesische Zutaten kaufen</A>).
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

                <p style={{ ...sans, fontSize: 13, lineHeight: 1.6, color: '#6B5544', margin: '40px 0 0' }}>
                    Photo via Wikimedia Commons: &ldquo;Beef noodle soup (Phở bò) - Pho Hanoi Authentic&rdquo; by Andy Li, CC0.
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
