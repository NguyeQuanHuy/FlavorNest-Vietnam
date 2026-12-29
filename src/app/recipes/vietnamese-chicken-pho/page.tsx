'use client';
import RecipeLayout, { RecipeData } from '../_components/RecipeLayout';

const recipe: RecipeData = {
    slug: 'vietnamese-chicken-pho',
    title: 'Vietnamese Chicken Pho',
    subtitle: 'Everything pho bo promises — lighter, faster, equally soul-warming.',
    category: 'MAIN COURSE',
    difficulty: 'Easy',
    totalTime: '2 hrs 15 min',
    rating: 4.9,
    baseServings: 4,
    heroImage: '/images/recipes/vietnamese-chicken-pho.jpg',
    intro: `Pho ga became widely popular in Hanoi during periods of meat scarcity in the twentieth century, when beef was expensive and chicken was what the home cook had. What began as a pragmatic substitution became a dish beloved on its own terms. The broth is golden, the spice profile softer than beef pho, and the whole thing comes together in a fraction of the time.

In Germany, the best chicken for phở gà is a Suppenhuhn, the older boiling hen sold in most supermarkets. Like the free-range gà ta in Vietnam, it gives a deeper, more golden broth than a young roasting chicken (Hähnchen). Star anise, cinnamon and cloves are in every spice aisle, rock sugar is sold as Kandis, and German Röstzwiebeln are a good stand-in for Vietnamese fried shallots.

Photo: "A Bowl of Pho - Hanoi" by Yamato Shiya, CC BY-SA 4.0, via Wikimedia Commons.`,
    swaps: [
        { need: "Gà ta (free-range chicken)", buy: "Suppenhuhn at REWE, Edeka or Kaufland, often frozen.", swap: "A young Hähnchen plus 4 chicken wings for extra gelatin. Cook it 1 hour, not longer." },
        { need: "Rock sugar", buy: "Weißer Kandis in the tea aisle.", swap: "Plain sugar, a third less." },
        { need: "Phở noodles", buy: "Reisbandnudeln (3–5 mm) on the Asia shelf.", swap: "Fresh bánh phở from the Go Asia fridge, if you have one nearby." },
        { need: "Fried shallots (hành phi)", buy: "Asia shop.", swap: "Röstzwiebeln from the supermarket." },
        { need: "Vietnamese coriander (rau răm)", buy: "Asia shop, not always available.", swap: "Normal coriander and a little mint." },
    ],
    ingredientSections: [
        {
            title: 'Broth',
            items: [
                { amount: 1, name: 'whole chicken', note: 'about 1.5kg' },
                { amount: 2, unit: 'l', name: 'cold water' },
                { amount: 1, name: 'onion', note: 'halved, charred' },
                { amount: 40, unit: 'g', name: 'fresh ginger', note: 'halved, charred' },
                { amount: 3, name: 'star anise' },
                { amount: 1, name: 'cinnamon stick' },
                { amount: 3, name: 'cloves' },
                { amount: 2, unit: 'tbsp', name: 'fish sauce' },
                { amount: 1, unit: 'tsp', name: 'rock sugar' },
                { amount: 1, unit: 'tsp', name: 'salt' },
            ],
        },
        {
            title: 'Per bowl',
            items: [
                { amount: 80, unit: 'g', name: 'dried pho noodles', note: 'or 150g fresh' },
                { amount: 2, name: 'spring onions', note: 'sliced' },
                { amount: 1, unit: 'tbsp', name: 'crispy fried shallots' },
                { amount: 1, name: 'bunch coriander' },
            ],
        },
    ],
    steps: [
        {
            title: 'Char aromatics and toast spices',
            description: 'Char onion and ginger directly over flame until blackened. Toast star anise, cinnamon, and cloves in a dry pan 2 minutes until fragrant.',
        },
        {
            title: 'Simmer the broth',
            description: 'Place whole chicken in a pot with cold water. Bring to a boil, skim foam, add charred aromatics and spices. Reduce to a gentle simmer for 1.5 hours. Remove chicken when cooked through.',
            tip: 'Never let the broth boil vigorously — it will turn cloudy. A gentle simmer keeps it golden and clear.',
        },
        {
            title: 'Shred the chicken',
            description: 'When cool enough to handle, shred the breast and thigh meat into thin pieces by hand.',
        },
        {
            title: 'Season and assemble',
            description: 'Strain broth and season with fish sauce, rock sugar, and salt. Cook noodles and divide into bowls. Top with shredded chicken, spring onions, shallots, and coriander. Pour boiling broth over at the table.',
        },
    ],
};
export default function Page() { return <RecipeLayout recipe={recipe} />; } 
