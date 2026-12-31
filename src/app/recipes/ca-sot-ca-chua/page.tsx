'use client';
// [CẦN NẤU THỬ] New recipe (Dec 2026): cook it, check amounts and times, add own photos, then remove this line.
import RecipeLayout, { RecipeData } from '../_components/RecipeLayout';

const recipe: RecipeData = {
    slug: "ca-sot-ca-chua",
    title: "Cá Sốt Cà Chua (White Fish in Tomato Sauce)",
    subtitle: "Pan-fried white fish in a tangy tomato and spring-onion sauce. Made with frozen fillets from any German supermarket.",
    category: "MAIN COURSE",
    difficulty: "Easy",
    totalTime: "30 min",
    rating: 0,
    baseServings: 3,
    heroImage: "/images/recipes/ca-sot-ca-chua.jpg",
    intro: "Cá sốt cà chua is everyday home cooking across Vietnam: fried fish simmered in a sauce of tomatoes, fish sauce and spring onions. Families use whatever fish is cheap, often mackerel or carp.\n\nIn Germany, frozen fillets of Seelachs (pollock) or Kabeljau (cod) work well. Fry them first so they hold together in the sauce.\n\nServe with rice and a green vegetable.",
    swaps: [
        { need: "White fish", buy: "Seelachs- or Kabeljaufilet, frozen (TK) or from the fish counter.", swap: "Salmon or Pangasius." },
        { need: "Dill", buy: "Dill is used with fish in northern Vietnam and is easy to find in Germany." },
    ],
    ingredientSections: [
        {
            title: "Fish",
            items: [
                { amount: 500, unit: "g", name: "white fish fillets", note: "pollock or cod, thawed and patted dry" },
                { amount: 0.5, unit: "tsp", name: "salt" },
                { amount: 2, unit: "tbsp", name: "corn starch", note: "for dusting" },
                { amount: 3, unit: "tbsp", name: "neutral oil" },
            ],
        },
        {
            title: "Sauce",
            items: [
                { amount: 3, name: "ripe tomatoes", note: "chopped" },
                { amount: 2, name: "shallots", note: "chopped" },
                { amount: 1, name: "garlic clove", note: "chopped" },
                { amount: 1.5, unit: "tbsp", name: "fish sauce" },
                { amount: 1, unit: "tsp", name: "sugar" },
                { amount: 1, unit: "tbsp", name: "tomato paste", note: "optional" },
                { amount: 100, unit: "ml", name: "water" },
                { amount: 2, name: "spring onions", note: "sliced" },
                { amount: 1, name: "small bunch dill or coriander" },
            ],
        },
    ],
    steps: [
        {
            title: "Prepare the fish",
            description: "Cut the fish into large pieces, season with salt and dust lightly with corn starch.",
        },
        {
            title: "Fry",
            description: "Fry the fish in hot oil for 2–3 minutes per side until golden. Lift out carefully.",
            tip: "Thawed fish holds a lot of water: dry it very well or it will stick and break.",
        },
        {
            title: "Make the sauce",
            description: "Fry the shallots and garlic in the same pan for 30 seconds, add the tomatoes and tomato paste and cook until soft, 5 minutes. Add fish sauce, sugar and water.",
        },
        {
            title: "Simmer",
            description: "Return the fish, spoon the sauce over and simmer gently for 5 minutes.",
        },
        {
            title: "Finish",
            description: "Add the spring onions and herbs, taste and serve with rice.",
        },
    ],
};

export default function Page() {
    return <RecipeLayout recipe={recipe} />;
}
