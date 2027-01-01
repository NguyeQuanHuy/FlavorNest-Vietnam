'use client';
import DeRezept, { DeRezeptData } from '../_components/DeRezept';

const r: DeRezeptData = {
    path: '/stories/pho-rezept',
    enPath: '/recipes/pho-bo',
    kicker: 'Rezept · Phở Bò',
    title: 'Pho Rezept: Vietnamesische Rindfleisch-Nudelsuppe wie in Hanoi',
    lead: 'Phở bò mit klarer Knochenbrühe, Sternanis, Zimt und gerösteter Zwiebel, dazu Reisbandnudeln und hauchdünnes Rindfleisch. Mit Zutaten aus dem deutschen Supermarkt – und einer Schnellkochtopf-Variante für den Alltag.',
    intro: [
        'Phở ist die bekannteste Suppe Vietnams und steht in Deutschland auf fast jeder vietnamesischen Speisekarte. In Hanoi isst man sie zum Frühstück: eine klare, duftende Rinderbrühe, weiche Reisbandnudeln, rohes Rindfleisch, das erst in der kochenden Brühe gar wird, und ein paar Kräuter.',
        'Das Geheimnis ist keine seltene Zutat, sondern Geduld: Knochen kurz abkochen und abspülen, Zwiebel und Ingwer rösten, dann die Brühe viele Stunden nur leise köcheln lassen. Alles andere – Sternanis, Zimt, Nelken, Kandiszucker, Fischsauce – gibt es in jedem großen Supermarkt.',
        'Die meisten deutschen Küchen haben ein Induktions- oder Cerankochfeld statt Gasflamme. Kein Problem: Zwiebel und Ingwer werden in einer trockenen Gusseisenpfanne oder unter dem Backofengrill schwarz geröstet. Wer keine 8 Stunden Zeit hat, nimmt den Schnellkochtopf (etwa 2½ Stunden).',
    ],
    image: {
        src: '/images/recipes/hanoi-beef-pho.jpg',
        alt: 'Eine Schüssel Phở bò nach Hanoi-Art mit Rindfleisch, Reisbandnudeln und Frühlingszwiebeln',
        credit: 'Foto via Wikimedia Commons: „Beef noodle soup (Phở bò) - Pho Hanoi Authentic“ von Andy Li, CC0.',
    },
    published: '2027-01-01',
    publishedLabel: '1. Januar 2027',
    prepMin: 30,
    cookMin: 480,
    servings: 4,
    difficulty: 'Mittel',
    keywords: 'Pho Rezept, Pho Bo Rezept, vietnamesische Nudelsuppe, Pho Suppe, Phở bò, Rindfleisch Nudelsuppe, Pho Brühe',
    groups: [
        {
            title: 'Brühe',
            items: [
                '2 kg Rinderknochen (Markknochen und Gelenkknochen)',
                '500 g Rinderbrust (oder Suppenfleisch)',
                '2 große Zwiebeln, mit Schale halbiert',
                '100 g Ingwer, längs halbiert',
                '6 Sternanis',
                '1 Zimtstange (ca. 8 cm)',
                '5 Gewürznelken',
                '1 schwarzer Kardamom (optional)',
                '1 TL Koriandersamen',
                '1 TL Fenchelsamen',
                '30 g weißer Kandiszucker',
                '4 EL Fischsauce',
                '2 TL Salz, plus mehr zum Abschmecken',
                '5 Liter kaltes Wasser',
            ],
        },
        {
            title: 'Zum Servieren (4 Schüsseln)',
            items: [
                '400 g getrocknete Reisbandnudeln (3–5 mm) oder 600 g frische',
                '300 g Rinderhüfte oder Roastbeef, für hauchdünne Scheiben',
                '½ kleine Zwiebel, in dünnen Ringen',
                '4 Frühlingszwiebeln, in Ringen',
                '1 kleiner Bund Koriander',
                '2 Limetten, in Spalten',
                '2–3 rote Chilis, in Ringen',
                'Optional: Thai-Basilikum, Mungobohnensprossen, Hoisinsauce, Sriracha',
            ],
        },
    ],
    steps: [
        {
            title: 'Knochen abkochen',
            text: 'Die Knochen in einen großen Topf geben, mit kaltem Wasser bedecken und aufkochen. 10 Minuten sprudelnd kochen lassen. Dann abgießen und jeden Knochen unter fließendem Wasser abspülen, auch den Topf gründlich auswaschen.',
            tip: 'Dieser Schritt ist der wichtigste für eine klare Brühe. Nicht überspringen.',
        },
        {
            title: 'Zwiebel und Ingwer rösten',
            text: 'Zwiebel und Ingwer mit der Schnittfläche nach unten in eine trockene Gusseisenpfanne legen und bei hoher Hitze rösten, bis sie schwarz sind (ca. 8 Minuten). Alternativ auf einem Blech unter dem Backofengrill. Verbrannte Schale grob abreiben.',
            tip: 'Das Rösten gibt der Brühe ihr typisches, leicht rauchiges Aroma.',
        },
        {
            title: 'Gewürze anrösten',
            text: 'Sternanis, Zimt, Nelken, Kardamom, Koriander- und Fenchelsamen in einer trockenen Pfanne 2–3 Minuten rösten, bis sie duften. In ein Teesäckchen oder Gewürzsieb füllen.',
        },
        {
            title: 'Brühe ansetzen',
            text: 'Knochen, Rinderbrust, Zwiebel und Ingwer mit 5 Litern kaltem Wasser in den sauberen Topf geben. Langsam erhitzen, bis die Brühe nur noch leise simmert. Schaum in der ersten Stunde regelmäßig abschöpfen. Nach 90 Minuten die Rinderbrust herausnehmen, abkühlen lassen und kalt stellen.',
            tip: 'Nie sprudelnd kochen lassen, sonst wird die Brühe trüb.',
        },
        {
            title: 'Lange köcheln lassen',
            text: 'Die Brühe ohne Deckel 6–8 Stunden leise köcheln lassen. In der letzten Stunde Gewürzsäckchen, Kandiszucker, Fischsauce und Salz dazugeben. Schnellkochtopf: nach dem Abkochen alles zusammen 2 Stunden auf hoher Stufe garen, Gewürze erst danach 30 Minuten mitziehen lassen.',
            tip: 'Die Brühe ist fertig, wenn sie rund und tief schmeckt. Zu schwach? Noch etwas einkochen.',
        },
        {
            title: 'Abseihen und abschmecken',
            text: 'Die Brühe durch ein feines Sieb (mit Küchentuch ausgelegt) in einen zweiten Topf gießen. Fett mit einer Kelle abschöpfen. Mit Fischsauce, Salz und einer Prise Zucker abschmecken – sie soll etwas kräftiger schmecken als eine Suppe, weil die Nudeln Salz aufnehmen.',
        },
        {
            title: 'Fleisch schneiden',
            text: 'Die Rinderhüfte 30 Minuten ins Gefrierfach legen, dann quer zur Faser hauchdünn schneiden. Die kalte Rinderbrust in dünne Scheiben schneiden. Oder an der Fleischtheke fragen: „Bitte ganz dünn, wie für Carpaccio.“',
        },
        {
            title: 'Nudeln und Servieren',
            text: 'Reisbandnudeln nach Packung garen (meist 5–7 Minuten), abgießen und auf 4 tiefe Schüsseln verteilen. Rohes Fleisch und Rinderbrust darauflegen, Zwiebelringe, Frühlingszwiebeln und Koriander darüber. Die Brühe wieder sprudelnd aufkochen und sofort über das Fleisch gießen – so wird es in Sekunden gar. Limette, Chili und Kräuter separat dazu.',
            tip: 'Die Brühe muss wirklich kochen, wenn sie in die Schüssel kommt.',
        },
    ],
    shopping: [
        { need: 'Rinderknochen / Markknochen', where: 'Fleischtheke bei REWE oder Edeka (1–2 Tage vorher bestellen), Metro oder türkische Metzgerei. Ohne Knochen: 1,5 kg Beinscheibe nehmen.' },
        { need: 'Rinderbrust', where: 'Fleischtheke oder abgepackt als Suppenfleisch. Beinscheibe geht auch.' },
        { need: 'Rinderhüfte / Roastbeef', where: 'Abgepackt in jedem Supermarkt, am besten mager.' },
        { need: 'Kandiszucker', where: 'Im Tee-Regal. Weißer Kandis kommt dem vietnamesischen Kandiszucker am nächsten; normaler Zucker geht auch (etwa ein Drittel weniger).' },
        { need: 'Sternanis, Zimt, Nelken, Koriander- und Fenchelsamen', where: 'Gewürzregal bei REWE, Edeka, Kaufland – immer ganz, nicht gemahlen.' },
        { need: 'Schwarzer Kardamom', where: 'Nur im Asia-Markt oder bei Go Asia. Ohne: eine halbe Zimtstange mehr.' },
        { need: 'Reisbandnudeln', where: 'Asia-Regal im Supermarkt (3–5 mm breit). Frische Phở-Nudeln im Kühlregal bei Go Asia. Keine Glasnudeln.' },
        { need: 'Fischsauce', where: 'Asia-Regal oder Asia-Markt. Auf dem Etikett sollten nur Sardellen und Salz stehen.' },
    ],
    faq: [
        { q: 'Wie lange muss Pho-Brühe kochen?', a: 'Klassisch 6–8 Stunden bei kleiner Hitze, in Hanoi oft noch länger. Im Schnellkochtopf reichen etwa 2 Stunden auf hoher Stufe plus 30 Minuten für die Gewürze. Die Brühe ist dann etwas weniger duftend, aber sehr gut.' },
        { q: 'Welches Rindfleisch nimmt man für Pho?', a: 'Für die Brühe Knochen und Rinderbrust oder Beinscheibe. Für die rohen Scheiben obenauf mageres Fleisch wie Rinderhüfte oder Roastbeef – kurz angefroren lässt es sich hauchdünn schneiden.' },
        { q: 'Warum ist meine Pho-Brühe trüb?', a: 'Meist wurden die Knochen nicht abgekocht und abgespült, oder die Brühe hat sprudelnd gekocht. Leise simmern lassen, nicht umrühren, und durch ein Tuch abseihen.' },
        { q: 'Kann man Pho-Brühe einfrieren?', a: 'Ja, in 1-Liter-Portionen bis zu 3 Monate. Vor dem Servieren sprudelnd aufkochen. So essen viele vietnamesische Familien Pho unter der Woche.' },
        { q: 'Was ist der Unterschied zwischen Pho aus Hanoi und aus Saigon?', a: 'Pho aus Hanoi ist klarer und schlichter: Brühe, Nudeln, Fleisch, Frühlingszwiebeln. Pho aus Saigon ist süßer und wird mit einem großen Kräuterteller, Sprossen, Hoisinsauce und Sriracha gegessen.' },
    ],
    more: [
        { t: 'Vietnamesische Zutaten kaufen in Deutschland', h: '/stories/vietnamesische-zutaten-kaufen' },
        { t: 'Banh Mi Rezept mit Zitronengras-Schwein', h: '/stories/banh-mi-rezept' },
        { t: 'Sommerrollen Rezept mit Erdnusssauce', h: '/stories/sommerrollen-rezept' },
        { t: 'Bún Bò Nam Bộ Rezept (Reisnudelsalat mit Rindfleisch)', h: '/stories/bun-bo-nam-bo-rezept' },
        { t: 'Vietnamesisches Neujahr 2027: Datum und Kochplan', h: '/stories/vietnamesisches-neujahr-2027' },
        { t: 'Chicken Pho, ready in 2 hours (English)', h: '/recipes/vietnamese-chicken-pho' },
    ],
};

export default function Page() {
    return <DeRezept r={r} />;
}
