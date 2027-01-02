'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import NewsletterForm from '@/components/NewsletterForm';

const URL = 'https://flavor-nest-vietnam.vercel.app/stories/tet-2027';
const HERO = '/images/recipes/banh-chung.jpg';

// Midnight 6 February 2027 in Vietnam (UTC+7) = 17:00 UTC on 5 February = 18:00 in Germany (CET)
const TET_UTC = Date.UTC(2027, 1, 5, 17, 0, 0);

const sans = { fontFamily: 'DM Sans, sans-serif' } as const;
const serif = { fontFamily: 'Playfair Display, serif' } as const;

// ── Content ─────────────────────────────────────────────────────────────────

const DATES = [
    { date: 'Sat 30 Jan 2027', lunar: '23rd of the 12th month', name: 'Ông Công Ông Táo', what: 'Families send the Kitchen Gods to heaven to report on the year. Clean the kitchen, offer a small meal, and the Tết countdown has officially begun.' },
    { date: 'Fri 5 Feb 2027', lunar: '29th of the 12th month', name: 'Tất niên & Giao thừa', what: 'The year-end dinner and New Year\'s Eve. There is no "30 Tết" this year: the 12th lunar month has only 29 days. Midnight in Vietnam is 18:00 in Germany.' },
    { date: 'Sat 6 Feb 2027', lunar: '1st of the 1st month', name: 'Mùng 1 Tết', what: 'New Year\'s Day, the start of the Year of the Goat (Đinh Mùi). Wear something new, give lì xì, visit the closest family.' },
    { date: 'Sun 7 – Mon 8 Feb', lunar: '2nd and 3rd day', name: 'Mùng 2 & Mùng 3', what: 'Visiting relatives, friends and teachers. In most families the big cooking is done by now: you eat what you made before Tết.' },
    { date: 'Sat 20 Feb 2027', lunar: '15th of the 1st month', name: 'Rằm tháng Giêng', what: 'The first full moon of the year. Many families make one more offering and a vegetarian meal.' },
];

const PLAN = [
    { when: 'By 16–17 January', title: 'One trip to the Asia-Markt', body: 'Buy the dry and frozen things before the shops get busy: glutinous rice (Klebreis), split mung beans, fish sauce, frozen dong or banana leaves, red lì xì envelopes. Buying your bánh chưng instead? Ask now when it arrives and reserve one.', links: [['Where to buy in Germany', '/stories/where-to-buy-vietnamese-ingredients-germany']] },
    { when: '23–25 January', title: 'Candied fruit (mứt)', body: 'Mứt keeps for weeks in a tin, so it is the first thing to make. Ginger and coconut need only supermarket ingredients.', links: [['Mứt gừng', '/recipes/mut-gung'], ['Mứt dừa', '/recipes/mut-dua']] },
    { when: '27–30 January', title: 'Start the pickles', body: 'Dưa hành needs 5 to 7 days to turn sour. Small shallots from REWE or Lidl, salt and water: that is all.', links: [['Dưa hành', '/recipes/dua-hanh']] },
    { when: '3–4 February', title: 'Rice cakes', body: 'Wrap bánh chưng (North) or bánh tét (South). With a pressure cooker it takes about 3 hours instead of a night by the fire.', links: [['Bánh chưng', '/recipes/banh-chung'], ['Bánh tét', '/recipes/banh-tet']] },
    { when: '4–5 February', title: 'The make-ahead dishes', body: 'Thịt kho hột vịt tastes better on day two. Giò lụa and giò thủ keep for days in the fridge, ready to slice.', links: [['Thịt kho hột vịt', '/recipes/thit-kho-hot-vit'], ['Giò lụa', '/recipes/gio-lua'], ['Giò thủ', '/recipes/gio-thu']] },
    { when: '5 February, afternoon', title: 'Fry, steam and set the table', body: 'Roll and fry chả giò just before dinner, steam xôi gấc for the altar, set out the five-fruit tray. At 18:00 German time it is midnight in Vietnam: call home.', links: [['Chả giò', '/recipes/cha-gio'], ['Xôi gấc', '/recipes/xoi-gac'], ['Full Tết dinner plan', '/stories/tet-dinner-from-supermarket']] },
];

const DISHES = [
    { slug: 'banh-chung', vi: 'Bánh Chưng', en: 'Square sticky rice cake', img: '/images/recipes/banh-chung.jpg' },
    { slug: 'gio-lua', vi: 'Giò Lụa', en: 'Silky pork roll', img: '/images/recipes/gio-lua.jpg' },
    { slug: 'cha-gio', vi: 'Chả Giò', en: 'Crispy fried spring rolls', img: '/images/recipes/cha-gio.jpg' },
    { slug: 'gio-thu', vi: 'Giò Thủ', en: 'Pressed pork head terrine', img: '/images/recipes/gio-thu.jpg' },
    { slug: 'mut-gung', vi: 'Mứt Gừng', en: 'Candied ginger', img: '/images/recipes/mut-gung.jpg' },
    { slug: 'mut-dua', vi: 'Mứt Dừa', en: 'Candied coconut ribbons', img: '/images/recipes/mut-dua.jpg' },
];

const MORE_DISHES = [
    ['Bánh Tét', 'Southern rice log', '/recipes/banh-tet'],
    ['Thịt Kho Hột Vịt', 'Pork & eggs in coconut water', '/recipes/thit-kho-hot-vit'],
    ['Xôi Gấc', 'Red sticky rice for luck', '/recipes/xoi-gac'],
    ['Dưa Hành', 'Pickled shallots', '/recipes/dua-hanh'],
    ['Nem Rán', 'Northern fried rolls', '/recipes/nem-ran'],
    ['Canh Khổ Qua', 'Stuffed bitter melon soup', '/recipes/canh-kho-qua-nhoi-thit'],
    ['Miến Xào', 'Stir-fried glass noodles', '/recipes/mien-xao'],
];

const CUSTOMS = [
    { icon: '🧧', title: 'Lì xì', body: 'Small red envelopes with new banknotes for children and elders, given with a New Year wish. Red envelopes are sold at the Asia-Markt in January; fresh notes are easiest to get from your bank a week before.' },
    { icon: '🚪', title: 'Xông đất', body: 'The first visitor of the new year "opens the earth" for the house. Families ask someone cheerful and lucky to step in first on the morning of the 1st.' },
    { icon: '🧹', title: 'No sweeping on the 1st', body: 'Sweeping on New Year\'s Day sweeps the luck out of the house. Clean everything before Giao thừa, then leave the broom alone.' },
    { icon: '🍊', title: 'Mâm ngũ quả', body: 'A tray of five fruits for the altar. In a German supermarket in February: bananas, a pomelo, clementines with leaves, a mango and a coconut make a beautiful tray.' },
];

const FAQ = [
    { q: 'When is Tết 2027?', a: 'Tết (Vietnamese New Year) 2027 falls on Saturday 6 February 2027. New Year\'s Eve (Giao thừa) is the evening of Friday 5 February. The main celebration is the first three days, 6 to 8 February.' },
    { q: 'What year is 2027 in the Vietnamese zodiac?', a: '2027 is the year of Đinh Mùi, the Year of the Goat. Vietnam uses the goat (con dê) where Chinese calendars often say sheep or ram.' },
    { q: 'Is Tết the same day as Chinese New Year 2027?', a: 'Yes, in 2027 both fall on 6 February. Vietnam calculates the lunar calendar for its own time zone (UTC+7), so in a few rare years the two dates differ by a day.' },
    { q: 'What time is Tết midnight in Germany?', a: 'Midnight on 6 February in Vietnam is 18:00 on Friday 5 February in Germany (CET). That is the moment to call family in Vietnam.' },
    { q: 'Why is there no 30 Tết in 2027?', a: 'Lunar months have 29 or 30 days, depending on when the new moon falls. The last month of the Bính Ngọ year has only 29 days, so New Year\'s Eve is on the 29th of the 12th month.' },
    { q: 'What do Vietnamese people eat at Tết?', a: 'In the North: bánh chưng, giò lụa, thịt đông, dưa hành and xôi gấc. In the South: bánh tét, thịt kho hột vịt, canh khổ qua and pickled vegetables. Many dishes are cooked before Tết, so nobody has to cook during the first days of the year.' },
];

const SCHEMA = [
    {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Tết 2027: When Is Vietnamese New Year and What to Cook',
        description: 'Vietnamese New Year 2027 falls on Saturday 6 February. Key dates, a live countdown, the cooking plan for Tết in Germany and the dishes to make.',
        image: `https://flavor-nest-vietnam.vercel.app${HERO}`,
        datePublished: '2026-12-28',
        dateModified: '2026-12-28',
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

// ── Countdown ───────────────────────────────────────────────────────────────

function Countdown() {
    const [now, setNow] = useState<number | null>(null);
    useEffect(() => {
        setNow(Date.now());
        const id = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(id);
    }, []);

    const left = now === null ? null : Math.max(0, TET_UTC - now);
    const parts = left === null
        ? [['–', 'days'], ['–', 'hours'], ['–', 'min'], ['–', 'sec']]
        : [
            [Math.floor(left / 86400000), 'days'],
            [Math.floor(left / 3600000) % 24, 'hours'],
            [Math.floor(left / 60000) % 60, 'min'],
            [Math.floor(left / 1000) % 60, 'sec'],
        ];

    return (
        <div className="rounded-2xl p-5 sm:p-7" style={{ background: '#2D1A0E', color: '#fff', boxShadow: '0 20px 50px rgba(45,26,14,0.25)' }}>
            <p style={{ ...sans, color: '#F5B041', fontSize: 13, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 14px' }}>
                {left === 0 ? 'Chúc mừng năm mới!' : 'Countdown to Tết 2027'}
            </p>
            <div className="grid grid-cols-4 gap-2 sm:gap-4" aria-live="polite">
                {parts.map(([n, l]) => (
                    <div key={String(l)} className="rounded-xl py-3 text-center sm:py-4" style={{ background: 'rgba(255,255,255,0.07)' }}>
                        <motion.div key={String(n)} initial={{ y: -6, opacity: 0.4 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.25 }}
                            style={{ ...serif, fontSize: 'clamp(1.7rem, 6vw, 2.8rem)', fontWeight: 700, lineHeight: 1 }}>
                            {n}
                        </motion.div>
                        <div style={{ ...sans, fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 6 }}>{l}</div>
                    </div>
                ))}
            </div>
            <p style={{ ...sans, fontSize: 14.5, lineHeight: 1.55, color: 'rgba(255,255,255,0.8)', margin: '14px 0 0' }}>
                To midnight in Vietnam, Saturday 6 February 2027. In Germany that is <strong style={{ color: '#fff' }}>Friday 5 February, 18:00</strong>.
            </p>
        </div>
    );
}

// ── Page ────────────────────────────────────────────────────────────────────

export default function Tet2027Page() {
    return (
        <article style={{ backgroundColor: '#FAFAF7', color: '#2D1A0E' }}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />

            {/* Hero */}
            <header className="relative flex items-end overflow-hidden" style={{ minHeight: 'min(78vh, 680px)', background: '#2D1A0E' }}>
                <Image src={HERO} alt="Square bánh chưng rice cakes wrapped in green leaves for Vietnamese New Year" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(45,26,14,0.45) 0%, rgba(45,26,14,0.3) 25%, rgba(45,26,14,0.82) 60%, rgba(45,26,14,0.97) 100%)' }} />
                <motion.div initial={{ y: 24 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="relative mx-auto w-full px-6 pb-14 pt-32 sm:pb-20" style={{ maxWidth: 1100 }}>
                    <p style={{ ...sans, color: '#F5B041', fontSize: 14, fontWeight: 700, margin: '0 0 16px' }}>Tết 2027 · Year of the Goat</p>
                    <h1 style={{ ...serif, color: '#fff', fontSize: 'clamp(2.2rem, 6vw, 4.2rem)', fontWeight: 700, lineHeight: 1.08, margin: '0 0 20px', maxWidth: 900 }}>
                        Tết 2027: When Is Vietnamese New Year, and What to Cook
                    </h1>
                    <p style={{ ...sans, color: 'rgba(255,255,255,0.88)', fontSize: 'clamp(1.05rem, 2vw, 1.3rem)', lineHeight: 1.55, margin: '0 0 24px', maxWidth: 700 }}>
                        Saturday 6 February 2027. The key dates, a live countdown, and a cooking plan that works in a German kitchen.
                    </p>
                    <p style={{ ...sans, color: 'rgba(255,255,255,0.72)', fontSize: 14, margin: 0 }}>By Quan Huy Nguyen · December 28, 2026 · 6 min read · <Link href="/stories/vietnamesisches-neujahr-2027" lang="de" hrefLang="de" style={{ color: '#F5B041' }}>Auf Deutsch lesen</Link></p>
                </motion.div>
            </header>

            <div className="mx-auto px-6 pb-16 pt-12 sm:pt-16" style={{ maxWidth: 820 }}>
                <div className="mb-8">
                    <Countdown />
                </div>

                <P lead>
                    Tết Nguyên Đán, the Vietnamese Lunar New Year, falls on <strong>Saturday 6 February 2027</strong>. It starts the Year of the Goat, Đinh Mùi. New Year&apos;s Eve is the evening before, Friday 5 February.
                </P>
                <P>
                    For Vietnamese families abroad, Tết is mostly about the food: the dishes you cook in the week before, the smell of bánh chưng, the table you set on the last evening. Below are the dates that matter and a plan for cooking it all in Germany, step by step, without a night by the fire.
                </P>

                {/* Jump links */}
                <nav aria-label="On this page" className="my-8 flex flex-wrap gap-2">
                    {[['#dates', 'Key dates'], ['#plan', 'Cooking plan'], ['#dishes', 'What to cook'], ['#customs', 'Customs'], ['#faq', 'Questions']].map(([h, t]) => (
                        <a key={h} href={h} className="rounded-full px-3.5 py-2 text-[14px] font-semibold transition-colors hover:bg-[#FDE7C7]" style={{ ...sans, background: '#FEF3E2', color: '#92400E', textDecoration: 'none' }}>{t}</a>
                    ))}
                </nav>

                <H2 id="dates">The key dates of Tết 2027</H2>
                <div className="my-6 overflow-hidden rounded-2xl bg-white" style={{ border: '1px solid rgba(75,46,26,0.12)' }}>
                    {DATES.map((d, i) => (
                        <motion.div key={d.name}
                            // slide only, never hide: content stays visible without JS and for crawlers
                            initial={{ x: -10 }} whileInView={{ x: 0 }} viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.4, delay: i * 0.04 }}
                            className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[170px_1fr] sm:gap-5"
                            style={{ borderTop: i ? '1px solid rgba(75,46,26,0.1)' : 'none', background: d.name === 'Mùng 1 Tết' ? '#FFF7ED' : undefined }}>
                            <div>
                                <div style={{ ...sans, fontSize: 16, fontWeight: 700, color: '#B45309' }}>{d.date}</div>
                                <div style={{ ...sans, fontSize: 13, color: '#8B6F5A' }}>{d.lunar}</div>
                            </div>
                            <div>
                                <h3 style={{ ...serif, fontSize: '1.2rem', fontWeight: 700, margin: '0 0 4px' }}>{d.name}</h3>
                                <p style={{ ...sans, fontSize: 16, lineHeight: 1.6, margin: 0 }}>{d.what}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <H2 id="plan">Your Tết cooking plan in Germany</H2>
                <P>Spread over three weeks, nothing is hard. Every step uses a normal supermarket plus one trip to an Asian shop.</P>
                <ol className="relative my-6 list-none p-0" style={{ borderLeft: '2px solid rgba(217,119,6,0.3)', marginLeft: 8 }}>
                    {PLAN.map((s, i) => (
                        <motion.li key={s.when}
                            initial={{ y: 12 }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.4, delay: i * 0.04 }}
                            className="relative mb-6 pl-7">
                            <span aria-hidden className="absolute flex h-7 w-7 items-center justify-center rounded-full" style={{ left: -15, top: 0, background: '#D97706', color: '#fff', ...sans, fontSize: 13, fontWeight: 700 }}>{i + 1}</span>
                            <div className="rounded-2xl bg-white p-5" style={{ border: '1px solid rgba(75,46,26,0.12)' }}>
                                <p style={{ ...sans, fontSize: 13.5, fontWeight: 700, color: '#B45309', margin: '0 0 4px', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{s.when}</p>
                                <h3 style={{ ...serif, fontSize: '1.25rem', fontWeight: 700, margin: '0 0 6px' }}>{s.title}</h3>
                                <p style={{ ...sans, fontSize: 16, lineHeight: 1.65, margin: '0 0 10px' }}>{s.body}</p>
                                <div className="flex flex-wrap gap-2">
                                    {s.links.map(([t, h]) => (
                                        <Link key={h} href={h} className="rounded-full px-3 py-1.5 text-[14px] font-semibold transition-colors hover:bg-[#FDE7C7]" style={{ ...sans, background: '#FEF3E2', color: '#92400E', textDecoration: 'none' }}>{t} →</Link>
                                    ))}
                                </div>
                            </div>
                        </motion.li>
                    ))}
                </ol>

                <H2 id="dishes">What to cook for Tết</H2>
                <P>The classics, each with a version that works with German supermarket ingredients and easy swaps.</P>
                <div className="my-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                    {DISHES.map((d, i) => (
                        <motion.div key={d.slug}
                            initial={{ y: 14 }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.4, delay: (i % 3) * 0.05 }}
                            whileHover={{ y: -4 }}>
                            <Link href={`/recipes/${d.slug}`} className="group block overflow-hidden rounded-2xl bg-white" style={{ border: '1px solid rgba(75,46,26,0.12)', textDecoration: 'none', color: '#2D1A0E' }}>
                                <div className="relative overflow-hidden" style={{ aspectRatio: '4 / 3' }}>
                                    <Image src={d.img} alt={`${d.vi}, ${d.en}`} fill sizes="(max-width: 640px) 50vw, 260px" className="transition-transform duration-500 group-hover:scale-105" style={{ objectFit: 'cover' }} />
                                </div>
                                <div className="p-3 sm:p-4">
                                    <div style={{ ...serif, fontSize: '1.05rem', fontWeight: 700, lineHeight: 1.25 }}>{d.vi}</div>
                                    <div style={{ ...sans, fontSize: 13.5, color: '#6B5544', marginTop: 2 }}>{d.en}</div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
                <div className="my-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {MORE_DISHES.map(([vi, en, h]) => (
                        <Link key={h} href={h} className="flex items-baseline justify-between gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-[#FEF3E2]" style={{ border: '1px solid rgba(75,46,26,0.12)', background: '#fff', textDecoration: 'none', color: '#2D1A0E' }}>
                            <span style={{ ...serif, fontSize: '1.02rem', fontWeight: 700 }}>{vi}</span>
                            <span style={{ ...sans, fontSize: 14, color: '#6B5544', textAlign: 'right' }}>{en} →</span>
                        </Link>
                    ))}
                </div>
                <P>
                    Want the full menu for six people, with one shopping list? Read <A href="/stories/tet-dinner-from-supermarket">Tết dinner from your supermarket</A>. For the meaning behind each dish: <A href="/stories/tet-food-traditions">what Vietnamese families eat at Tết, and why</A>.
                </P>

                <H2 id="customs">Four customs worth keeping abroad</H2>
                <div className="my-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {CUSTOMS.map(c => (
                        <div key={c.title} className="rounded-2xl bg-white p-5" style={{ border: '1px solid rgba(75,46,26,0.12)' }}>
                            <div className="flex items-center gap-3">
                                <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-xl text-[24px]" style={{ background: '#FEF3E2' }}>{c.icon}</span>
                                <h3 style={{ ...serif, fontSize: '1.2rem', fontWeight: 700, margin: 0 }}>{c.title}</h3>
                            </div>
                            <p style={{ ...sans, fontSize: 15.5, lineHeight: 1.6, margin: '12px 0 0' }}>{c.body}</p>
                        </div>
                    ))}
                </div>

                <H2 id="faq">Questions about Tết 2027</H2>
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
                        New recipes with easy swaps, and shopping tips for cooking Vietnamese in Europe, Tết dishes included.
                    </p>
                    <NewsletterForm source="stories" tone="dark" layout="row" />
                </section>

                <p style={{ ...sans, fontSize: 13, lineHeight: 1.6, color: '#6B5544', margin: '40px 0 0' }}>
                    Photos via Wikimedia Commons: bánh chưng by pmquan (CC BY 2.0); giò lụa and giò thủ by Viethavvh (CC BY-SA 4.0); candied ginger by François Nguyen (CC BY 2.0); candied coconut (&ldquo;Ho Chi Minh Trip-197&rdquo;) by amrufm (CC BY 2.0); fried spring rolls by Vyacheslav Argenberg (CC BY 4.0).
                    Lunar dates follow the Vietnamese calendar (UTC+7).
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
    return <h2 id={id} className="scroll-mt-24" style={{ ...serif, fontSize: 'clamp(1.6rem, 4vw, 2.2rem)', fontWeight: 700, lineHeight: 1.2, margin: '48px 0 16px' }}>{children}</h2>;
}
