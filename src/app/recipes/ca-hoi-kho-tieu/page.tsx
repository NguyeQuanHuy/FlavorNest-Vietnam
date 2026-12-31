'use client';
// [CẦN NẤU THỬ] New recipe (Dec 2026): cook it, check amounts and times, add own photos, then remove this line.
import RecipeLayout, { RecipeData } from '../_components/RecipeLayout';

const recipe: RecipeData = {
    slug: "ca-hoi-kho-tieu",
    title: "Cá Hồi Kho Tiêu (Peppery Caramel-Braised Salmon)",
    subtitle: "Salmon from any German supermarket, braised Vietnamese-style in caramel, fish sauce and lots of black pepper. Rice on the side, done in 30 minutes.",
    category: "MAIN COURSE",
    difficulty: "Easy",
    totalTime: "30 min",
    rating: 0,
    baseServings: 3,
    heroImage: "/images/recipes/ca-hoi-kho-tieu.jpg",
    intro: "Cá kho tiêu is one of the most common home dishes in southern Vietnam: fish simmered in a dark, sticky sauce of caramel, fish sauce and black pepper, eaten with plain rice. At home it is usually made with catfish or mackerel. Salmon works beautifully, because its fat soaks up the sauce.\n\nThis version uses salmon fillet with skin from the supermarket fridge or fish counter, so it fits a weeknight. The sauce reduces quickly, so stay near the pan for the last five minutes.\n\nServe it with jasmine rice, sliced cucumber and a simple soup or steamed vegetables.",
    swaps: [
        { need: "Salmon", buy: "Lachsfilet mit Haut, fresh or frozen (thaw in the fridge overnight).", swap: "Mackerel (Makrele) or Pangasius work too." },
        { need: "Coconut water", buy: "Kokoswasser in a carton, no added sugar.", swap: "Plain water." },
        { need: "Fish sauce", buy: "Asia-Markt or the Asia aisle." },
    ],
    ingredientSections: [
        {
            title: "Fish",
            items: [
                { amount: 500, unit: "g", name: "salmon fillet with skin", note: "cut into 4–5 cm pieces" },
                { amount: 1.5, unit: "tbsp", name: "fish sauce" },
                { amount: 1, unit: "tsp", name: "black pepper", note: "coarsely ground" },
                { amount: 2, name: "shallots", note: "finely chopped" },
                { amount: 2, name: "garlic cloves", note: "finely chopped" },
            ],
        },
        {
            title: "Braising sauce",
            items: [
                { amount: 2, unit: "tbsp", name: "sugar", note: "for the caramel" },
                { amount: 1, unit: "tbsp", name: "neutral oil" },
                { amount: 120, unit: "ml", name: "water or coconut water" },
                { amount: 1, unit: "tsp", name: "dark soy sauce", note: "optional, for colour" },
                { amount: 2, name: "spring onions", note: "cut into 3 cm pieces" },
                { amount: 1, name: "red chilli", note: "sliced, optional" },
                { amount: 1, unit: "tsp", name: "black pepper", note: "coarsely ground, to finish" },
            ],
        },
    ],
    steps: [
        {
            title: "Marinate",
            description: "Mix the salmon with the fish sauce, pepper, half the shallots and garlic. Leave for 10 minutes.",
        },
        {
            title: "Make the caramel",
            description: "Heat the oil and sugar in a wide pan over medium heat without stirring until the sugar turns the colour of dark honey, 3–4 minutes. Take it off the heat as soon as it smells caramelised: burnt caramel turns bitter.",
            tip: "Keep a splash of water ready. It stops the caramel at the right colour.",
        },
        {
            title: "Add the aromatics",
            description: "Back on low heat, add the rest of the shallots and garlic and stir for 30 seconds.",
        },
        {
            title: "Braise",
            description: "Lay the salmon in the pan skin side down, add the marinade, water and soy sauce. Simmer gently for 8–10 minutes, spooning the sauce over the fish. Turn the pieces once, carefully.",
        },
        {
            title: "Reduce",
            description: "Turn up the heat for the last 3–4 minutes until the sauce is thick and glossy. Add the spring onion, chilli and the last pepper, and serve with rice.",
            tip: "Taste the sauce before serving: it should be salty-sweet and peppery. Add a little water if it is too salty.",
        },
    ],
};

export default function Page() {
    return <RecipeLayout recipe={recipe} />;
}
