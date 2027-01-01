'use client';
import DeRezept, { DeRezeptData } from '../_components/DeRezept';

const r: DeRezeptData = {
    path: '/stories/banh-mi-rezept',
    enPath: '/recipes/banh-mi',
    kicker: 'Rezept · Bánh Mì',
    title: 'Banh Mi Rezept: Vietnamesisches Baguette mit Zitronengras-Schwein',
    lead: 'Bánh mì wie in Saigon: knuspriges Baguette mit karamellisiertem Zitronengras-Schweinefleisch, Pastete, schnell eingelegtem Rettich und Karotte, Gurke, Koriander und ein paar Tropfen Maggi. Mit Aufback-Baguette und Zutaten aus dem deutschen Supermarkt.',
    intro: [
        'Bánh mì ist das bekannteste Streetfood Vietnams. Das Baguette kam im 19. Jahrhundert mit den Franzosen nach Vietnam, vietnamesische Bäcker machten es leichter: mit dünner, splitternder Kruste und luftiger Krume. Gefüllt wird es mit Dingen, an die kein französischer Bäcker gedacht hätte – Leberpastete, gegrilltem Zitronengras-Schwein, süß-sauer eingelegtem Rettich und Karotte, Gurke, Koriander und Chili. Jeder Bissen ist knusprig, herzhaft, frisch und leicht säuerlich.',
        'Das Schwierigste außerhalb Vietnams ist das Brot. Ein kräftiges Bäcker-Baguette aus Deutschland ist zu zäh und fest. Viel näher dran ist ein helles Aufback-Baguette von Lidl, Aldi oder REWE: so lange backen, bis die Kruste knistert, und noch warm aufschneiden. Wer in Berlin oder Leipzig wohnt, kauft das Brot in einer vietnamesischen Bäckerei.',
        'Alles andere ist einfach – und eine Zutat ist sogar schon im deutschen Supermarkt zu Hause: Maggi Würze. In jedem Bánh-mì-Laden in Saigon steht eine Flasche. Weißer Rettich ersetzt den Daikon, und Schweinenacken, das klassische Grillfleisch, bleibt saftig. Das Gemüse zuerst einlegen: Es braucht eine Stunde und hält eine Woche.',
    ],
    image: {
        src: '/images/recipes/banh-mi-rezept.jpg',
        alt: 'Bánh mì mit Schweinefleisch, eingelegter Karotte und Rettich, Gurke und Koriander',
        credit: 'Foto via Wikimedia Commons: „Bánh mì at Vibami“ von JIP, CC BY-SA 4.0.',
    },
    published: '2027-01-02',
    publishedLabel: '2. Januar 2027',
    prepMin: 75,
    cookMin: 15,
    servings: 4,
    difficulty: 'Einfach',
    keywords: 'Banh Mi Rezept, Bánh mì, vietnamesisches Baguette, Banh Mi Sandwich, Banh Mi selber machen, Zitronengras Schwein, Do Chua',
    groups: [
        {
            title: 'Schnell eingelegtes Gemüse (Đồ chua)',
            items: [
                '200 g weißer Rettich, in dünnen Stiften',
                '1 Karotte, in dünnen Stiften',
                '1 TL Salz',
                '150 ml warmes Wasser',
                '100 ml Reisessig oder Weißweinessig',
                '4 EL Zucker',
            ],
        },
        {
            title: 'Zitronengras-Schwein',
            items: [
                '400 g Schweinenacken, in 5 mm dünnen Scheiben',
                '2 Stängel Zitronengras (nur der weiße Teil, fein gehackt) oder 2 EL TK-Zitronengras',
                '2 EL Fischsauce',
                '2 EL Zucker',
                '1 EL Austernsauce',
                '3 Knoblauchzehen, fein gehackt',
                '1 EL neutrales Öl',
            ],
        },
        {
            title: 'Zum Belegen (4 Stück)',
            items: [
                '4 Aufback-Baguettes (oder vietnamesische Baguettes)',
                '4 EL Leberpastete',
                '4 EL Mayonnaise (am besten Kewpie)',
                '1 Gurke, in langen Stiften',
                '1 Bund Koriander',
                '2 rote Chilis, in Ringen',
                '1 TL Maggi Würze',
            ],
        },
    ],
    steps: [
        {
            title: 'Gemüse einlegen',
            text: 'Rettich- und Karottenstifte mit dem Salz vermengen, 10 Minuten ziehen lassen, dann abspülen und gut ausdrücken. Zucker in warmem Wasser und Essig auflösen, über das Gemüse in ein Glas gießen und mindestens 1 Stunde ziehen lassen.',
            tip: 'Rettich riecht beim Öffnen des Glases kräftig. Das ist normal und verschwindet im Sandwich. Im Kühlschrank hält das Gemüse eine Woche.',
        },
        {
            title: 'Fleisch marinieren',
            text: 'Zitronengras, Fischsauce, Zucker, Austernsauce, Knoblauch und Öl verrühren. Das Fleisch darin wenden, bis jede Scheibe bedeckt ist. Mindestens 30 Minuten marinieren, gern über Nacht im Kühlschrank.',
            tip: 'Das Fleisch vorher 20 Minuten ins Gefrierfach legen – dann lässt es sich viel leichter dünn schneiden. Oder an der Fleischtheke um dünne Scheiben bitten.',
        },
        {
            title: 'Grillen, bis es karamellisiert',
            text: 'Das Fleisch auf dem Grill, in einer sehr heißen Gusseisenpfanne oder unter dem Backofengrill etwa 2 Minuten pro Seite braten, bis die Ränder dunkel und karamellisiert sind.',
            tip: 'Die dunklen, klebrigen Ränder sind der Geschmack. In Portionen braten – zu viel Fleisch in der Pfanne kocht statt zu bräunen.',
        },
        {
            title: 'Brot knusprig backen',
            text: 'Die Baguettes nach Packung backen (gekaufte bei 200 °C 5 Minuten aufwärmen), bis die Kruste beim Drücken knistert. Längs aufschneiden, eine Seite verbunden lassen, und etwas weiche Krume herauszupfen.',
            tip: 'Noch warm belegen: Die Kruste bleibt knusprig und die Pastete wird etwas weich.',
        },
        {
            title: 'Belegen und sofort essen',
            text: 'Eine Seite mit Pastete, die andere mit Mayonnaise bestreichen. Ein paar Tropfen Maggi darauf, dann Fleisch, abgetropftes Gemüse, Gurke, Koriander und Chili. Zusammendrücken und innerhalb weniger Minuten essen, solange das Brot noch knistert.',
            tip: 'Sparsam mit Maggi: Ein paar Tropfen reichen, damit das ganze Sandwich nach Saigon schmeckt.',
        },
    ],
    shopping: [
        { need: 'Baguette', where: 'Helles Aufback-Baguette bei Lidl, Aldi oder REWE, oder eine vietnamesische Bäckerei. Alternativ weiche Baguettebrötchen. Kein Sauerteig- oder Landbaguette: zu zäh.' },
        { need: 'Schweinenacken', where: 'An jeder Fleischtheke in 5 mm dünnen Scheiben, oder abgepackte Schweinenackensteaks in Streifen schneiden.' },
        { need: 'Leberpastete', where: 'Kühlregal bei REWE oder Edeka (Pastete oder Pâté). Notfalls feine Leberwurst.' },
        { need: 'Weißer Rettich', where: 'In den meisten Supermärkten von Herbst bis Frühjahr. Sonst Kohlrabi oder mehr Karotte.' },
        { need: 'Zitronengras', where: 'Frisch im Gemüseregal größerer Supermärkte, tiefgekühlt im Asia-Markt. Die TK-Variante ist schon gehackt.' },
        { need: 'Maggi Würze', where: 'Die Originalflasche steht in jedem Supermarkt. Alternativ helle Sojasauce.' },
        { need: 'Kewpie-Mayonnaise', where: 'Asia-Markt. Sonst normale Mayonnaise mit einer Prise Zucker und ein paar Tropfen Reisessig.' },
    ],
    faq: [
        { q: 'Welches Brot nimmt man für Bánh mì in Deutschland?', a: 'Am besten ein helles, luftiges Aufback-Baguette aus dem Supermarkt, frisch aufgebacken, bis die Kruste knistert. Kräftige Bäcker-Baguettes sind zu zäh. In Städten mit vietnamesischer Community gibt es echte Bánh-mì-Brote in vietnamesischen Bäckereien.' },
        { q: 'Was ist in einem klassischen Bánh mì?', a: 'Baguette, Leberpastete, Mayonnaise, Fleisch (z. B. gegrilltes Schwein, Schweinewurst oder Hähnchen), süß-sauer eingelegter Rettich und Karotte, Gurke, Koriander, Chili und ein paar Tropfen Maggi oder Sojasauce.' },
        { q: 'Kann man Bánh mì vorbereiten?', a: 'Das eingelegte Gemüse hält eine Woche, das Fleisch kann über Nacht marinieren. Belegt wird aber erst kurz vor dem Essen, sonst weicht das Brot auf.' },
        { q: 'Gibt es Bánh mì vegetarisch?', a: 'Ja. Statt Fleisch festen Tofu in Scheiben mit derselben Marinade (Fischsauce durch Sojasauce ersetzen) knusprig braten, die Pastete weglassen und mehr Mayonnaise oder Avocado nehmen.' },
        { q: 'Warum Maggi in einem vietnamesischen Sandwich?', a: 'Maggi Würze kam in der französischen Kolonialzeit nach Vietnam und gehört seitdem in fast jeden Bánh-mì-Laden. Ein paar Tropfen geben dem Sandwich seinen typischen, würzigen Geschmack.' },
    ],
    more: [
        { t: 'Pho Rezept wie in Hanoi', h: '/stories/pho-rezept' },
        { t: 'Vietnamesische Frühlingsrollen Rezept', h: '/stories/fruehlingsrollen-rezept' },
        { t: 'Sommerrollen Rezept mit Erdnusssauce', h: '/stories/sommerrollen-rezept' },
        { t: 'Vietnamesische Zutaten kaufen in Deutschland', h: '/stories/vietnamesische-zutaten-kaufen' },
        { t: 'The five Vietnamese dishes on every German menu (English)', h: '/stories/vietnamese-dishes-german-menus' },
    ],
};

export default function Page() {
    return <DeRezept r={r} />;
}
