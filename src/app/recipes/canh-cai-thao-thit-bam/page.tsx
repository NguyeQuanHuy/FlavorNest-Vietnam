'use client';
// [CẦN NẤU THỬ] New recipe (Dec 2026): cook it, check amounts and times, add own photos, then remove this line.
import RecipeLayout, { RecipeData } from '../_components/RecipeLayout';

const recipe: RecipeData = {
    slug: "canh-cai-thao-thit-bam",
    title: "Canh Cải Thảo Thịt Băm (Napa Cabbage and Pork Soup)",
    subtitle: "A light, clear Vietnamese soup of napa cabbage and minced pork, ready in 20 minutes. The everyday soup next to rice and a braised dish.",
    category: "MAIN COURSE",
    difficulty: "Easy",
    totalTime: "20 min",
    rating: 0,
    baseServings: 4,
    heroImage: "/images/recipes/canh-cai-thao-thit-bam.jpg",
    intro: "A Vietnamese family meal almost always has a bowl of canh: a simple, clear soup served alongside rice and one or two other dishes. This one uses napa cabbage, which German supermarkets sell as Chinakohl.\n\nMinced pork is seasoned and dropped into the broth in small pieces, so it cooks in minutes and flavours the soup.\n\nServe it in the middle of the table with rice and something richer, such as caramel-braised fish or pork.",
    swaps: [
        { need: "Napa cabbage", buy: "Chinakohl in most supermarkets.", swap: "Savoy cabbage (Wirsing), cooked 2 minutes longer." },
        { need: "Minced pork", buy: "Schweinehack, not gemischtes Hack.", swap: "Minced chicken or prawns." },
    ],
    ingredientSections: [
        {
            title: "Pork",
            items: [
                { amount: 200, unit: "g", name: "minced pork", note: "not mixed mince" },
                { amount: 1, name: "shallot", note: "finely chopped" },
                { amount: 1, unit: "tsp", name: "fish sauce" },
                { amount: 0.25, unit: "tsp", name: "black pepper" },
            ],
        },
        {
            title: "Soup",
            items: [
                { amount: 1.2, unit: "l", name: "water" },
                { amount: 400, unit: "g", name: "napa cabbage", note: "cut into 3 cm pieces" },
                { amount: 1, name: "carrot", note: "thinly sliced, optional" },
                { amount: 1.5, unit: "tbsp", name: "fish sauce" },
                { amount: 1, unit: "tsp", name: "salt", note: "to taste" },
                { amount: 2, name: "spring onions", note: "sliced" },
                { amount: 1, name: "small bunch coriander", note: "chopped" },
            ],
        },
    ],
    steps: [
        {
            title: "Season the pork",
            description: "Mix the minced pork with the shallot, fish sauce and pepper. Leave for 5 minutes.",
        },
        {
            title: "Start the broth",
            description: "Bring the water to the boil. Drop in the pork in small pieces with a teaspoon and simmer for 3 minutes, skimming off any foam.",
            tip: "Skimming keeps the soup clear.",
        },
        {
            title: "Add the vegetables",
            description: "Add the carrot, then the thick white parts of the cabbage, and cook for 3 minutes. Add the leafy parts and cook 2 more minutes, until just tender.",
        },
        {
            title: "Season and serve",
            description: "Season with fish sauce and salt, take off the heat and add the spring onions and coriander.",
        },
    ],
};

export default function Page() {
    return <RecipeLayout recipe={recipe} />;
}
