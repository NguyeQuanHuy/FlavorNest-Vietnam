'use client';
import DeRezept, { DeRezeptData } from '../_components/DeRezept';

const r: DeRezeptData = {
    path: '/stories/nuoc-cham-rezept',
    enPath: '/stories/nuoc-cham-guide',
    kicker: 'Rezept · Nước Chấm',
    title: 'Nuoc Cham Rezept: Vietnamesische Dip-Sauce mit Fischsauce und Limette',
    lead: 'Nước chấm ist die Sauce, die in Vietnam zu fast allem auf den Tisch kommt: Frühlingsrollen, Bún chả, Reisnudelsalat, gegrilltes Fleisch. Fischsauce, Limette, Zucker, Wasser, Knoblauch und Chili – in 10 Minuten fertig, mit Zutaten aus jedem Supermarkt.',
    intro: [
        'Wer in einem vietnamesischen Restaurant in Deutschland Frühlingsrollen bestellt, bekommt meist ein Schälchen mit einer hellen, süß-sauren Sauce mit Knoblauch- und Chilistückchen dazu. Das ist Nước chấm – wörtlich „Wasser zum Eintunken“. In vietnamesischen Familien steht sie fast bei jeder Mahlzeit auf dem Tisch.',
        'Das Rezept ist einfach, der Trick liegt im Gleichgewicht: salzig von der Fischsauce, süß vom Zucker, sauer von der Limette, scharf von Chili und Knoblauch. Keiner der Geschmäcker soll vorstechen. Weil Fischsauce je nach Marke unterschiedlich salzig ist, schmeckt man am Ende auf einem Stück Gurke oder Salat ab, nicht vom Löffel.',
        'Alles gibt es im deutschen Supermarkt: Limetten, Zucker, Knoblauch, rote Chili und Fischsauce im Asia-Regal. Der Grundansatz aus Wasser, Zucker und Fischsauce hält eine Woche im Kühlschrank; Limette, Knoblauch und Chili kommen am besten erst am selben Tag dazu.',
    ],
    image: {
        src: '/images/recipes/cha-gio.jpg',
        alt: 'Knusprige Frühlingsrollen mit einem Schälchen Nước chấm und Kräutern',
        credit: 'Foto via Wikimedia Commons: „Vietnamese fried spring rolls in Ho Chi Minh City“ von Vyacheslav Argenberg, CC BY 4.0.',
    },
    published: '2027-01-02',
    publishedLabel: '2. Januar 2027',
    prepMin: 10,
    cookMin: 2,
    servings: 4,
    difficulty: 'Einfach',
    keywords: 'Nuoc Cham Rezept, Nuoc Cham Sauce, vietnamesische Dip-Sauce, Fischsauce Dip, Frühlingsrollen Sauce, Nước chấm',
    groups: [
        {
            title: 'Grundrezept (ca. 200 ml, für 4 Personen)',
            items: [
                '8 EL warmes Wasser',
                '2½ EL Zucker',
                '3 EL Fischsauce',
                '2½ EL Limettensaft (ca. 1½ Limetten)',
                '2 Knoblauchzehen, fein gehackt',
                '1 rote Chili, fein gehackt',
            ],
        },
        {
            title: 'Optional',
            items: [
                '1 EL fein geraspelte Karotte (klassisch zu Frühlingsrollen)',
                'Ein Stück Ingwer, fein gerieben (für Hähnchen oder Fisch)',
                '1 Schuss Kokoswasser statt eines Teils Wasser (süßer, Stil aus dem Süden)',
            ],
        },
    ],
    steps: [
        {
            title: 'Zucker auflösen',
            text: 'Den Zucker im warmen Wasser vollständig auflösen und die Mischung abkühlen lassen.',
            tip: 'Warmes, nicht heißes Wasser: Der Zucker löst sich schnell, und man muss nicht lange warten.',
        },
        {
            title: 'Fischsauce und Limette einrühren',
            text: 'Fischsauce und Limettensaft in das abgekühlte Zuckerwasser rühren. Die Limetten nur sanft auspressen.',
            tip: 'Die weiße Innenhaut macht die Sauce bitter. Aufhören, wenn der Saft langsamer läuft.',
        },
        {
            title: 'Knoblauch und Chili zum Schluss',
            text: 'Knoblauch und Chili erst in die kalte Sauce geben. Dann schwimmen sie oben, und der Knoblauch bleibt frisch und scharf.',
        },
        {
            title: 'Abschmecken',
            text: 'Auf einem Stück Gurke oder Salat probieren und nachjustieren: zu salzig – etwas Wasser oder Zucker; zu süß – Limette; zu flach – etwas mehr Fischsauce. Die Sauce soll ausgewogen und leicht trinkbar schmecken, nicht scharf-salzig.',
            tip: 'Für Bún chả wie in Hanoi: etwa doppelt so viel Wasser, etwas Reisessig dazu, dünne Scheiben Karotte und Kohlrabi, lauwarm servieren.',
        },
    ],
    shopping: [
        { need: 'Fischsauce', where: 'Asia-Regal in großen Supermärkten oder im Asia-Markt. Auf dem Etikett sollten an erster Stelle Sardellen (Anchovis) stehen, dann Salz. Die Zahl mit °N zeigt den Stickstoffgehalt (Gramm pro Liter, ein Maß für das Eiweiß): höher heißt kräftiger.' },
        { need: 'Limetten', where: 'In fast jedem Supermarkt. Zitrone geht zur Not, die Sauce wird aber flacher und saurer.' },
        { need: 'Rote Chili', where: 'Kleine Packungen im Gemüseregal. Vogelaugenchilis aus dem Asia-Markt sind schärfer und näher am Original.' },
        { need: 'Vegane Variante', where: 'Fischsauce durch helle Sojasauce oder vegane Fischsauce ersetzen und etwas weniger Zucker nehmen.' },
    ],
    faq: [
        { q: 'Was ist Nước chấm?', a: 'Die vietnamesische Dip-Sauce aus Fischsauce, Limettensaft, Zucker, Wasser, Knoblauch und Chili. Sie wird zu Frühlingsrollen, gegrilltem Fleisch, Reisgerichten und Reisnudelsalaten gegessen.' },
        { q: 'Wie lange hält Nước chấm?', a: 'Der Grundansatz aus Wasser, Zucker und Fischsauce hält im Kühlschrank etwa eine Woche. Mit Limette, Knoblauch und Chili schmeckt die Sauce am ersten Tag am besten.' },
        { q: 'Ist Nước chấm dasselbe wie Fischsauce?', a: 'Nein. Fischsauce (nước mắm) ist die pure, sehr salzige Würzsauce. Nước chấm wird daraus mit Wasser, Zucker und Limette verdünnt und ist mild genug zum Eintunken.' },
        { q: 'Kann man Nước chấm ohne Fischsauce machen?', a: 'Ja, mit heller Sojasauce oder veganer Fischsauce. Sojasauce ist weniger salzig, daher etwas weniger Zucker nehmen und abschmecken.' },
        { q: 'Was ist der Unterschied zur süßen Chilisauce?', a: 'Die dicke, süße Chilisauce aus der Flasche ist thailändischen Ursprungs und enthält keine Fischsauce. Nước chấm ist dünnflüssig, frisch und salzig-sauer-süß.' },
    ],
    more: [
        { t: 'Vietnamesische Frühlingsrollen Rezept', h: '/stories/fruehlingsrollen-rezept' },
        { t: 'Bún Bò Nam Bộ Rezept (Reisnudelsalat mit Rindfleisch)', h: '/stories/bun-bo-nam-bo-rezept' },
        { t: 'Sommerrollen Rezept mit Erdnusssauce', h: '/stories/sommerrollen-rezept' },
        { t: 'Banh Mi Rezept mit Zitronengras-Schwein', h: '/stories/banh-mi-rezept' },
        { t: 'Vietnamesische Zutaten kaufen in Deutschland', h: '/stories/vietnamesische-zutaten-kaufen' },
    ],
};

export default function Page() {
    return <DeRezept r={r} />;
}
