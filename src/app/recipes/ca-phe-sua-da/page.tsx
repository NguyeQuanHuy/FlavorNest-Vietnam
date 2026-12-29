'use client';
import RecipeLayout, { RecipeData } from '../_components/RecipeLayout';

const recipe: RecipeData = {
    slug: 'ca-phe-sua-da',
    title: 'Cà Phê Sữa Đá (Vietnamese Iced Coffee)',
    subtitle: 'Strong robusta coffee dripped through a phin onto sweetened condensed milk and poured over ice. How to make it in Germany: Milchmädchen, not Kondensmilch.',
    category: 'DESSERT',
    difficulty: 'Easy',
    totalTime: '10 min',
    rating: 4.9,
    baseServings: 1,
    heroImage: '/images/recipes/ca-phe-sua-da.jpg',
    intro: 'Ca phe sua da is Vietnam distilled into a glass. Strong robusta coffee drips slowly through a phin filter onto a thick layer of sweetened condensed milk, then poured over ice. The ritual is part of the experience — the slow drip, the anticipation, then the stir and the first sip of something bitter, sweet, and cold all at once. It is the most ordered drink in the country and has been for decades.\n\nIn Germany, watch out for one word: Kondensmilch in a German supermarket (Bärenmarke, Glücksklee) is unsweetened evaporated milk and will not work. You need gezuckerte Kondensmilch, sold as Milchmädchen in tubes and cans next to it, or the Longevity brand from the Asia shop. Vietnamese robusta (Trung Nguyên and similar) and the little phin filter are both at Asian shops; with a stovetop Espressokocher and a dark espresso blend you get very close. In winter, skip the ice and drink it hot: cà phê sữa nóng.',
    swaps: [
        { need: "Sweetened condensed milk", buy: "Milchmädchen (gezuckerte Kondensmilch) next to the coffee creamers, or Longevity at the Asia shop.", swap: "Not \"Kondensmilch\" (Bärenmarke, Glücksklee): it is unsweetened. In a pinch, milk plus 2 tsp sugar." },
        { need: "Vietnamese robusta coffee", buy: "Trung Nguyên or other Vietnamese ground coffee at the Asia shop.", swap: "A dark espresso blend with robusta (look for \"Robusta\" on the pack)." },
        { need: "Phin filter", buy: "Asia shop or online, a few euros.", swap: "A stovetop Espressokocher (moka pot), or a French press made extra strong." },
    ],
    ingredientSections: [
        {
            title: 'Per serving',
            items: [
                { amount: 2, unit: 'tbsp', name: 'Vietnamese robusta coffee grounds' },
                { amount: 120, unit: 'ml', name: 'hot water', note: 'just off the boil' },
                { amount: 2, unit: 'tbsp', name: 'sweetened condensed milk', note: 'Milchmädchen in Germany' },
                { amount: 1, unit: 'cup', name: 'ice cubes' },
            ],
        },
    ],
    steps: [
        {
            title: 'Add condensed milk to glass',
            description: 'Spoon condensed milk into the bottom of a tall glass. Do not stir yet.',
        },
        {
            title: 'Brew coffee via phin',
            description: 'Place the phin filter on top of the glass. Add coffee grounds and press the filter plate down lightly. Pour a small amount of hot water to bloom the grounds for 30 seconds, then fill the phin to the top. Allow to drip completely — about 4 to 5 minutes.',
            tip: 'Do not rush the drip. A faster pour means weaker coffee. The slow drip is where the flavour develops.',
        },
        {
            title: 'Stir and pour over ice',
            description: 'Once all the coffee has dripped through, stir the hot coffee and condensed milk together vigorously until fully combined. Fill a separate glass with ice and pour the coffee mixture over it. Serve immediately.',
        },
    ],
};

export default function Page() {
    return <RecipeLayout recipe={recipe} />;
}
