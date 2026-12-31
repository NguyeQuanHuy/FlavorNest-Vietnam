'use client';
// [CẦN NẤU THỬ] New recipe (Dec 2026): cook it, check amounts and times, add own photos, then remove this line.
import RecipeLayout, { RecipeData } from '../_components/RecipeLayout';

const recipe: RecipeData = {
    slug: "dau-hu-sot-ca-chua",
    title: "Đậu Hũ Sốt Cà Chua (Tofu in Tomato Sauce)",
    subtitle: "Golden fried tofu in a quick, savoury tomato sauce with spring onions. A Vietnamese family classic made with supermarket tofu and tomatoes.",
    category: "VEGETARIAN",
    difficulty: "Easy",
    totalTime: "25 min",
    rating: 0,
    baseServings: 3,
    heroImage: "/images/recipes/dau-hu-sot-ca-chua.jpg",
    intro: "Đậu hũ sốt cà chua is the dish many Vietnamese families make when they want something cheap, quick and good with rice. Fried tofu cubes are simmered in a sauce of fresh tomatoes, a little fish sauce or soy sauce, and spring onions.\n\nIn Germany, firm tofu (Tofu natur) and ripe tomatoes are in every supermarket. For a vegetarian version use soy sauce instead of fish sauce.\n\nThe trick is to fry the tofu well first, so it stays firm in the sauce.",
    swaps: [
        { need: "Firm tofu", buy: "Tofu natur in the supermarket fridge." },
        { need: "Tomatoes", buy: "Strauchtomaten or Rispentomaten have the most flavour.", swap: "1 can chopped tomatoes (Dose gehackte Tomaten)." },
    ],
    ingredientSections: [
        {
            title: "Tofu",
            items: [
                { amount: 400, unit: "g", name: "firm tofu", note: "cut into 3 cm cubes, patted dry" },
                { amount: 3, unit: "tbsp", name: "neutral oil" },
            ],
        },
        {
            title: "Sauce",
            items: [
                { amount: 4, name: "ripe tomatoes", note: "about 500 g, chopped" },
                { amount: 2, name: "shallots", note: "finely chopped" },
                { amount: 1, name: "garlic clove", note: "finely chopped" },
                { amount: 1.5, unit: "tbsp", name: "fish sauce", note: "or light soy sauce" },
                { amount: 1, unit: "tsp", name: "sugar" },
                { amount: 100, unit: "ml", name: "water" },
                { amount: 2, name: "spring onions", note: "sliced" },
                { amount: 0.5, unit: "tsp", name: "black pepper" },
            ],
        },
    ],
    steps: [
        {
            title: "Dry the tofu",
            description: "Press the tofu between kitchen paper for 10 minutes and cut into cubes. Dry tofu fries crisp and does not spit.",
        },
        {
            title: "Fry the tofu",
            description: "Heat the oil in a non-stick pan and fry the tofu on medium-high heat, turning, until golden on most sides, 8–10 minutes. Set aside.",
        },
        {
            title: "Cook the tomatoes",
            description: "In the same pan, fry the shallots and garlic for 30 seconds, add the tomatoes and a pinch of salt and cook until soft, 5 minutes. Press them with the spoon so they break down.",
        },
        {
            title: "Simmer",
            description: "Add the fish sauce, sugar and water, then the tofu. Simmer for 5 minutes, spooning the sauce over the tofu.",
            tip: "Canned chopped tomatoes work in winter. Use one 400 g can and skip the water.",
        },
        {
            title: "Finish",
            description: "Taste, adjust with fish sauce or sugar, scatter the spring onions and pepper and serve with rice.",
        },
    ],
};

export default function Page() {
    return <RecipeLayout recipe={recipe} />;
}
