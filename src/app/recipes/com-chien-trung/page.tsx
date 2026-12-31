'use client';
// [CẦN NẤU THỬ] New recipe (Dec 2026): cook it, check amounts and times, add own photos, then remove this line.
import RecipeLayout, { RecipeData } from '../_components/RecipeLayout';

const recipe: RecipeData = {
    slug: "com-chien-trung",
    title: "Cơm Chiên Trứng (Vietnamese Egg Fried Rice)",
    subtitle: "Day-old rice, eggs, garlic and spring onions, fried hot and seasoned with fish sauce. The best way to use leftover rice.",
    category: "MAIN COURSE",
    difficulty: "Easy",
    totalTime: "15 min",
    rating: 0,
    baseServings: 2,
    heroImage: "/images/recipes/com-chien-trung.jpg",
    intro: "Cơm chiên trứng is what Vietnamese families make with yesterday’s rice. It takes 15 minutes and needs nothing special: eggs, garlic, spring onions and a little fish sauce.\n\nCold rice from the fridge is the key. Freshly cooked rice is too soft and turns mushy in the pan.\n\nEat it on its own with cucumber slices, or next to grilled meat.",
    swaps: [
        { need: "Jasmine rice", buy: "Jasminreis in every supermarket.", swap: "Basmati also works if it is cold and dry." },
        { need: "Fish sauce", buy: "Asia-Markt or Asia aisle.", swap: "Soy sauce only, plus a pinch of salt." },
    ],
    ingredientSections: [
        {
            title: "Fried rice",
            items: [
                { amount: 500, unit: "g", name: "cooked jasmine rice", note: "cold, from the day before" },
                { amount: 3, name: "eggs" },
                { amount: 2, unit: "tbsp", name: "neutral oil" },
                { amount: 3, name: "garlic cloves", note: "finely chopped" },
                { amount: 3, name: "spring onions", note: "white and green parts separated, sliced" },
                { amount: 1, unit: "tbsp", name: "fish sauce" },
                { amount: 1, unit: "tsp", name: "soy sauce" },
                { amount: 0.5, unit: "tsp", name: "black pepper" },
                { amount: 0.5, name: "cucumber", note: "sliced, to serve" },
            ],
        },
    ],
    steps: [
        {
            title: "Loosen the rice",
            description: "Break up the cold rice with your fingers so there are no clumps.",
        },
        {
            title: "Scramble the eggs",
            description: "Heat 1 tbsp oil in a large pan or wok on high heat, add the beaten eggs and stir until just set. Take them out.",
        },
        {
            title: "Fry the rice",
            description: "Add the remaining oil, fry the garlic and white spring onion for 20 seconds, then add the rice. Spread it out and let it sit for 1 minute before tossing, so it toasts. Repeat for 4–5 minutes.",
            tip: "A big pan and high heat give dry, separate grains.",
        },
        {
            title: "Season",
            description: "Add the fish sauce and soy sauce around the edge of the pan, toss, then return the eggs, add the green spring onion and pepper. Serve with cucumber.",
        },
    ],
};

export default function Page() {
    return <RecipeLayout recipe={recipe} />;
}
