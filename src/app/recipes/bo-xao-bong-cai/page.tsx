'use client';
// [CẦN NẤU THỬ] New recipe (Dec 2026): cook it, check amounts and times, add own photos, then remove this line.
import RecipeLayout, { RecipeData } from '../_components/RecipeLayout';

const recipe: RecipeData = {
    slug: "bo-xao-bong-cai",
    title: "Bò Xào Bông Cải (Beef and Broccoli Stir-Fry)",
    subtitle: "Tender beef and crisp broccoli in a glossy garlic and oyster sauce, the Vietnamese way. A fast dinner with rice.",
    category: "MAIN COURSE",
    difficulty: "Easy",
    totalTime: "20 min",
    rating: 0,
    baseServings: 3,
    heroImage: "/images/recipes/bo-xao-bong-cai.jpg",
    intro: "Bò xào bông cải is a staple of Vietnamese home cooking and of the cơm phần (rice plate) stalls in Saigon: beef and broccoli or cauliflower stir-fried with garlic and a light sauce.\n\nBroccoli and beef are easy to find in any German supermarket. Blanching the broccoli briefly first means the stir-fry takes only a few minutes.\n\nServe with jasmine rice.",
    swaps: [
        { need: "Broccoli", buy: "Brokkoli; or Blumenkohl (cauliflower), blanched 2 minutes." },
        { need: "Beef", buy: "Rinderhüfte or Rumpsteak.", swap: "Chicken thigh, cooked through." },
    ],
    ingredientSections: [
        {
            title: "Beef",
            items: [
                { amount: 300, unit: "g", name: "beef rump or sirloin", note: "thinly sliced across the grain" },
                { amount: 1, unit: "tsp", name: "fish sauce" },
                { amount: 1, unit: "tsp", name: "corn starch" },
                { amount: 0.25, unit: "tsp", name: "black pepper" },
            ],
        },
        {
            title: "Stir-fry",
            items: [
                { amount: 1, name: "head broccoli", note: "about 400 g, in florets" },
                { amount: 2, unit: "tbsp", name: "neutral oil" },
                { amount: 3, name: "garlic cloves", note: "chopped" },
                { amount: 1, name: "onion", note: "in wedges" },
                { amount: 1.5, unit: "tbsp", name: "oyster sauce" },
                { amount: 1, unit: "tsp", name: "soy sauce" },
                { amount: 1, unit: "tsp", name: "sugar" },
                { amount: 4, unit: "tbsp", name: "water" },
                { amount: 1, unit: "tsp", name: "corn starch", note: "mixed with the water" },
            ],
        },
    ],
    steps: [
        {
            title: "Marinate",
            description: "Mix the beef with fish sauce, corn starch and pepper. Leave for 10 minutes.",
        },
        {
            title: "Blanch the broccoli",
            description: "Cook the florets in boiling salted water for 1½ minutes, drain and rinse with cold water.",
        },
        {
            title: "Sear the beef",
            description: "Heat 1 tbsp oil in a wok until smoking, fry the beef in one layer for 1 minute, toss and take out while still pink.",
        },
        {
            title: "Stir-fry",
            description: "Add the remaining oil, fry the garlic and onion for 1 minute, add the broccoli, then the oyster sauce, soy sauce, sugar and the water with corn starch. Toss until the sauce is glossy, 1 minute.",
            tip: "The sauce should coat the vegetables, not pool. Add a spoon of water if it gets too thick.",
        },
        {
            title: "Finish",
            description: "Return the beef, toss for 30 seconds and serve with rice.",
        },
    ],
};

export default function Page() {
    return <RecipeLayout recipe={recipe} />;
}
