'use client';
// [CẦN NẤU THỬ] New recipe (Dec 2026): cook it, check amounts and times, add own photos, then remove this line.
import RecipeLayout, { RecipeData } from '../_components/RecipeLayout';

const recipe: RecipeData = {
    slug: "banh-mi-op-la",
    title: "Bánh Mì Ốp La (Vietnamese Fried Egg Breakfast)",
    subtitle: "Crispy fried eggs with soy sauce, pepper and a warm baguette for dipping. Saigon’s favourite breakfast, made with an Aufback-Baguette.",
    category: "MAIN COURSE",
    difficulty: "Easy",
    totalTime: "10 min",
    rating: 0,
    baseServings: 2,
    heroImage: "/images/recipes/banh-mi-op-la.jpg",
    intro: "Bánh mì ốp la is a classic Saigon breakfast: eggs fried until the edges are crisp, served in the pan with a little soy sauce or Maggi and black pepper, and a warm baguette to tear and dip into the yolk.\n\nIn Germany a light, crusty Aufback-Baguette from the supermarket comes close to the airy Vietnamese bread. Warm it in the oven while the eggs fry.\n\nAdd cucumber, tomato and coriander on the side, or tuck everything into the bread.",
    swaps: [
        { need: "Baguette", buy: "Aufback-Baguette or a light Baguette from the bakery.", swap: "Any crusty white roll." },
        { need: "Soy sauce", buy: "Maggi Würze is what many Vietnamese families use." },
    ],
    ingredientSections: [
        {
            title: "Eggs",
            items: [
                { amount: 4, name: "eggs" },
                { amount: 1, unit: "tbsp", name: "neutral oil" },
                { amount: 1, name: "shallot", note: "thinly sliced, optional" },
                { amount: 2, unit: "tsp", name: "soy sauce", note: "or Maggi Würze" },
                { amount: 0.25, unit: "tsp", name: "black pepper" },
            ],
        },
        {
            title: "To serve",
            items: [
                { amount: 2, name: "small baguettes", note: "Aufback-Baguette" },
                { amount: 0.5, name: "cucumber", note: "sliced" },
                { amount: 1, name: "tomato", note: "sliced" },
                { amount: 1, name: "small bunch coriander" },
                { amount: 1, name: "red chilli", note: "sliced, optional" },
            ],
        },
    ],
    steps: [
        {
            title: "Warm the bread",
            description: "Bake the baguettes as the packet says, usually 6–8 minutes at 200 °C, until crackly.",
        },
        {
            title: "Fry the shallot",
            description: "Heat the oil in a small pan, fry the shallot until lightly golden, 1 minute.",
        },
        {
            title: "Fry the eggs",
            description: "Crack in the eggs and fry on medium-high heat until the whites are set and the edges are brown and crisp, about 3 minutes. Keep the yolks runny.",
            tip: "Spoon a little hot oil over the whites so they set before the yolks cook through.",
        },
        {
            title: "Season and serve",
            description: "Drizzle with soy sauce, add pepper and chilli and serve in the pan with the bread, cucumber, tomato and coriander.",
        },
    ],
};

export default function Page() {
    return <RecipeLayout recipe={recipe} />;
}
