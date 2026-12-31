'use client';
// [CẦN NẤU THỬ] New recipe (Dec 2026): cook it, check amounts and times, add own photos, then remove this line.
import RecipeLayout, { RecipeData } from '../_components/RecipeLayout';

const recipe: RecipeData = {
    slug: "cai-thia-xao-toi",
    title: "Cải Thìa Xào Tỏi (Garlic Pak Choi Stir-Fry)",
    subtitle: "Pak choi stir-fried fast with lots of garlic and a little oyster sauce. The green dish on almost every Vietnamese table, in 10 minutes.",
    category: "VEGETARIAN",
    difficulty: "Easy",
    totalTime: "10 min",
    rating: 0,
    baseServings: 3,
    heroImage: "/images/recipes/cai-thia-xao-toi.jpg",
    intro: "Every Vietnamese meal needs something green. In Vietnam it is often water spinach (rau muống), which is hard to find in Germany. Pak choi is sold in most supermarkets and makes an excellent replacement.\n\nThe method is the same: very hot pan, plenty of garlic, a short cooking time, so the stems stay crisp and the leaves just wilt.\n\nServe it next to rice and any braised or grilled dish.",
    swaps: [
        { need: "Pak choi", buy: "Pak Choi in most supermarkets.", swap: "Spinach (Blattspinat), broccoli or green beans; adjust the time." },
        { need: "Oyster sauce", buy: "Austernsauce in the Asia aisle.", swap: "Soy sauce with a pinch of sugar." },
    ],
    ingredientSections: [
        {
            title: "Stir-fry",
            items: [
                { amount: 500, unit: "g", name: "pak choi", note: "halved or quartered lengthwise, washed" },
                { amount: 5, name: "garlic cloves", note: "crushed and chopped" },
                { amount: 1.5, unit: "tbsp", name: "neutral oil" },
                { amount: 1, unit: "tbsp", name: "oyster sauce", note: "or 2 tsp soy sauce for vegetarian" },
                { amount: 1, unit: "tsp", name: "fish sauce", note: "optional" },
                { amount: 0.5, unit: "tsp", name: "sugar" },
                { amount: 2, unit: "tbsp", name: "water" },
            ],
        },
    ],
    steps: [
        {
            title: "Dry the pak choi",
            description: "Wash well, especially between the stems, then shake or spin dry. Wet vegetables steam instead of frying.",
        },
        {
            title: "Fry the garlic",
            description: "Heat the oil in a wok or large pan until very hot, add half the garlic and stir for 15 seconds until fragrant, not brown.",
        },
        {
            title: "Stir-fry",
            description: "Add the pak choi stems first, toss for 1 minute, then the leaves. Add the oyster sauce, fish sauce, sugar and water and toss for 1–2 minutes until the leaves wilt.",
            tip: "Cook in two batches if your pan is small.",
        },
        {
            title: "Finish",
            description: "Add the rest of the garlic, toss once and serve straight away.",
        },
    ],
};

export default function Page() {
    return <RecipeLayout recipe={recipe} />;
}
