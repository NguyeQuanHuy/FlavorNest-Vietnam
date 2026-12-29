'use client';
import RecipeLayout, { RecipeData } from '../_components/RecipeLayout';

const recipe: RecipeData = {
    slug: 'banh-mi',
    title: "Lemongrass Pork Bánh Mì",
    subtitle: "Crisp baguette, caramelised lemongrass pork, pâté, quick pickles and herbs: Vietnam's famous sandwich, made with a German supermarket baguette, Maggi and Rettich.",
    category: 'MAIN COURSE',
    difficulty: 'Easy',
    totalTime: '1 hr 30 min',
    rating: 4.9,
    baseServings: 4,
    heroImage: '/images/recipes/banh-mi.jpg',
    intro: `Bánh mì started with the baguette the French brought to Vietnam in the 19th century. Vietnamese bakers made it lighter, with a thin crust that shatters and a soft, airy inside, and filled it with things no French baker would have imagined: liver pâté, grilled lemongrass pork, sweet-sour pickled daikon and carrot, cucumber, coriander, chilli and a few drops of Maggi. Every bite is crunchy, rich, fresh and a little sour at once.

The bread is the hardest part outside Vietnam. A dense, chewy German bakery baguette fights back when you bite it. A light bake-off baguette (Aufback-Baguette) from Lidl, Aldi or REWE is much closer: bake it until the crust crackles and split it while hot. If you live near a Vietnamese bakery, as in Berlin or Leipzig, buy your bread there.

The rest is easy, and one ingredient is already German-Swiss: Maggi Würze, the seasoning in every bánh mì shop in Saigon, stands on the shelf of every German supermarket. White radish (Rettich) does the job of daikon, and pork neck (Schweinenacken), the classic German barbecue cut, stays juicy on the grill. Make the pickles first: they need an hour and keep for a week.`,
    swaps: [
        { need: "Vietnamese baguette", buy: "Aufback-Baguette (bake-off) at Lidl, Aldi or REWE, or a Vietnamese bakery.", swap: "Soft Baguettebrötchen. Avoid dense sourdough or rustic baguettes: too chewy." },
        { need: "Pork shoulder for grilling", buy: "Schweinenacken, sliced 5 mm thin, at any meat counter.", swap: "Packed Schweinenackensteaks, cut into thin strips." },
        { need: "Pork liver pâté", buy: "Leberpastete or pâté in the deli section at REWE or Edeka.", swap: "Fine liver sausage (feine Leberwurst) works in a pinch." },
        { need: "Củ cải trắng (daikon)", buy: "Weißer Rettich at most supermarkets, autumn to spring.", swap: "Kohlrabi or extra carrot, cut into thin sticks." },
        { need: "Maggi seasoning", buy: "Maggi Würze, the original bottle, in every German supermarket.", swap: "Light soy sauce. Use only a few drops of either." },
        { need: "Kewpie mayonnaise", buy: "Asia shop.", swap: "Normal mayonnaise with a pinch of sugar and a few drops of rice vinegar." },
    ],
    ingredientSections: [
        {
            title: "Quick pickles (đồ chua)",
            items: [
                { amount: 200, unit: "g", name: "daikon or white radish (Rettich)", note: "cut into thin sticks" },
                { amount: 1, name: "carrot", note: "cut into thin sticks" },
                { amount: 150, unit: "ml", name: "warm water" },
                { amount: 100, unit: "ml", name: "rice vinegar or white wine vinegar" },
                { amount: 4, unit: "tbsp", name: "sugar" },
                { amount: 1, unit: "tsp", name: "salt" },
            ],
        },
        {
            title: "Lemongrass pork",
            items: [
                { amount: 400, unit: "g", name: "pork shoulder or neck (Schweinenacken)", note: "sliced 5 mm thin" },
                { amount: 2, name: "lemongrass stalks", note: "white part, minced; or 2 tbsp frozen" },
                { amount: 2, unit: "tbsp", name: "fish sauce" },
                { amount: 2, unit: "tbsp", name: "sugar" },
                { amount: 1, unit: "tbsp", name: "oyster sauce" },
                { amount: 3, name: "garlic cloves", note: "minced" },
                { amount: 1, unit: "tbsp", name: "neutral oil" },
            ],
        },
        {
            title: "Assembly",
            items: [
                { amount: 4, name: "baguettes", note: "Vietnamese, or bake-off baguettes" },
                { amount: 4, unit: "tbsp", name: "pork liver pâté" },
                { amount: 4, unit: "tbsp", name: "mayonnaise", note: "Kewpie preferred" },
                { amount: 1, name: "cucumber", note: "cut into long spears" },
                { amount: 1, name: "bunch fresh coriander" },
                { amount: 2, name: "red chillies", note: "sliced" },
                { amount: 1, unit: "tsp", name: "Maggi seasoning sauce" },
            ],
        },
    ],
    steps: [
        {
            title: "Make the quick pickles",
            description: "Rub the radish and carrot sticks with the salt, leave for 10 minutes, then rinse and squeeze them dry. Stir the sugar into the warm water and vinegar until dissolved, pour it over the vegetables in a jar and leave for at least 1 hour.",
            tip: "Radish smells strong when you open the jar. That is normal and fades in the sandwich. The pickles keep for a week in the fridge.",
        },
        {
            title: "Marinate the pork",
            description: "Mix the lemongrass, fish sauce, sugar, oyster sauce, garlic and oil. Toss the sliced pork in it until every piece is coated. Marinate for at least 30 minutes, or overnight in the fridge.",
            tip: "Put the meat in the freezer for 20 minutes before slicing: thin, even slices are much easier.",
        },
        {
            title: "Grill until caramelised",
            description: "Cook the pork on a hot grill, a very hot cast-iron pan or under the oven grill (Grillfunktion) for about 2 minutes per side, until the edges are dark and caramelised.",
            tip: "The charred, sticky edges are the flavour. Cook in batches and do not crowd the pan, or the meat steams instead of browning.",
        },
        {
            title: "Crisp the bread",
            description: "Bake the baguettes as the packet says, or warm bought ones at 200°C for 5 minutes, until the crust crackles when you press it. Split them lengthwise, leaving one side attached, and pull out a little of the soft inside to make room.",
            tip: "Fill the bread while it is still warm: the crust stays crisp and the pâté softens a little.",
        },
        {
            title: "Fill and eat",
            description: "Spread pâté on one side and mayonnaise on the other. Add a few drops of Maggi, then the grilled pork, drained pickles, cucumber, coriander and chilli. Press it closed and eat within a few minutes, while the bread still crackles.",
            tip: "Go easy on the Maggi: a few drops are enough to make the whole sandwich taste like Saigon.",
        },
    ],
};
export default function Page() { return <RecipeLayout recipe={recipe} />; } 
