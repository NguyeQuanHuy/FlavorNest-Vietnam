'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import NewsletterForm from '@/components/NewsletterForm';

const URL = 'https://flavor-nest-vietnam.vercel.app/stories/vietnamesisches-neujahr-2027';
const HERO = '/images/recipes/banh-chung.jpg';

// Midnight 6 February 2027 in Vietnam (UTC+7) = 17:00 UTC on 5 February = 18:00 in Germany (CET)
const TET_UTC = Date.UTC(2027, 1, 5, 17, 0, 0);

const sans = { fontFamily: 'DM Sans, sans-serif' } as const;
const serif = { fontFamily: 'Playfair Display, serif' } as const;

// ── Content ─────────────────────────────────────────────────────────────────

const DATES = [
    {
        "date": "Sa., 30. Jan. 2027",
        "lunar": "23. Tag des 12. Mondmonats",
        "name": "Ông Công Ông Táo",
        "what": "Die Küchengötter reisen in den Himmel und berichten über das Jahr. Man putzt die Küche, stellt ein kleines Essen auf den Altar – ab jetzt läuft der Tết-Countdown."
    },
    {
        "date": "Fr., 5. Feb. 2027",
        "lunar": "29. Tag des 12. Mondmonats",
        "name": "Tất niên & Giao thừa",
        "what": "Das Abschiedsessen des alten Jahres und Silvester. 2027 gibt es keinen „30. Tết“: Der letzte Mondmonat hat nur 29 Tage. Mitternacht in Vietnam ist 18:00 Uhr in Deutschland."
    },
    {
        "date": "Sa., 6. Feb. 2027",
        "lunar": "1. Tag des 1. Mondmonats",
        "name": "Mùng 1 Tết",
        "what": "Neujahrstag, Beginn des Jahres der Ziege (Đinh Mùi). Neue Kleidung, rote Umschläge (lì xì) und Besuch bei der engsten Familie."
    },
    {
        "date": "So., 7. – Mo., 8. Feb.",
        "lunar": "2. und 3. Tag",
        "name": "Mùng 2 & Mùng 3",
        "what": "Besuche bei Verwandten, Freunden und Lehrern. Gekocht wird kaum noch: Man isst, was vor Tết vorbereitet wurde."
    },
    {
        "date": "Sa., 20. Feb. 2027",
        "lunar": "15. Tag des 1. Mondmonats",
        "name": "Rằm tháng Giêng",
        "what": "Der erste Vollmond des Jahres. Viele Familien bringen noch einmal ein Opfer dar und essen vegetarisch."
    }
];

const PLAN = [
    {
        "when": "Bis 16./17. Januar",
        "title": "Einmal in den Asia-Markt",
        "body": "Trockenes und Tiefgekühltes kaufen, bevor es voll wird: Klebreis, geschälte Mungbohnen, Fischsauce, TK-Bananenblätter, rote Lì-xì-Umschläge. Wer bánh chưng lieber kauft, fragt jetzt, wann er geliefert wird, und lässt sich einen zurücklegen.",
        "links": [
            [
                "Wo kauft man was?",
                "/stories/vietnamesische-zutaten-kaufen"
            ]
        ]
    },
    {
        "when": "23.–25. Januar",
        "title": "Kandierte Früchte (mứt)",
        "body": "Mứt hält wochenlang in der Dose und kommt deshalb zuerst. Ingwer und Kokos brauchen nur Zutaten aus dem Supermarkt.",
        "links": [
            [
                "Mứt gừng (Ingwer)",
                "/recipes/mut-gung"
            ],
            [
                "Mứt dừa (Kokos)",
                "/recipes/mut-dua"
            ]
        ]
    },
    {
        "when": "27.–30. Januar",
        "title": "Schalotten einlegen",
        "body": "Dưa hành braucht 5 bis 7 Tage, bis es sauer ist. Kleine Schalotten von REWE oder Lidl, Salz ohne Jod und Wasser – mehr nicht.",
        "links": [
            [
                "Dưa hành",
                "/recipes/dua-hanh"
            ]
        ]
    },
    {
        "when": "3.–4. Februar",
        "title": "Reiskuchen",
        "body": "Bánh chưng (Norden) oder bánh tét (Süden) wickeln. Im Schnellkochtopf dauert es etwa 3 Stunden statt einer Nacht am Feuer.",
        "links": [
            [
                "Bánh chưng",
                "/recipes/banh-chung"
            ],
            [
                "Bánh tét",
                "/recipes/banh-tet"
            ]
        ]
    },
    {
        "when": "4.–5. Februar",
        "title": "Gerichte zum Vorkochen",
        "body": "Thịt kho hột vịt schmeckt am zweiten Tag besser. Giò lụa und giò thủ halten sich tagelang im Kühlschrank.",
        "links": [
            [
                "Thịt kho hột vịt",
                "/recipes/thit-kho-hot-vit"
            ],
            [
                "Giò lụa",
                "/recipes/gio-lua"
            ],
            [
                "Giò thủ",
                "/recipes/gio-thu"
            ]
        ]
    },
    {
        "when": "5. Februar, nachmittags",
        "title": "Frittieren, dämpfen, Tisch decken",
        "body": "Chả giò kurz vor dem Essen frittieren, xôi gấc für den Altar dämpfen, den Früchteteller anrichten. Um 18:00 Uhr deutscher Zeit ist in Vietnam Mitternacht: Zeit, zu Hause anzurufen.",
        "links": [
            [
                "Chả giò (Rezept auf Deutsch)",
                "/stories/fruehlingsrollen-rezept"
            ],
            [
                "Xôi gấc",
                "/recipes/xoi-gac"
            ],
            [
                "Tết-Menü für sechs (Englisch)",
                "/stories/tet-dinner-from-supermarket"
            ]
        ]
    }
];

const DISHES = [
    {
        "slug": "banh-chung",
        "vi": "Bánh Chưng",
        "en": "Quadratischer Klebreiskuchen",
        "img": "/images/recipes/banh-chung.jpg"
    },
    {
        "slug": "gio-lua",
        "vi": "Giò Lụa",
        "en": "Vietnamesische Schweinewurst",
        "img": "/images/recipes/gio-lua.jpg"
    },
    {
        "slug": "cha-gio",
        "vi": "Chả Giò",
        "en": "Knusprige Frühlingsrollen",
        "img": "/images/recipes/cha-gio.jpg"
    },
    {
        "slug": "gio-thu",
        "vi": "Giò Thủ",
        "en": "Vietnamesischer Presskopf",
        "img": "/images/recipes/gio-thu.jpg"
    },
    {
        "slug": "mut-gung",
        "vi": "Mứt Gừng",
        "en": "Kandierter Ingwer",
        "img": "/images/recipes/mut-gung.jpg"
    },
    {
        "slug": "mut-dua",
        "vi": "Mứt Dừa",
        "en": "Kandierte Kokosstreifen",
        "img": "/images/recipes/mut-dua.jpg"
    }
];

const MORE_DISHES = [
    [
        "Bánh Tét",
        "Klebreisrolle aus dem Süden",
        "/recipes/banh-tet"
    ],
    [
        "Thịt Kho Hột Vịt",
        "Schweinebauch & Eier in Kokoswasser",
        "/recipes/thit-kho-hot-vit"
    ],
    [
        "Xôi Gấc",
        "Roter Klebreis für Glück",
        "/recipes/xoi-gac"
    ],
    [
        "Dưa Hành",
        "Eingelegte Schalotten",
        "/recipes/dua-hanh"
    ],
    [
        "Nem Rán",
        "Frühlingsrollen – Rezept auf Deutsch",
        "/stories/fruehlingsrollen-rezept"
    ],
    [
        "Canh Khổ Qua",
        "Gefüllte Bittermelonen-Suppe",
        "/recipes/canh-kho-qua-nhoi-thit"
    ],
    [
        "Miến Xào",
        "Gebratene Glasnudeln mit Schwein",
        "/recipes/mien-xao"
    ]
];

const CUSTOMS = [
    {
        "icon": "🧧",
        "title": "Lì xì",
        "body": "Kleine rote Umschläge mit neuen Geldscheinen für Kinder und Ältere, überreicht mit einem Neujahrswunsch. Die Umschläge gibt es im Januar im Asia-Markt, frische Scheine am einfachsten eine Woche vorher bei der Bank."
    },
    {
        "icon": "🚪",
        "title": "Xông đất",
        "body": "Der erste Besuch des neuen Jahres „öffnet die Erde“ für das Haus. Familien bitten jemanden mit fröhlichem Wesen, am Morgen des 1. Tages als Erster einzutreten."
    },
    {
        "icon": "🧹",
        "title": "Am 1. Tag nicht fegen",
        "body": "Wer am Neujahrstag fegt, fegt das Glück aus dem Haus. Also vor Giao thừa gründlich putzen und den Besen dann stehen lassen."
    },
    {
        "icon": "🍊",
        "title": "Mâm ngũ quả",
        "body": "Ein Teller mit fünf Früchten für den Altar. Im deutschen Supermarkt im Februar: Bananen, eine Pomelo, Clementinen mit Blatt, eine Mango und eine Kokosnuss – das ergibt einen schönen Teller."
    }
];

const FAQ = [
    {
        "q": "Wann ist das vietnamesische Neujahr 2027?",
        "a": "Tết, das vietnamesische Neujahrsfest, fällt 2027 auf Samstag, den 6. Februar. Silvester (Giao thừa) ist am Abend von Freitag, dem 5. Februar. Gefeiert wird vor allem an den ersten drei Tagen, vom 6. bis 8. Februar."
    },
    {
        "q": "Welches Tierkreiszeichen hat 2027?",
        "a": "2027 ist das Jahr Đinh Mùi, das Jahr der Ziege. Vietnam verwendet die Ziege (con dê), während chinesische Kalender oft vom Schaf sprechen."
    },
    {
        "q": "Ist Tết am selben Tag wie das chinesische Neujahr 2027?",
        "a": "Ja, 2027 fallen beide auf den 6. Februar. Vietnam berechnet den Mondkalender für die eigene Zeitzone (UTC+7), deshalb können die Daten in seltenen Jahren um einen Tag auseinanderliegen."
    },
    {
        "q": "Wann ist Mitternacht in Vietnam nach deutscher Zeit?",
        "a": "Mitternacht am 6. Februar in Vietnam ist Freitag, der 5. Februar, um 18:00 Uhr in Deutschland (MEZ). Der richtige Moment, um bei der Familie in Vietnam anzurufen."
    },
    {
        "q": "Was isst man in Vietnam zu Tết?",
        "a": "Im Norden bánh chưng, giò lụa, thịt đông, dưa hành und xôi gấc. Im Süden bánh tét, thịt kho hột vịt, Bittermelonen-Suppe und eingelegtes Gemüse. Vieles wird vor dem Fest gekocht, damit in den ersten Tagen des Jahres niemand kochen muss."
    },
    {
        "q": "Wo feiert man Tết in Deutschland?",
        "a": "Vor allem in der Familie. In Städten mit großer vietnamesischer Gemeinde wie Berlin, Leipzig oder Hamburg veranstalten Vereine, Pagoden und das Dong Xuan Center in Berlin oft eigene Tết-Feiern; die Termine stehen meist erst im Januar fest."
    }
];

const SCHEMA = [
    {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Vietnamesisches Neujahr 2027 (Tết): Datum, Bräuche und was man kocht',
        inLanguage: 'de-DE',
        description: 'Tết 2027 fällt auf Samstag, den 6. Februar. Alle Termine, ein Countdown, ein Kochplan für Tết in Deutschland und die wichtigsten Gerichte.',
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
        ? [['–', 'Tage'], ['–', 'Std.'], ['–', 'Min.'], ['–', 'Sek.']]
        : [
            [Math.floor(left / 86400000), 'Tage'],
            [Math.floor(left / 3600000) % 24, 'Std.'],
            [Math.floor(left / 60000) % 60, 'Min.'],
            [Math.floor(left / 1000) % 60, 'Sek.'],
        ];

    return (
        <div className="rounded-2xl p-5 sm:p-7" style={{ background: '#2D1A0E', color: '#fff', boxShadow: '0 20px 50px rgba(45,26,14,0.25)' }}>
            <p style={{ ...sans, color: '#F5B041', fontSize: 13, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 14px' }}>
                {left === 0 ? 'Chúc mừng năm mới!' : 'Countdown bis Tết 2027'}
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
                Bis Mitternacht in Vietnam am Samstag, 6. Februar 2027. In Deutschland ist das <strong style={{ color: '#fff' }}>Freitag, 5. Februar, 18:00 Uhr</strong>.
            </p>
        </div>
    );
}

// ── Page ────────────────────────────────────────────────────────────────────

export default function VietnamesischesNeujahr2027Page() {
    return (
        <article lang="de" style={{ backgroundColor: '#FAFAF7', color: '#2D1A0E' }}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />

            {/* Hero */}
            <header className="relative flex items-end overflow-hidden" style={{ minHeight: 'min(78vh, 680px)', background: '#2D1A0E' }}>
                <Image src={HERO} alt="Bánh chưng, quadratischer Klebreiskuchen zum vietnamesischen Neujahr, in Stücke geschnitten" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(45,26,14,0.45) 0%, rgba(45,26,14,0.3) 25%, rgba(45,26,14,0.82) 60%, rgba(45,26,14,0.97) 100%)' }} />
                <motion.div initial={{ y: 24 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="relative mx-auto w-full px-6 pb-14 pt-32 sm:pb-20" style={{ maxWidth: 1100 }}>
                    <p style={{ ...sans, color: '#F5B041', fontSize: 14, fontWeight: 700, margin: '0 0 16px' }}>Tết 2027 · Jahr der Ziege</p>
                    <h1 style={{ ...serif, color: '#fff', fontSize: 'clamp(2.2rem, 6vw, 4.2rem)', fontWeight: 700, lineHeight: 1.08, margin: '0 0 20px', maxWidth: 900 }}>
                        Vietnamesisches Neujahr 2027: Wann ist Tết, und was kocht man?
                    </h1>
                    <p style={{ ...sans, color: 'rgba(255,255,255,0.88)', fontSize: 'clamp(1.05rem, 2vw, 1.3rem)', lineHeight: 1.55, margin: '0 0 24px', maxWidth: 700 }}>
                        Samstag, 6. Februar 2027. Alle wichtigen Termine, ein Live-Countdown und ein Kochplan, der in einer deutschen Küche funktioniert.
                    </p>
                    <p style={{ ...sans, color: 'rgba(255,255,255,0.72)', fontSize: 14, margin: 0 }}>Von Quan Huy Nguyen · 29. Dezember 2026 · 6 Min. Lesezeit · <Link href="/stories/tet-2027" lang="en" hrefLang="en" style={{ color: '#F5B041' }}>English version</Link></p>
                </motion.div>
            </header>

            <div className="mx-auto px-6 pb-16 pt-12 sm:pt-16" style={{ maxWidth: 820 }}>
                <div className="mb-8">
                    <Countdown />
                </div>

                <P lead>
                    Tết Nguyên Đán, das vietnamesische Neujahrsfest nach dem Mondkalender, fällt 2027 auf <strong>Samstag, den 6. Februar</strong>. Es beginnt das Jahr der Ziege, Đinh Mùi. Silvester ist am Abend davor, Freitag, 5. Februar.
                </P>
                <P>
                    Für vietnamesische Familien in Deutschland ist Tết vor allem ein Fest des Essens: die Gerichte, die man in der Woche davor kocht, der Duft von bánh chưng, der gedeckte Tisch am letzten Abend des Jahres. Hier stehen die wichtigen Termine und ein Plan, wie man alles in Deutschland kocht – Schritt für Schritt, mit Zutaten aus dem Supermarkt und einem Besuch im Asia-Markt. Die verlinkten Rezepte sind auf Englisch.
                </P>

                {/* Jump links */}
                <nav aria-label="On this page" className="my-8 flex flex-wrap gap-2">
                    {[['#dates', 'Termine'], ['#plan', 'Kochplan'], ['#dishes', 'Was man kocht'], ['#customs', 'Bräuche'], ['#faq', 'Fragen']].map(([h, t]) => (
                        <a key={h} href={h} className="rounded-full px-3.5 py-2 text-[14px] font-semibold transition-colors hover:bg-[#FDE7C7]" style={{ ...sans, background: '#FEF3E2', color: '#92400E', textDecoration: 'none' }}>{t}</a>
                    ))}
                </nav>

                <H2 id="dates">Die wichtigsten Termine von Tết 2027</H2>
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

                <H2 id="plan">Dein Tết-Kochplan für Deutschland</H2>
                <P>Auf drei Wochen verteilt ist nichts davon schwer. Jeder Schritt klappt mit einem normalen Supermarkt und einem Einkauf im Asia-Markt.</P>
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

                <H2 id="dishes">Was man zu Tết kocht</H2>
                <P>Die Klassiker, jeweils mit Einkaufstipps für Deutschland und einfachen Alternativen (Rezepte auf Englisch).</P>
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
                    Das ganze Menü für sechs Personen mit Einkaufsliste: <A href="/stories/tet-dinner-from-supermarket">Tết dinner from your supermarket</A> (Englisch). Was die Gerichte bedeuten: <A href="/stories/tet-food-traditions">What Vietnamese families eat at Tết</A>.
                </P>

                <H2 id="customs">Vier Bräuche, die man auch in Deutschland pflegen kann</H2>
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

                <H2 id="faq">Fragen zu Tết 2027</H2>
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
                    <h2 style={{ ...serif, fontSize: 'clamp(1.4rem, 3.5vw, 1.8rem)', fontWeight: 700, lineHeight: 1.25, margin: '0 0 10px' }}>Vietnamesisch kochen mit Zutaten aus dem Supermarkt</h2>
                    <p style={{ ...sans, fontSize: 16, lineHeight: 1.6, color: 'rgba(255,255,255,0.82)', margin: '0 0 18px' }}>
                        Neue Rezepte mit einfachen Alternativen und Einkaufstipps für vietnamesisches Kochen in Europa. Der Newsletter erscheint auf Englisch.
                    </p>
                    <NewsletterForm source="stories" tone="dark" layout="row" />
                </section>

                <p style={{ ...sans, fontSize: 13, lineHeight: 1.6, color: '#6B5544', margin: '40px 0 0' }}>
                    Fotos über Wikimedia Commons: bánh chưng by pmquan (CC BY 2.0); giò lụa and giò thủ by Viethavvh (CC BY-SA 4.0); candied ginger by François Nguyen (CC BY 2.0); candied coconut (&ldquo;Ho Chi Minh Trip-197&rdquo;) by amrufm (CC BY 2.0); fried spring rolls by Vyacheslav Argenberg (CC BY 4.0).
                    Die Mondkalender-Daten folgen dem vietnamesischen Kalender (UTC+7).
                </p>
                <p style={{ margin: '32px 0 0', textAlign: 'center' }}>
                    <Link href="/stories" style={{ ...sans, color: '#B45309', fontWeight: 700, fontSize: 15 }}>← Alle Geschichten</Link>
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
