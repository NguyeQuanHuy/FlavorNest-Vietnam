'use client';
// [CẦN NẤU THỬ] New recipe (Dec 2026): cook it, check amounts and times, add own photos, then remove this line.
import RecipeLayout, { RecipeData } from '../_components/RecipeLayout';

const recipe: RecipeData = {
    slug: "mi-xao-bo",
    title: "Mì Xào Bò (Stir-Fried Egg Noodles with Beef)",
    subtitle: "Egg noodles, tender beef and crisp vegetables tossed in a hot pan with oyster sauce. A 25-minute dinner from the supermarket.",
    category: "MAIN COURSE",
    difficulty: "Easy",
    totalTime: "25 min",
    rating: 0,
    baseServings: 2,
    heroImage: "/images/recipes/mi-xao-bo.jpg",
    intro: "Mì xào bò is a favourite in Vietnamese street kitchens and at home: yellow egg noodles stir-fried with thinly sliced beef, onion, carrot and greens.\n\nGerman supermarkets sell Mie-Nudeln (Chinese egg noodles), which are exactly right. Cook them briefly, rinse, and fry them in a very hot pan.\n\nThin slices and high heat keep the beef tender.",
    swaps: [
        { need: "Egg noodles", buy: "Mie-Nudeln in the Asia aisle.", swap: "Spaghetti cooked al dente work in a pinch." },
        { need: "Beef", buy: "Rinderhüfte or Rumpsteak. Freeze for 30 minutes to slice thinly." },
    ],
    ingredientSections: [
        {
            title: "Beef",
            items: [
                { amount: 250, unit: "g", name: "beef rump or sirloin", note: "very thinly sliced across the grain" },
                { amount: 1, unit: "tsp", name: "fish sauce" },
                { amount: 1, unit: "tsp", name: "corn starch" },
                { amount: 1, name: "garlic clove", note: "chopped" },
            ],
        },
        {
            title: "Noodles",
            items: [
                { amount: 250, unit: "g", name: "dried egg noodles", note: "Mie-Nudeln" },
                { amount: 2, unit: "tbsp", name: "neutral oil" },
                { amount: 1, name: "onion", note: "sliced" },
                { amount: 1, name: "carrot", note: "cut into thin strips" },
                { amount: 150, unit: "g", name: "pak choi or broccoli", note: "in bite-size pieces" },
                { amount: 2, unit: "tbsp", name: "oyster sauce" },
                { amount: 1, unit: "tbsp", name: "soy sauce" },
                { amount: 1, unit: "tsp", name: "sugar" },
                { amount: 3, unit: "tbsp", name: "water" },
                { amount: 2, name: "spring onions", note: "cut into 3 cm pieces" },
                { amount: 0.5, unit: "tsp", name: "black pepper" },
            ],
        },
    ],
    steps: [
        {
            title: "Marinate the beef",
            description: "Mix the beef with fish sauce, corn starch and garlic. Leave for 10 minutes.",
        },
        {
            title: "Cook the noodles",
            description: "Cook the noodles 1 minute less than the packet says, rinse under cold water and drain well. Toss with a few drops of oil.",
        },
        {
            title: "Sear the beef",
            description: "Heat 1 tbsp oil in a wok or large pan until smoking, add the beef in one layer and cook for 1 minute, toss and take out while still pink inside.",
            tip: "Do not overcrowd: fry in two batches if needed.",
        },
        {
            title: "Fry vegetables and noodles",
            description: "Add the remaining oil, fry the onion and carrot for 2 minutes, add the greens and noodles, then the oyster sauce, soy sauce, sugar and water. Toss for 2 minutes.",
        },
        {
            title: "Finish",
            description: "Return the beef and spring onions, toss for 30 seconds, add pepper and serve.",
        },
    ],
};

export default function Page() {
    return <RecipeLayout recipe={recipe} />;
}
