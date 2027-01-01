'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import NewsletterForm from '@/components/NewsletterForm';

const URL = 'https://flavor-nest-vietnam.vercel.app/stories/vietnamesische-zutaten-kaufen';
const HERO = '/images/stories/cho-rau-ha-noi.jpg';

const sans = { fontFamily: 'DM Sans, sans-serif' } as const;
const serif = { fontFamily: 'Playfair Display, serif' } as const;

// ── Content ─────────────────────────────────────────────────────────────────

const SHOPS = [
    {
        "icon": "🛒",
        "name": "Der normale Supermarkt",
        "where": "REWE, Edeka, Kaufland, Globus",
        "good": "Fleisch, Eier, Koriander und Minze, Limetten, Chilis, Schalotten, Ingwer, Jasminreis. Größere Märkte haben ein Asia- oder Weltküche-Regal mit Reispapier, Reisnudeln, Kokosmilch und manchmal Fischsauce.",
        "tip": "Große Märkte führen viel mehr als kleine Stadtfilialen. Wenn der REWE City um die Ecke nichts hat, lohnt sich der große Markt am Stadtrand."
    },
    {
        "icon": "🏷️",
        "name": "Discounter",
        "where": "Lidl, Aldi Nord, Aldi Süd, Penny, Netto",
        "good": "Günstige Basics: Reis, Kokosmilch, Frühlingszwiebeln, Chilis, Limetten. Ein paar Mal im Jahr gibt es Asia-Wochen (bei Lidl mit der Marke Vitasia) mit zusätzlichen Nudeln, Saucen und TK-Teigtaschen.",
        "tip": "Aktionsware ist schnell weg. Vor dem Einkauf lohnt ein Blick in den Prospekt."
    },
    {
        "icon": "🏮",
        "name": "Asia-Supermärkte",
        "where": "Go Asia (rund 80 Filialen, vor allem in größeren Städten) und unabhängige Asia-Märkte",
        "good": "Alles, was dem Supermarkt fehlt: Fischsauce in mehreren Qualitäten, Reispapier in jeder Größe, bánh-phở- und bún-Nudeln, Thai-Basilikum, TK-Zitronengras und Bananenblätter, Knochen für Brühe und im Januar die Tết-Reiskuchen.",
        "tip": "Kleine Läden, die von vietnamesischen Familien geführt werden, haben oft frischere Kräuter und mehr vietnamesische Saisonware als die großen Ketten. Einfach fragen – die meisten helfen gern."
    },
    {
        "icon": "🏬",
        "name": "Vietnamesische Großmärkte",
        "where": "Dong Xuan Center, Herzbergstraße, Berlin-Lichtenberg",
        "good": "Oft als größter vietnamesischer Großmarkt Europas bezeichnet: mehrere Hallen mit Lebensmitteln, Metzgern, frischen Kräutern, Küchengeräten und kleinen Restaurants. Das Nächste an einem Markt in Hanoi.",
        "tip": "Ein Ausflug wert, wenn man in Berlin wohnt oder zu Besuch ist. Erst eine Schüssel bún essen, dann einkaufen – danach erkennt man im Regal viel mehr wieder."
    },
    {
        "icon": "📦",
        "name": "Online-Shops",
        "where": "Asia-Onlineshops und Marktplätze mit Versand innerhalb Deutschlands",
        "good": "Haltbare Ware: Fischsauce, Reispapier, Nudeln, getrocknete Gewürze, ein Mörser, ein Phin-Kaffeefilter. Praktisch, wenn der nächste Asia-Markt eine Stunde entfernt ist.",
        "tip": "Frische Kräuter besser nicht online bestellen, sie überstehen den Versand selten. Mindesthaltbarkeitsdatum (MHD) und Versandkosten prüfen."
    }
];

const WHERE = [
    {
        "what": "Fischsauce",
        "super": "Manchmal, im Asia-Regal",
        "asia": "Immer, mehrere Qualitäten",
        "note": "Das Einzige, wofür sich ein extra Weg lohnt."
    },
    {
        "what": "Reispapier, Reisnudeln",
        "super": "Oft, 1–2 Sorten",
        "asia": "Jede Größe und Form",
        "note": "Reispapier für Sommerrollen: 22 cm."
    },
    {
        "what": "Koriander, Minze",
        "super": "Ja, Kräuterregal",
        "asia": "Ja, größere Bunde",
        "note": "Kräutertöpfe halten auf der Fensterbank länger."
    },
    {
        "what": "Thai-Basilikum, Shiso, rau răm",
        "super": "Selten",
        "asia": "Oft",
        "note": "Fragen, an welchem Tag frische Kräuter kommen, und dann einkaufen."
    },
    {
        "what": "Zitronengras, Galgant",
        "super": "Nur große Märkte",
        "asia": "Frisch und tiefgekühlt",
        "note": "TK-Zitronengras, fertig gehackt, spart viel Zeit."
    },
    {
        "what": "Schweinebauch, Rinderhesse, Knochen",
        "super": "An der Fleischtheke",
        "asia": "Oft, schon für Brühe geschnitten",
        "note": "Einfach fragen: „Schweinebauch mit Schwarte“, „Markknochen“."
    },
    {
        "what": "Bananenblätter, Pandan",
        "super": "Nein",
        "asia": "Tiefkühlregal",
        "note": "Für bánh tét, giò lụa und gedämpfte Kuchen."
    },
    {
        "what": "Bánh chưng, giò lụa, mứt",
        "super": "Nein",
        "asia": "In den Wochen vor Tết",
        "note": "Im Laden fragen, wann die Ware erwartet wird."
    }
];

const WORDS = [
    {
        "vi": "Nước mắm",
        "en": "Englisch: fish sauce",
        "de": "Fischsauce"
    },
    {
        "vi": "Bánh tráng",
        "en": "Englisch: rice paper",
        "de": "Reispapier"
    },
    {
        "vi": "Bánh phở",
        "en": "Englisch: flat rice noodles",
        "de": "Reisbandnudeln"
    },
    {
        "vi": "Bún",
        "en": "Englisch: rice vermicelli",
        "de": "Reisnudeln (dünn)"
    },
    {
        "vi": "Gạo nếp",
        "en": "Englisch: glutinous / sweet rice",
        "de": "Klebreis"
    },
    {
        "vi": "Sả",
        "en": "Englisch: lemongrass",
        "de": "Zitronengras"
    },
    {
        "vi": "Riềng",
        "en": "Englisch: galangal",
        "de": "Galgant"
    },
    {
        "vi": "Ngò / rau mùi",
        "en": "Englisch: coriander",
        "de": "Koriander"
    },
    {
        "vi": "Húng quế",
        "en": "Englisch: Thai basil",
        "de": "Thai-Basilikum"
    },
    {
        "vi": "Giá",
        "en": "Englisch: bean sprouts",
        "de": "Mungbohnensprossen"
    },
    {
        "vi": "Hành lá",
        "en": "Englisch: spring onions",
        "de": "Frühlingszwiebeln"
    },
    {
        "vi": "Chanh",
        "en": "Englisch: limes",
        "de": "Limetten"
    },
    {
        "vi": "Thịt ba chỉ",
        "en": "Englisch: pork belly",
        "de": "Schweinebauch mit Schwarte"
    },
    {
        "vi": "Bắp bò",
        "en": "Englisch: beef shank",
        "de": "Rinderhesse / Beinscheibe"
    },
    {
        "vi": "Lá chuối",
        "en": "Englisch: banana leaves",
        "de": "Bananenblätter (TK)"
    }
];

const FAQ = [
    {
        "q": "Gibt es in meiner Stadt einen vietnamesischen Supermarkt?",
        "a": "Die meisten deutschen Universitätsstädte haben mindestens einen Asia-Markt, und viele werden von vietnamesischen Familien geführt. In der Karten-App nach „Asia Markt“ oder „Asia Supermarkt“ plus Ort suchen. Berlin, Leipzig und andere große Städte im Osten haben besonders große vietnamesische Gemeinden, weil viele Vietnamesen vor 1990 als Vertragsarbeiter in die DDR kamen."
    },
    {
        "q": "Gibt es bei Lidl und Aldi Fischsauce?",
        "a": "Nicht zuverlässig. Sie taucht manchmal in den Asia-Wochen auf, gehört aber nicht überall zum festen Sortiment. Große REWE-, Edeka- und Kaufland-Märkte sind die bessere Wahl, ein Asia-Markt die sichere."
    },
    {
        "q": "Kann man für vietnamesische Gerichte thailändische Fischsauce nehmen?",
        "a": "Ja, zum Kochen und für Marinaden. Thailändische und vietnamesische Fischsauce werden gleich hergestellt, aus Sardellen und Salz. Für den Dip nước chấm, wo man sie am meisten schmeckt, ist eine vietnamesische Flasche mit etwa 30 bis 40 °N runder und weniger scharf."
    },
    {
        "q": "Bekommt man frische vietnamesische Kräuter auch im Winter?",
        "a": "Ja, aber weniger. Koriander und Minze gibt es das ganze Jahr in jedem Supermarkt. Thai-Basilikum und Shiso kommen auch im Winter in die Asia-Märkte, nur seltener und teurer. Am besten mitnehmen, wenn man sie sieht, und in einer Dose mit feuchtem Küchenpapier aufbewahren."
    },
    {
        "q": "Was kauft man beim ersten Besuch im Asia-Markt?",
        "a": "Fischsauce, Reispapier, eine Packung Reisbandnudeln, eine Packung dünne Reisnudeln und einen Beutel TK-Zitronengras. Mit diesen fünf Dingen und einem normalen Supermarkt kann man die meisten Rezepte auf dieser Seite kochen."
    }
];

const SCHEMA = [
    {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Vietnamesische Zutaten kaufen: Wo man in Deutschland was findet',
        inLanguage: 'de-DE',
        description: 'Wo es in Deutschland vietnamesische Zutaten gibt: Supermarkt, Discounter, Asia-Markt, Dong Xuan Center und Online-Shops – mit Wortliste und Fischsauce-Etiketten erklärt.',
        image: `https://flavor-nest-vietnam.vercel.app${HERO}`,
        datePublished: '2026-12-29',
        dateModified: '2026-12-29',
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

export default function VietnamesischeZutatenKaufenPage() {
    return (
        <article lang="de" style={{ backgroundColor: '#FAFAF7', color: '#2D1A0E' }}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />

            {/* Hero */}
            <header className="relative flex items-end overflow-hidden" style={{ minHeight: 'min(80vh, 700px)', background: '#2D1A0E' }}>
                <Image src={HERO} alt="Bunde frischer Kräuter und Gemüse auf einem Morgenmarkt in Hanoi" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(45,26,14,0.5) 0%, rgba(45,26,14,0.3) 22%, rgba(45,26,14,0.8) 58%, rgba(45,26,14,0.96) 100%)' }} />
                <motion.div initial={{ y: 24 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="relative mx-auto w-full px-6 pb-14 pt-32 sm:pb-20" style={{ maxWidth: 1100 }}>
                    <p style={{ ...sans, color: '#F5B041', fontSize: 14, fontWeight: 700, margin: '0 0 16px' }}>Einkaufsguide · Deutschland</p>
                    <h1 style={{ ...serif, color: '#fff', fontSize: 'clamp(2.2rem, 6vw, 4.2rem)', fontWeight: 700, lineHeight: 1.08, margin: '0 0 20px', maxWidth: 880 }}>
                        Vietnamesische Zutaten kaufen: Wo man in Deutschland was findet
                    </h1>
                    <p style={{ ...sans, color: 'rgba(255,255,255,0.88)', fontSize: 'clamp(1.05rem, 2vw, 1.3rem)', lineHeight: 1.55, margin: '0 0 24px', maxWidth: 680 }}>
                        Was der normale Supermarkt schon hat, wofür man einmal in den Asia-Markt muss – und die Wörter, mit denen man es findet.
                    </p>
                    <p style={{ ...sans, color: 'rgba(255,255,255,0.72)', fontSize: 14, margin: 0 }}>Von Quan Huy Nguyen · 29. Dezember 2026 · 8 Min. Lesezeit · <Link href="/stories/where-to-buy-vietnamese-ingredients-germany" lang="en" hrefLang="en" style={{ color: '#F5B041' }}>English version</Link></p>
                </motion.div>
            </header>

            <div className="mx-auto px-6 pb-16 pt-14 sm:pt-20" style={{ maxWidth: 760 }}>
                <P lead>
                    Das meiste für ein vietnamesisches Essen liegt schon im deutschen Supermarkt: Schweinefleisch, Eier, Reis, Limetten, Chilis, Schalotten, Koriander und Minze. Der Rest, vor allem Fischsauce, passt in eine Tüte aus dem Asia-Markt und hält monatelang.
                </P>
                <P>
                    Dieser Guide sortiert die Läden danach, wofür sie gut sind. Das Sortiment ist von Filiale zu Filiale verschieden – also eher eine Landkarte als ein Versprechen. Die verlinkten Rezepte sind auf Englisch.
                </P>

                {/* Jump links */}
                <nav aria-label="Auf dieser Seite" className="my-8 flex flex-wrap gap-2">
                    {[['#shops', 'Fünf Orte zum Einkaufen'], ['#what-where', 'Was gibt es wo?'], ['#words', 'Wörter für den Einkauf'], ['#fish-sauce', 'Fischsauce-Etikett lesen'], ['#tet', 'Einkaufen für Tết 2027'], ['#faq', 'Fragen']].map(([h, t]) => (
                        <a key={h} href={h} className="rounded-full px-3.5 py-2 text-[14px] font-semibold transition-colors hover:bg-[#FDE7C7]" style={{ ...sans, background: '#FEF3E2', color: '#92400E', textDecoration: 'none' }}>{t}</a>
                    ))}
                </nav>

                <H2 id="shops">Fünf Orte zum Einkaufen</H2>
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
                            <p style={{ ...sans, fontSize: 16.5, lineHeight: 1.65, margin: '14px 0 10px' }}><strong>Gut für:</strong> {s.good}</p>
                            <p className="rounded-xl px-4 py-3" style={{ ...sans, fontSize: 15.5, lineHeight: 1.55, margin: 0, background: '#FFFBF3', border: '1px dashed rgba(217,119,6,0.35)' }}>
                                <span aria-hidden>💡 </span>{s.tip}
                            </p>
                        </motion.section>
                    ))}
                </div>

                <H2 id="what-where">Was gibt es wo?</H2>
                <P>Die Kurzfassung. Steht beim Supermarkt &bdquo;Manchmal&ldquo;, zuerst dort schauen und den Asia-Markt als Plan B behalten.</P>
                <div className="my-6 overflow-x-auto rounded-2xl bg-white" style={{ border: '1px solid rgba(75,46,26,0.12)' }}>
                    <table className="w-full min-w-[620px] border-collapse text-left" style={{ ...sans, fontSize: 15 }}>
                        <thead>
                            <tr style={{ background: '#FEF3E2', color: '#4B2E1A' }}>
                                <th scope="col" className="px-4 py-3 font-bold">Zutat</th>
                                <th scope="col" className="px-4 py-3 font-bold">Supermarkt</th>
                                <th scope="col" className="px-4 py-3 font-bold">Asia-Markt</th>
                                <th scope="col" className="px-4 py-3 font-bold">Gut zu wissen</th>
                            </tr>
                        </thead>
                        <tbody>
                            {WHERE.map(r => (
                                <tr key={r.what} style={{ borderTop: '1px solid rgba(75,46,26,0.1)' }}>
                                    <th scope="row" className="px-4 py-3 font-semibold" style={{ color: '#2D1A0E' }}>{r.what}</th>
                                    <td className="px-4 py-3" style={{ color: r.super === 'Nein' || r.super === 'Selten' ? '#9A8573' : '#2D1A0E' }}>{r.super}</td>
                                    <td className="px-4 py-3">{r.asia}</td>
                                    <td className="px-4 py-3" style={{ color: '#6B5544' }}>{r.note}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <P>
                    Etwas gar nicht zu finden? Unsere <A href="/ingredients">Ersatz-Liste</A> zeigt Alternativen, und der{' '}
                    <A href="/how-to/vietnamese-pantry">Vorratsguide</A> erklärt, wofür jede Grundzutat da ist (beide auf Englisch).
                    {' '}Zum Ausprobieren auf Deutsch: <A href="/stories/pho-rezept">Pho</A>, <A href="/stories/banh-mi-rezept">Bánh mì</A>, <A href="/stories/fruehlingsrollen-rezept">Frühlingsrollen</A>, <A href="/stories/sommerrollen-rezept">Sommerrollen</A> und <A href="/stories/bun-bo-nam-bo-rezept">Bún bò Nam Bộ</A>.
                </P>

                <H2 id="words">Wörter für den Einkauf</H2>
                <P>Etiketten im Asia-Markt sind oft auf Vietnamesisch, Thailändisch oder Chinesisch, mit einem deutschen Aufkleber hinten. Diese Wörter helfen beim Suchen – oder man zeigt sie einfach auf dem Handy.</P>
                <div className="my-6 overflow-hidden rounded-2xl bg-white" style={{ border: '1px solid rgba(75,46,26,0.12)' }}>
                    {WORDS.map((w, i) => (
                        <div key={w.vi} className="grid grid-cols-1 gap-0.5 px-4 py-3 sm:grid-cols-[1fr_1fr_1.3fr] sm:gap-4" style={{ borderTop: i ? '1px solid rgba(75,46,26,0.1)' : 'none' }}>
                            <span style={{ ...serif, fontSize: 16.5, fontWeight: 700 }}>{w.vi}</span>
                            <span style={{ ...sans, fontSize: 15, color: '#6B5544' }}>{w.en}</span>
                            <span lang="de" style={{ ...sans, fontSize: 15.5, fontWeight: 700, color: '#92400E' }}>{w.de}</span>
                        </div>
                    ))}
                </div>

                <H2 id="fish-sauce">Wie man ein Fischsauce-Etikett liest</H2>
                <P>
                    Vietnamesische Fischsaucen tragen eine Zahl mit <strong>°N</strong>, zum Beispiel 30 °N oder 40 °N. Das ist der Gesamtstickstoff in Gramm pro Liter, ein Maß dafür, wie viel Fischeiweiß in der Flasche steckt. Höher heißt konzentrierter, würziger und meist teurer.
                </P>
                <ul className="my-6 list-none p-0" style={{ ...sans, fontSize: 16.5, lineHeight: 1.6 }}>
                    {[
                        ['Etwa 20–25 °N', 'Vor allem salzig, oft verdünnt. Zum Kochen in Ordnung, im Dip flach.'],
                        ['Etwa 30–35 °N', 'Der Alltagsstandard für Kochen, Marinaden und nước chấm.'],
                        ['Ab 40 °N', 'Erste Pressung, „nước mắm nhỉ“. Kräftig und rund: sparsam verwenden, am besten im Dip.'],
                    ].map(([h, t]) => (
                        <li key={h} className="mb-3 rounded-xl bg-white px-4 py-3" style={{ border: '1px solid rgba(75,46,26,0.1)' }}>
                            <strong style={{ color: '#92400E' }}>{h}:</strong> {t}
                        </li>
                    ))}
                </ul>
                <P>
                    Dann die Flasche umdrehen. Eine gute Fischsauce hat wenige Zutaten: Sardellen und Salz, manchmal etwas Zucker. Eine lange Liste mit Geschmacksverstärkern und Farbstoff deutet meist auf eine günstige Mischung hin. Mehr dazu (Englisch): <A href="/stories/the-soul-of-vietnamese-cooking-fish-sauce">the soul of Vietnamese cooking: fish sauce</A>.
                </P>

                <H3>Das Tiefkühlregal ist dein Freund</H3>
                <P>
                    Manches, was frisch schwer zu finden ist, gibt es tiefgekühlt leicht: gehacktes Zitronengras, Bananenblätter, Pandanblätter, geriebene Kokosnuss und sogar einige vietnamesische Kräuter. TK-Zitronengras kommt direkt in Marinaden und Brühen, Bananenblätter brauchen nur kurz heißes Wasser, bevor man sie faltet.
                </P>

                <H2 id="tet">Einkaufen für Tết 2027</H2>
                <P>
                    Tết, das vietnamesische Neujahr, fällt 2027 auf Samstag, den 6. Februar. Asia-Märkte bekommen in den Wochen davor bánh chưng, bánh tét, giò lụa und kandierte Früchte, und das letzte Wochenende ist voll. Trockenware bis Mitte Januar kaufen und fragen, wann die Reiskuchen kommen, damit man sich einen zurücklegen lassen kann.
                </P>
                <P>
                    Alle Termine, ein Countdown und ein Kochplan stehen in <A href="/stories/vietnamesisches-neujahr-2027">Vietnamesisches Neujahr 2027</A>. Die Klassiker zum Selbermachen (Englisch): <A href="/recipes/banh-chung">bánh chưng</A>, <A href="/recipes/banh-tet">bánh tét</A>, <A href="/recipes/gio-lua">giò lụa</A>, <A href="/recipes/dua-hanh">dưa hành</A>, <A href="/recipes/mut-gung">mứt gừng</A>.
                </P>

                <H2 id="faq">Fragen</H2>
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
                        Neue Rezepte mit einfachen Alternativen und Einkaufstipps für Europa. Der Newsletter erscheint auf Englisch.
                    </p>
                    <NewsletterForm source="stories" tone="dark" layout="row" />
                </section>

                <p style={{ ...sans, fontSize: 13, lineHeight: 1.6, color: '#6B5544', margin: '40px 0 0' }}>
                    Foto über Wikimedia Commons: Gemüsemarkt in Hanoi von P. Hughes, CC BY 4.0. Sortimente, Filialen und Aktionswochen ändern sich; bitte im eigenen Markt nachfragen.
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
    return <h2 id={id} style={{ ...serif, fontSize: 'clamp(1.6rem, 4vw, 2.1rem)', fontWeight: 700, lineHeight: 1.2, margin: '64px 0 18px', scrollMarginTop: 112 }}>{children}</h2>;
}

function H3({ children }: { children: React.ReactNode }) {
    return <h3 style={{ ...serif, fontSize: '1.35rem', fontWeight: 700, lineHeight: 1.3, margin: '40px 0 12px' }}>{children}</h3>;
}
