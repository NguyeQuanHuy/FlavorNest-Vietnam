'use client';
import RecipeLayout, { RecipeData } from '../_components/RecipeLayout';

const recipe: RecipeData = {
    slug: 'bun-bo-nam-bo',
    title: 'Bún Bò Nam Bộ (Vietnamese Beef Noodle Salad)',
    subtitle: 'Warm garlic-lemongrass beef over cool rice noodles, herbs, peanuts and nước chấm. The dish every Vietnamese restaurant in Germany sells, made at home in 30 minutes.',
    category: 'MAIN COURSE',
    difficulty: 'Easy',
    totalTime: '30 min',
    rating: 4.8,
    baseServings: 4,
    heroImage: '/images/recipes/bun-bo-nam-bo.jpg',
    intro: `Bún bò Nam Bộ means "Southern beef noodles", although the dish is best known from Hanoi. It is a bowl without soup: cool rice noodles at the bottom, then lettuce and herbs, then beef stir-fried hot with garlic, lemongrass and onion, finished with peanuts, crispy shallots and a light nước chấm poured over the top. You mix it all together at the table.

If you live in Germany you have probably eaten it already. It is on the menu of almost every Vietnamese restaurant, often as "Bun Bo Nam Bo" or "Bún bò Nam Bộ – Reisnudelsalat mit Rindfleisch". It is also one of the easiest Vietnamese dishes to cook at home, because everything except the noodles and fish sauce comes from an ordinary supermarket.

The secret is temperature and speed. The beef goes into a very hot pan in small batches and cooks for about two minutes, so it browns instead of stewing in its juice. It lands on the noodles while still sizzling, and the sauce collects at the bottom of the bowl.`,
    swaps: [
        { need: 'Beef', buy: 'Rinderhüfte, Roastbeef or Rumpsteak, sliced thinly across the grain. Ask the butcher to slice it, or freeze it for 30 minutes so it cuts easily.', swap: 'Beef stir-fry strips (Geschnetzeltes) work if they are thin.' },
        { need: 'Rice vermicelli (bún)', buy: 'Asian shops and the world-food aisle of large supermarkets: thin round "Reisnudeln" or "Reis-Vermicelli".', swap: 'Flat rice noodles work, but the dish feels heavier.' },
        { need: 'Lemongrass', buy: 'Fresh in many supermarkets near the herbs (Zitronengras), or frozen and chopped in Asian shops.', swap: 'Grated zest of one lime in the marinade.' },
        { need: 'Vietnamese herbs (perilla, rau răm)', buy: 'Asian shops, usually on delivery days.', swap: 'Mint and coriander from the supermarket. Use plenty.' },
        { need: 'Pickled carrot and green papaya', buy: 'Make a quick pickle with grated carrot and kohlrabi or daikon (Rettich): vinegar, sugar, a pinch of salt, 20 minutes.' },
        { need: 'Crispy fried shallots', buy: 'Röstzwiebeln from any supermarket are close enough.' },
    ],
    ingredientSections: [
        {
            title: 'Beef and marinade',
            items: [
                { amount: 500, unit: 'g', name: 'beef rump or sirloin', note: 'sliced 2–3 mm thick, across the grain' },
                { amount: 2, name: 'lemongrass stalks', note: 'white part, very finely chopped' },
                { amount: 4, name: 'garlic cloves', note: 'finely chopped, divided' },
                { amount: 1.5, unit: 'tbsp', name: 'fish sauce' },
                { amount: 1, unit: 'tbsp', name: 'sugar' },
                { amount: 1, unit: 'tbsp', name: 'oyster sauce', note: 'optional' },
                { amount: 0.5, unit: 'tsp', name: 'black pepper' },
                { amount: 2, unit: 'tbsp', name: 'neutral oil', note: 'for frying' },
                { amount: 1, name: 'onion', note: 'cut into thin wedges' },
            ],
        },
        {
            title: 'Bowls',
            items: [
                { amount: 300, unit: 'g', name: 'dried rice vermicelli' },
                { amount: 1, name: 'small head of lettuce', note: 'shredded' },
                { amount: 150, unit: 'g', name: 'bean sprouts' },
                { amount: 1, name: 'large bunch of mint, coriander and perilla' },
                { amount: 1, name: 'carrot', note: 'grated, quick-pickled' },
                { amount: 60, unit: 'g', name: 'roasted peanuts', note: 'roughly crushed' },
                { amount: 4, unit: 'tbsp', name: 'crispy fried shallots' },
            ],
        },
        {
            title: 'Light nước chấm',
            items: [
                { amount: 3, unit: 'tbsp', name: 'fish sauce' },
                { amount: 3, unit: 'tbsp', name: 'sugar' },
                { amount: 3, unit: 'tbsp', name: 'lime juice' },
                { amount: 150, unit: 'ml', name: 'warm water' },
                { amount: 1, name: 'garlic clove', note: 'finely chopped' },
                { amount: 1, name: 'red chilli', note: 'sliced' },
            ],
        },
    ],
    steps: [
        {
            title: 'Marinate the beef',
            description: 'Mix the beef with the lemongrass, half the garlic, fish sauce, sugar, oyster sauce and pepper. Leave for 15–30 minutes while you prepare everything else.',
        },
        {
            title: 'Make the sauce and pickle',
            description: 'Dissolve the sugar in the warm water, then stir in the fish sauce, lime juice, garlic and chilli. It should be lighter than a dipping sauce, because you pour it over the whole bowl. Toss the grated carrot with 2 tbsp vinegar, 1 tbsp sugar and a pinch of salt.',
            tip: 'More detail on getting the balance right: see our nước chấm guide.',
        },
        {
            title: 'Cook the noodles',
            description: 'Boil the vermicelli according to the packet, usually 3–5 minutes. Drain, rinse under cold water until cool and leave to drain well. Wet noodles dilute the sauce.',
        },
        {
            title: 'Build the bowls',
            description: 'Put lettuce, herbs and bean sprouts at the bottom of 4 large bowls, then a portion of noodles and some pickled carrot.',
        },
        {
            title: 'Fry the beef fast',
            description: 'Heat the oil in a large pan or wok until it shimmers. Fry the onion and remaining garlic for 30 seconds, then add half the beef in one layer. Leave it for 1 minute, toss and cook 1 more minute until just browned. Repeat with the rest.',
            tip: 'Do not crowd the pan. Too much beef at once releases water and the meat boils grey instead of browning.',
        },
        {
            title: 'Finish and serve',
            description: 'Spoon the hot beef and its pan juices over the noodles. Top with peanuts and fried shallots, pour 3–4 tbsp sauce over each bowl and mix everything together at the table.',
        },
    ],
};

export default function Page() {
    return <RecipeLayout recipe={recipe} />;
}
