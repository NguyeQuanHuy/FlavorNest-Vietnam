'use client';
import DeRezept, { DeRezeptData } from '../_components/DeRezept';

const r: DeRezeptData = {
    path: '/stories/bun-bo-nam-bo-rezept',
    enPath: '/recipes/bun-bo-nam-bo',
    kicker: 'Rezept · Bún bò Nam Bộ',
    title: 'Bún Bò Nam Bộ: Vietnamesischer Reisnudelsalat mit Rindfleisch',
    lead: 'Der Klassiker aus jedem vietnamesischen Restaurant in Deutschland, zu Hause in 30 Minuten: Rindfleisch mit Zitronengras und Knoblauch, kalte Reisnudeln, Salat, Kräuter, Erdnüsse und eine leichte Fischsauce.',
    intro: [
        'Bún bò Nam Bộ heißt wörtlich „Reisnudeln mit Rind aus dem Süden“, bekannt geworden ist das Gericht aber in Hanoi. Es ist eine Schüssel ohne Suppe: unten kalte Reisnudeln, Salat und Kräuter, darauf heißes, schnell gebratenes Rindfleisch, obendrauf Erdnüsse und Röstzwiebeln. Am Tisch wird alles mit der Sauce vermischt.',
        'Wer in Deutschland gern vietnamesisch essen geht, kennt es wahrscheinlich als „Bun Bo Nam Bo“. Es ist eines der einfachsten vietnamesischen Gerichte zum Nachkochen, denn bis auf Reisnudeln und Fischsauce kommt alles aus dem normalen Supermarkt.',
        'Das Wichtigste: Das Fleisch in sehr heißer Pfanne und in kleinen Portionen braten. Dann bräunt es in zwei Minuten, statt im eigenen Saft zu kochen.',
    ],
    published: '2026-12-30',
    publishedLabel: '30. Dezember 2026',
    prepMin: 20,
    cookMin: 10,
    servings: 4,
    difficulty: 'Einfach',
    keywords: 'Bun Bo Nam Bo Rezept, Bún bò Nam Bộ, Reisnudelsalat Rindfleisch, vietnamesischer Nudelsalat',
    groups: [
        {
            title: 'Rindfleisch',
            items: [
                '500 g Rinderhüfte, Roastbeef oder Rumpsteak, 2–3 mm dünn gegen die Faser geschnitten',
                '2 Stangen Zitronengras, nur der helle Teil, sehr fein gehackt',
                '4 Knoblauchzehen, fein gehackt (geteilt)',
                '1½ EL Fischsauce',
                '1 EL Zucker',
                '1 EL Austernsauce (optional)',
                '½ TL schwarzer Pfeffer',
                '2 EL neutrales Öl',
                '1 Zwiebel, in dünnen Spalten',
            ],
        },
        {
            title: 'Für die Schüsseln',
            items: [
                '300 g dünne Reisnudeln',
                '1 kleiner Kopfsalat, in Streifen',
                '150 g Mungobohnensprossen',
                '1 großes Bund Minze und Koriander',
                '1 Karotte, geraspelt (schnell eingelegt, siehe Schritt 2)',
                '60 g geröstete Erdnüsse, grob gehackt',
                '4 EL Röstzwiebeln',
            ],
        },
        {
            title: 'Sauce (nước chấm, leicht)',
            items: [
                '3 EL Fischsauce',
                '3 EL Zucker',
                '3 EL Limettensaft',
                '150 ml warmes Wasser',
                '1 Knoblauchzehe, fein gehackt',
                '1 rote Chili, in Ringen',
            ],
        },
    ],
    steps: [
        { title: 'Fleisch marinieren', text: 'Rindfleisch mit Zitronengras, der Hälfte des Knoblauchs, Fischsauce, Zucker, Austernsauce und Pfeffer mischen. 15 bis 30 Minuten ziehen lassen, während du den Rest vorbereitest.', tip: 'Das Fleisch 30 Minuten ins Gefrierfach legen, dann lässt es sich viel dünner schneiden.' },
        { title: 'Sauce und Karotten', text: 'Zucker im warmen Wasser auflösen, dann Fischsauce, Limettensaft, Knoblauch und Chili einrühren. Die Sauce ist milder als ein Dip, weil sie über die ganze Schüssel kommt. Die Karotte mit 2 EL Essig, 1 EL Zucker und einer Prise Salz mischen.' },
        { title: 'Nudeln kochen', text: 'Reisnudeln nach Packungsangabe kochen, meist 3 bis 5 Minuten. Kalt abspülen und gut abtropfen lassen. Nasse Nudeln verwässern die Sauce.' },
        { title: 'Schüsseln vorbereiten', text: 'Salat, Kräuter und Sprossen in vier große Schüsseln geben, darauf die Nudeln und etwas eingelegte Karotte.' },
        { title: 'Fleisch scharf anbraten', text: 'Öl in einer großen Pfanne oder im Wok sehr heiß werden lassen. Zwiebel und restlichen Knoblauch 30 Sekunden braten, dann die Hälfte des Fleischs in einer Schicht hineingeben. 1 Minute liegen lassen, wenden, noch 1 Minute braten. Mit dem Rest wiederholen.', tip: 'Nicht zu viel Fleisch auf einmal: Sonst tritt Wasser aus und das Fleisch wird grau statt braun.' },
        { title: 'Anrichten', text: 'Das heiße Fleisch mit dem Bratensaft auf die Nudeln geben. Mit Erdnüssen und Röstzwiebeln bestreuen, pro Schüssel 3 bis 4 EL Sauce darübergießen und am Tisch alles vermischen.' },
    ],
    shopping: [
        { need: 'Rindfleisch', where: 'Rinderhüfte, Roastbeef oder Rumpsteak an der Fleischtheke. Bitte dünn aufschneiden lassen, das spart Zeit.' },
        { need: 'Reisnudeln', where: 'Dünne runde Reisnudeln im Asia-Markt oder im Asia-Regal großer Supermärkte.' },
        { need: 'Fischsauce', where: 'Im Asia-Markt, manchmal auch im Supermarkt. Auf dem Etikett sollte Sardellen (Anchovis) an erster Stelle stehen.' },
        { need: 'Zitronengras', where: 'Frisch im Supermarkt bei den Kräutern oder tiefgekühlt und gehackt im Asia-Markt. Ersatz: abgeriebene Schale einer Limette.' },
        { need: 'Röstzwiebeln', where: 'In jedem Supermarkt. Sie ersetzen die vietnamesischen frittierten Schalotten sehr gut.' },
    ],
    faq: [
        { q: 'Was bedeutet Bún bò Nam Bộ?', a: 'Bún sind runde Reisnudeln, bò ist Rindfleisch und Nam Bộ heißt „der Süden“. Wörtlich also Reisnudeln mit Rind nach südlicher Art, obwohl das Gericht vor allem aus Hanoi bekannt ist.' },
        { q: 'Welches Rindfleisch eignet sich am besten?', a: 'Zarte Stücke zum Kurzbraten: Rinderhüfte, Roastbeef oder Rumpsteak. Wichtig ist, dass es dünn und gegen die Faser geschnitten wird.' },
        { q: 'Wird Bún bò Nam Bộ warm oder kalt gegessen?', a: 'Beides: Die Nudeln und der Salat sind kalt oder zimmerwarm, das Fleisch kommt heiß aus der Pfanne darauf.' },
        { q: 'Kann ich es ohne Fischsauce machen?', a: 'Dann mit heller Sojasauce oder veganer Fischsauce würzen und etwas weniger Zucker nehmen. Es schmeckt anders, aber gut.' },
    ],
    more: [
        { t: 'Vietnamesische Sommerrollen Rezept', h: '/stories/sommerrollen-rezept' },
        { t: 'Vietnamesische Zutaten kaufen in Deutschland', h: '/stories/vietnamesische-zutaten-kaufen' },
        { t: 'The five Vietnamese dishes on every German menu (English)', h: '/stories/vietnamese-dishes-german-menus' },
        { t: 'Nước chấm, the dipping sauce (English)', h: '/stories/nuoc-cham-guide' },
    ],
};

export default function Page() {
    return <DeRezept r={r} />;
}
