'use client';
import DeRezept, { DeRezeptData } from '../_components/DeRezept';

const r: DeRezeptData = {
    path: '/stories/fruehlingsrollen-rezept',
    enPath: '/recipes/nem-ran',
    kicker: 'Rezept · Chả Giò / Nem Rán',
    title: 'Vietnamesische Frühlingsrollen Rezept: knusprige Chả Giò mit Reispapier',
    lead: 'Knusprige vietnamesische Frühlingsrollen (chả giò, im Norden nem rán) mit Schweinehack, Garnelen, Glasnudeln und Mu-Err-Pilzen, in Reispapier gerollt und zweimal frittiert. Mit Zutaten aus dem deutschen Supermarkt, Tipps zum Einfrieren und Nước-chấm-Dip.',
    intro: [
        'Die Frühlingsrollen aus dem vietnamesischen Imbiss kennt in Deutschland fast jeder. In Vietnam sind sie etwas Besonderes: Vor Tết, dem vietnamesischen Neujahr, sitzt die ganze Familie zusammen und rollt Dutzende davon. Im Süden heißen sie chả giò, im Norden nem rán. Gegessen werden sie heiß, mit Minze in ein Salatblatt gewickelt und in Nước chấm getunkt – knusprig, saftig, frisch und leicht säuerlich in einem Bissen.',
        'Der Unterschied zu den dicken Rollen aus der Tiefkühltruhe: Vietnamesische Frühlingsrollen werden mit Reispapier gerollt, nicht mit Weizenteig. Die Hülle wird dadurch dünn, glasig-knusprig und leicht blasig. Zwei Dinge sind wichtig: eine trockene Füllung und zweimal frittieren – erst bei 150 °C, damit die Füllung gar wird, dann kurz vor dem Essen bei 175 °C, damit die Hülle goldbraun und richtig knusprig wird.',
        'Fast alles gibt es im normalen Supermarkt: Schweinehack, TK-Garnelen, Karotten, Schalotten, Eier, Glasnudeln und Reispapier im Asia-Regal. Statt Taro nehme ich in Deutschland Kohlrabi – er ist genauso knackig und leicht süß. Ungebacken eingefroren halten die Rollen 2 Monate, ideal zum Vorbereiten für Tết 2027 (Samstag, 6. Februar) oder eine Party.',
    ],
    image: {
        src: '/images/recipes/nem-ran.jpg',
        alt: 'Ein Teller knuspriger vietnamesischer Frühlingsrollen (nem rán) mit Salat und Kräutern',
        credit: 'Foto via Wikimedia Commons: „Món nem rán 2012 (2)“ von Phương Huy, gemeinfrei.',
    },
    published: '2027-01-02',
    publishedLabel: '2. Januar 2027',
    prepMin: 60,
    cookMin: 20,
    servings: 6,
    difficulty: 'Mittel',
    keywords: 'Frühlingsrollen Rezept, vietnamesische Frühlingsrollen, Frühlingsrollen mit Reispapier, Chả giò, Nem rán, knusprige Frühlingsrollen, Frühlingsrollen selber machen',
    groups: [
        {
            title: 'Füllung (ca. 30 Rollen)',
            items: [
                '300 g Schweinehackfleisch (nicht gemischtes Hack)',
                '100 g rohe Garnelen (TK), aufgetaut und grob gehackt',
                '20 g getrocknete Mu-Err-Pilze',
                '50 g Glasnudeln',
                '1 mittelgroße Karotte (ca. 100 g), fein geraspelt',
                '100 g Kohlrabi (oder Taro), fein geraspelt',
                '3 Schalotten, fein gehackt',
                '1 Ei',
                '2 EL Fischsauce',
                '1 TL Zucker',
                '1 TL gemahlener schwarzer Pfeffer',
            ],
        },
        {
            title: 'Zum Rollen und Frittieren',
            items: [
                '30 Blätter Reispapier (22 cm)',
                'Eine flache Schale mit lauwarmem Wasser',
                '1 Liter Sonnenblumen- oder Rapsöl zum Frittieren',
            ],
        },
        {
            title: 'Nước chấm (Dip) und zum Servieren',
            items: [
                '3 EL Fischsauce',
                '2½ EL Zucker',
                '8 EL warmes Wasser',
                '2½ EL Limettensaft (ca. 1½ Limetten)',
                '1 Knoblauchzehe und 1 rote Chili, fein gehackt',
                '1 Kopfsalat, Minze, Koriander (optional Thai-Basilikum)',
                'Optional: 200 g Reisnudeln (Bún) für eine Schüssel Bún chả giò',
            ],
        },
    ],
    steps: [
        {
            title: 'Pilze und Glasnudeln einweichen',
            text: 'Mu-Err-Pilze 20 Minuten in warmem Wasser einweichen, harte Stiele abschneiden und fein hacken. Glasnudeln 10 Minuten einweichen, abgießen und mit der Schere in 2 cm lange Stücke schneiden.',
        },
        {
            title: 'Eine trockene Füllung mischen',
            text: 'Karotte und Kohlrabi in ein sauberes Küchentuch geben und kräftig ausdrücken. Mit Hack, Garnelen, Pilzen, Glasnudeln, Schalotten, Ei, Fischsauce, Zucker und Pfeffer in einer Schüssel gut vermengen. Einen Teelöffel Füllung in der Pfanne braten, probieren und nachwürzen.',
            tip: 'Eine trockene Füllung ist das Geheimnis. Nasse Füllung weicht das Reispapier auf, und die Rollen platzen im Öl.',
        },
        {
            title: 'Fest einrollen',
            text: 'Ein Blatt Reispapier 2–3 Sekunden ins Wasser tauchen und auf ein feuchtes Küchentuch legen – es wird beim Arbeiten weiter weich. Einen gehäuften Esslöffel Füllung unten als 8 cm lange Rolle formen. Unteren Rand darüberklappen, Seiten einschlagen und fest bis zum Ende aufrollen. Auf ein Blech legen, ohne dass sich die Rollen berühren.',
            tip: 'Die Rollen sollen etwa daumendick und fest sein. Zum Einfrieren: erst auf dem Blech anfrieren, dann in einen Beutel geben.',
        },
        {
            title: 'Erstes Frittieren bei 150 °C',
            text: 'Öl in einem hohen Topf oder Wok auf ca. 150 °C erhitzen. Die Rollen in kleinen Portionen mit Abstand frittieren, bis die Füllung gar und die Hülle hellgolden ist (5–6 Minuten). Auf einem Gitter abtropfen lassen. Gefrorene Rollen direkt ins Öl geben, 2–3 Minuten länger.',
            tip: 'Kein Thermometer? Ein Holzstäbchen ins Öl halten: feine, gleichmäßige Bläschen bedeuten, es ist bereit. In der ersten Minute die Rollen nicht bewegen, sonst kleben sie zusammen.',
        },
        {
            title: 'Zweites Frittieren bei 175 °C',
            text: 'Das Öl auf ca. 175 °C erhitzen und die Rollen noch einmal 2–3 Minuten frittieren, bis sie tief goldbraun und rundum knusprig sind. Stehend oder auf einem Gitter abtropfen lassen, nicht flach auf Küchenpapier.',
            tip: 'Erstes Frittieren am Nachmittag, zweites direkt vor dem Essen: So kommen die Rollen heiß und knackend auf den Tisch.',
        },
        {
            title: 'Dip anrühren und servieren',
            text: 'Zucker im warmen Wasser auflösen, abkühlen lassen, dann Fischsauce und Limettensaft einrühren. Knoblauch und Chili zum Schluss darüberstreuen. Die Rollen mit der Küchenschere in 2–3 Stücke schneiden, mit Minze in ein Salatblatt wickeln und eintunken.',
            tip: 'Warmhalten: auf einem Gitter im Ofen bei 100 °C bis zu 30 Minuten, ohne Abdeckung – sonst werden sie weich.',
        },
    ],
    shopping: [
        { need: 'Reispapier', where: 'Asia-Regal bei REWE, Edeka, Kaufland oder im Asia-Markt. Dünne Blätter werden am knusprigsten. Alternativ TK-Frühlingsrollenblätter aus Weizen: etwas dickere, blasige Hülle.' },
        { need: 'Mu-Err-Pilze (getrocknet)', where: 'Asia-Regal oder Asia-Markt. Ohne: braune Champignons fein hacken und 3 Minuten trocken anbraten.' },
        { need: 'Glasnudeln', where: 'Asia-Regal in fast jedem Supermarkt (aus Mungobohnenstärke).' },
        { need: 'Kohlrabi statt Taro', where: 'Gemüseabteilung, fast ganzjährig. Taro (khoai môn) gibt es nur in manchen Asia-Märkten.' },
        { need: 'Garnelen', where: 'TK-Garnelen, roh, bei Lidl, Aldi oder REWE. Ohne Garnelen: insgesamt 400 g Schweinehack. Keine Surimi-Sticks – die werden gummiartig.' },
        { need: 'Fischsauce', where: 'Asia-Regal oder Asia-Markt. Auf dem Etikett sollten nur Sardellen und Salz stehen.' },
    ],
    faq: [
        { q: 'Was ist der Unterschied zwischen Frühlingsrollen und Sommerrollen?', a: 'Frühlingsrollen (chả giò) werden mit roher Fleischfüllung gerollt und frittiert, sie sind heiß und knusprig. Sommerrollen (gỏi cuốn) werden nicht gebraten: Reispapier mit gekochten Garnelen, Reisnudeln und Kräutern, kalt gegessen mit Erdnusssauce.' },
        { q: 'Kann man vietnamesische Frühlingsrollen im Airfryer machen?', a: 'Ja, sie werden aber weniger blasig als frittiert. Die Rollen rundum dünn mit Öl bepinseln und bei etwa 190 °C 14–16 Minuten garen, nach der Hälfte wenden. Mit Weizenteigblättern gelingt das gleichmäßiger als mit Reispapier.' },
        { q: 'Warum platzen meine Frühlingsrollen beim Frittieren?', a: 'Meist ist die Füllung zu nass, die Rolle zu locker oder das Öl zu heiß. Gemüse gut ausdrücken, fest rollen und zuerst bei nur 150 °C frittieren.' },
        { q: 'Kann man Frühlingsrollen einfrieren?', a: 'Ja, am besten ungebacken. Auf einem Blech anfrieren, dann in einen Gefrierbeutel. Sie halten bis zu 2 Monate und werden gefroren frittiert – nicht auftauen, sonst weicht das Reispapier auf.' },
        { q: 'Sind vietnamesische Frühlingsrollen glutenfrei?', a: 'Mit Reispapier und Glasnudeln aus Mungobohnenstärke meist ja, wenn auch die Fischsauce glutenfrei ist – Etikett prüfen. Mit Weizenteigblättern nicht.' },
    ],
    more: [
        { t: 'Sommerrollen Rezept mit Erdnusssauce', h: '/stories/sommerrollen-rezept' },
        { t: 'Banh Mi Rezept mit Zitronengras-Schwein', h: '/stories/banh-mi-rezept' },
        { t: 'Vietnamesisches Neujahr 2027: Datum und Kochplan', h: '/stories/vietnamesisches-neujahr-2027' },
        { t: 'Pho Rezept wie in Hanoi', h: '/stories/pho-rezept' },
        { t: 'Vietnamesische Zutaten kaufen in Deutschland', h: '/stories/vietnamesische-zutaten-kaufen' },
        { t: 'Nuoc Cham Rezept (Dip-Sauce)', h: '/stories/nuoc-cham-rezept' },
    ],
};

export default function Page() {
    return <DeRezept r={r} />;
}
