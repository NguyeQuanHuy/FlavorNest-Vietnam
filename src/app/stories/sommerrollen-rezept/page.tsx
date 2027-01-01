'use client';
import DeRezept, { DeRezeptData } from '../_components/DeRezept';

const r: DeRezeptData = {
    path: '/stories/sommerrollen-rezept',
    enPath: '/recipes/fresh-spring-rolls',
    kicker: 'Rezept · Gỏi cuốn',
    title: 'Vietnamesische Sommerrollen mit Garnelen und Erdnusssauce',
    lead: 'Gỏi cuốn, wie sie in Vietnam gegessen werden: Reispapier, Garnelen, Schweinebauch, Reisnudeln und viele Kräuter, dazu eine schnelle Hoisin-Erdnuss-Sauce. Alle Zutaten gibt es im Supermarkt und im Asia-Markt.',
    intro: [
        'Sommerrollen sind das, was in Vietnam gỏi cuốn heißt. Nichts wird frittiert: Das Reispapier wird nur kurz in warmes Wasser getaucht und um eine kalte Füllung gerollt. Deshalb sind sie leicht und frisch und passen zu jedem Wetter.',
        'In fast jedem vietnamesischen Restaurant in Deutschland stehen sie auf der Karte. Zu Hause sind sie noch besser, weil jeder am Tisch selbst rollt. Das ist in vielen vietnamesischen Familien ein ganz normales Abendessen.',
        'Der wichtigste Trick: Das Reispapier nur 2 bis 3 Sekunden ins Wasser tauchen. Es wird auf dem Brett von selbst weich. Wer zu lange taucht, bekommt klebriges, reißendes Papier.',
    ],
    image: { src: '/images/recipes/fresh-spring-rolls.jpg', alt: 'Vietnamesische Sommerrollen (gỏi cuốn) mit Garnelen und Kräutern', credit: 'Foto via Wikimedia Commons: „Gỏi cuốn“ von Phuongnhu, CC BY-SA 3.0.' },
    published: '2026-12-30',
    publishedLabel: '30. Dezember 2026',
    prepMin: 30,
    cookMin: 25,
    servings: 4,
    difficulty: 'Einfach',
    keywords: 'Sommerrollen Rezept, vietnamesische Sommerrollen, gỏi cuốn, Reispapierrollen, Erdnusssauce',
    groups: [
        {
            title: 'Füllung (16 Rollen)',
            items: [
                '300 g Garnelen, roh oder gekocht, geschält',
                '200 g Schweinebauch ohne Knochen, am Stück',
                '1 Schalotte',
                '100 g dünne Reisnudeln (Reis-Vermicelli)',
                '1 Kopfsalat, Blätter gelöst',
                '1 Bund Minze und Koriander (oder Thai-Basilikum, Perilla)',
                '½ Gurke, in dünne Stifte geschnitten',
                '16 Blätter Reispapier, rund, ca. 22 cm',
            ],
        },
        {
            title: 'Hoisin-Erdnuss-Sauce',
            items: [
                '3 EL Hoisinsauce',
                '2 EL cremige Erdnussbutter',
                '4 EL warmes Wasser oder Kochwasser vom Fleisch',
                '1 TL Zucker',
                '1 Knoblauchzehe, fein gehackt',
                '2 EL geröstete Erdnüsse, gehackt',
                '1 rote Chili, in Ringen (optional)',
            ],
        },
    ],
    steps: [
        { title: 'Fleisch und Garnelen garen', text: 'Den Schweinebauch mit der Schalotte und etwas Salz in einem kleinen Topf mit Wasser bedecken und 20 bis 25 Minuten köcheln, bis er durch ist. Im Wasser abkühlen lassen und kalt in sehr dünne Scheiben schneiden. Rohe Garnelen 2 bis 3 Minuten in kochendem Wasser garen, bis sie rosa sind, dann längs halbieren.', tip: 'Kaltes Fleisch lässt sich viel dünner schneiden als warmes.' },
        { title: 'Sauce rühren', text: 'Den Knoblauch in ein paar Tropfen Öl 30 Sekunden anbraten. Hoisinsauce, Erdnussbutter, Zucker und warmes Wasser einrühren, bis die Sauce glatt ist. In Schälchen füllen und mit Erdnüssen und Chili bestreuen.' },
        { title: 'Alles bereitstellen', text: 'Reisnudeln nach Packungsangabe kochen, kalt abspülen und gut abtropfen lassen. Alle Zutaten auf Teller legen. Daneben eine flache Schüssel mit warmem Wasser und ein feuchtes Brett oder Küchentuch zum Rollen.' },
        { title: 'Reispapier tauchen', text: 'Ein Blatt Reispapier 2 bis 3 Sekunden durch das warme Wasser ziehen und flach auf das Brett legen. Es ist noch etwas fest, wird aber in wenigen Sekunden weich.' },
        { title: 'Rollen', text: 'Ins untere Drittel ein Salatblatt, etwas Nudeln, Kräuter, Gurke und zwei Scheiben Fleisch legen. Einmal straff einrollen, die Seiten einschlagen, dann drei halbe Garnelen mit der roten Seite nach unten auflegen und fertig rollen. So sieht man die Garnelen durch das Papier.', tip: 'Nicht zu viel Füllung nehmen. Mit wenig Füllung und straff gerollt reißt das Papier nicht.' },
        { title: 'Servieren', text: 'Sofort mit der Sauce servieren. Abgedeckt mit einem feuchten Tuch halten sie etwa 2 Stunden. Im Kühlschrank wird das Reispapier hart, deshalb am besten frisch essen.' },
    ],
    shopping: [
        { need: 'Reispapier', where: 'Asia-Markt, oft auch im Asia-Regal großer Supermärkte. Runde Blätter mit 22 cm sind am einfachsten zu rollen.' },
        { need: 'Reisnudeln', where: 'Dünne runde Reisnudeln („Rice Vermicelli“) im Asia-Markt oder Supermarkt.' },
        { need: 'Hoisinsauce', where: 'Im Asia-Regal der meisten Supermärkte und im Asia-Markt.' },
        { need: 'Kräuter', where: 'Minze und Koriander gibt es im Supermarkt. Thai-Basilikum, Perilla und vietnamesischer Koriander (rau răm) im Asia-Markt, meist an den Liefertagen.' },
        { need: 'Garnelen', where: 'Tiefgekühlte rohe Garnelen aus dem Supermarkt funktionieren gut. Langsam im Kühlschrank auftauen.' },
    ],
    faq: [
        { q: 'Was ist der Unterschied zwischen Sommerrollen und Frühlingsrollen?', a: 'Sommerrollen (gỏi cuốn) werden nicht frittiert: Weiches Reispapier wird um eine kalte Füllung gerollt. Frühlingsrollen (chả giò oder nem rán) werden mit gewürztem Hackfleisch gefüllt und knusprig frittiert.' },
        { q: 'Warum reißt mein Reispapier?', a: 'Meist war es zu lange im Wasser oder die Füllung ist zu groß. Das Papier nur 2 bis 3 Sekunden tauchen und weniger Füllung nehmen.' },
        { q: 'Kann ich Sommerrollen vorbereiten?', a: 'Die Füllung ja, einen Tag im Kühlschrank. Die Rollen selbst am besten höchstens 2 Stunden vorher rollen und mit einem feuchten Tuch abdecken.' },
        { q: 'Gibt es eine vegetarische Variante?', a: 'Ja. Statt Fleisch und Garnelen gebratenen Tofu, Mango oder Avocado nehmen. Für die Sauce gibt es Hoisinsauce ohne tierische Zutaten.' },
    ],
    more: [
        { t: 'Bún Bò Nam Bộ Rezept (Reisnudelsalat mit Rindfleisch)', h: '/stories/bun-bo-nam-bo-rezept' },
        { t: 'Vietnamesisches Neujahr 2027: Datum und Kochplan', h: '/stories/vietnamesisches-neujahr-2027' },
        { t: 'Nước chấm, the dipping sauce (English)', h: '/stories/nuoc-cham-guide' },
        { t: 'Knusprige Frühlingsrollen (Chả giò) Rezept', h: '/stories/fruehlingsrollen-rezept' },
    ],
};

export default function Page() {
    return <DeRezept r={r} />;
}
