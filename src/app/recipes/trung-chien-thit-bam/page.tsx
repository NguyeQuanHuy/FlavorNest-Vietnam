'use client';
// [CẦN NẤU THỬ] New recipe (Dec 2026): cook it, check amounts and times, add own photos, then remove this line.
import RecipeLayout, { RecipeData } from '../_components/RecipeLayout';

const recipe: RecipeData = {
    slug: "trung-chien-thit-bam",
    title: "Trứng Chiên Thịt Băm (Minced Pork Omelette)",
    subtitle: "A thick Vietnamese omelette with minced pork, shallots and fish sauce. Eaten with rice and nước chấm, ready in 15 minutes.",
    category: "MAIN COURSE",
    difficulty: "Easy",
    totalTime: "15 min",
    rating: 0,
    baseServings: 3,
    heroImage: "/images/recipes/trung-chien-thit-bam.jpg",
    intro: "Trứng chiên thịt băm is one of the first dishes many Vietnamese children learn to cook: eggs beaten with seasoned minced pork and shallots, fried into a thick, golden omelette and cut into wedges.\n\nIt uses only supermarket ingredients and is on the table in 15 minutes.\n\nServe with rice, sliced cucumber and a small bowl of nước chấm or soy sauce with chilli.",
    swaps: [
        { need: "Minced pork", buy: "Schweinehack.", swap: "Minced chicken or chopped prawns." },
        { need: "Shallots", buy: "Small Schalotten; half a red onion also works." },
    ],
    ingredientSections: [
        {
            title: "Omelette",
            items: [
                { amount: 5, name: "eggs" },
                { amount: 150, unit: "g", name: "minced pork" },
                { amount: 2, name: "shallots", note: "finely chopped" },
                { amount: 2, name: "spring onions", note: "sliced" },
                { amount: 2, unit: "tsp", name: "fish sauce" },
                { amount: 0.25, unit: "tsp", name: "black pepper" },
                { amount: 2, unit: "tbsp", name: "neutral oil" },
            ],
        },
    ],
    steps: [
        {
            title: "Cook the pork",
            description: "Fry the minced pork with the shallots in 1 tbsp oil for 3 minutes until no longer pink. Let it cool for a minute.",
            tip: "Cooking the pork first makes sure it is cooked through and keeps the omelette thick.",
        },
        {
            title: "Mix",
            description: "Beat the eggs with the fish sauce and pepper, stir in the pork and spring onions.",
        },
        {
            title: "Fry",
            description: "Heat the remaining oil in a 24 cm non-stick pan on medium heat, pour in the mixture and cook without stirring for 4–5 minutes until the bottom is golden and the top almost set.",
        },
        {
            title: "Flip and finish",
            description: "Slide the omelette onto a plate, flip it back into the pan and cook 2 more minutes. Cut into wedges and serve.",
        },
    ],
};

export default function Page() {
    return <RecipeLayout recipe={recipe} />;
}
