'use client';
import RecipeLayout, { RecipeData } from '../_components/RecipeLayout';

const recipe: RecipeData = {
    slug: 'banh-xeo',
    title: "Bánh Xèo: Crispy Vietnamese Sizzling Pancake",
    subtitle: "Turmeric-yellow rice flour pancakes with prawns, pork and bean sprouts, fried until the edges crackle. Made with supermarket rice flour and a normal non-stick pan.",
    category: 'MAIN COURSE',
    difficulty: 'Medium',
    totalTime: '45 min',
    rating: 4.9,
    baseServings: 4,
    heroImage: '/images/recipes/banh-xeo.jpg',
    intro: `Bánh xèo is named after its sound: "xèo" is the hiss when the batter hits a hot pan. It is a thin, crisp, turmeric-yellow pancake made from rice flour and coconut milk, filled with prawns, pork belly and bean sprouts and folded in half like an omelette. You do not eat it with a knife and fork: you tear off a piece, wrap it in a lettuce or mustard leaf with mint and perilla, and dip it in nước chấm.

Every region has its own version. In the South the pancakes are big and thin, in Central Vietnam small and thick (bánh khoái, bánh xèo miền Trung), and along the coast they are filled with squid or tiny shrimp. This recipe is the classic Southern one, and it is the best place to start.

You can cook it with ingredients from a German supermarket and drugstore: rice flour (Reismehl) is in the organic or gluten-free baking section of many supermarkets and drugstores, turmeric, coconut milk and bean sprouts at any supermarket. You do not need a wok, only a good non-stick pan of 26 to 28 cm. The secret is a hot pan, a thin layer of batter and patience while the edges turn golden.`,
    swaps: [
        { need: "Rice flour", buy: "Reismehl, often in the organic or gluten-free baking section at REWE, dm or Rossmann; cheapest at the Asia shop.", swap: "No good swap: wheat flour makes a soft pancake, not a crisp one." },
        { need: "Tapioca starch", buy: "Tapiokastärke at the Asia shop.", swap: "Speisestärke (corn starch) from any supermarket, the same amount." },
        { need: "Cải bẹ xanh (mustard leaves)", buy: "Mustard greens at the Asia shop.", swap: "Soft lettuce (Kopfsalat) or Romana leaves for wrapping." },
        { need: "Bean sprouts", buy: "Fresh Mungobohnensprossen in the vegetable fridge at REWE or Edeka.", swap: "Thinly sliced onion and mushrooms if you cannot find fresh sprouts. Jarred sprouts are too soft." },
        { need: "Vietnamese herbs", buy: "Perilla (Shiso) and Thai basil at the Asia shop.", swap: "Mint and coriander from the supermarket." },
        { need: "Prawns", buy: "Raw frozen prawns (TK Garnelen, roh) at Lidl, Aldi or REWE.", swap: "Leave them out and use more pork, or sliced mushrooms for a vegetarian version." },
    ],
    ingredientSections: [
        {
            title: 'Crepe batter',
            items: [
                { amount: 200, unit: 'g', name: 'rice flour' },
                { amount: 30, unit: 'g', name: 'tapioca starch' },
                { amount: 350, unit: 'ml', name: 'coconut milk', note: 'full-fat' },
                { amount: 150, unit: 'ml', name: 'cold water' },
                { amount: 1, unit: 'tsp', name: 'turmeric powder' },
                { amount: 1, unit: 'tsp', name: 'salt' },
                { amount: 3, name: 'spring onions', note: 'thinly sliced' },
            ],
        },
        {
            title: 'Filling',
            items: [
                { amount: 250, unit: 'g', name: 'medium prawns', note: 'peeled and deveined' },
                { amount: 200, unit: 'g', name: 'pork belly', note: 'thinly sliced' },
                { amount: 150, unit: 'g', name: 'bean sprouts' },
                { amount: 3, name: 'shallots', note: 'thinly sliced' },
                { amount: 1, unit: 'tbsp', name: 'fish sauce' },
            ],
        },
        {
            title: 'To serve',
            items: [
                { amount: 1, name: 'head mustard leaf or soft lettuce', note: 'for wrapping' },
                { amount: 1, name: 'bunch mint, perilla and coriander' },
                { amount: 120, unit: 'ml', name: 'nước chấm', note: 'fish sauce, lime, sugar, garlic, chilli' },
            ],
        },
    ],
    steps: [
        {
            title: "Make the batter",
            description: "Whisk the rice flour, tapioca starch, coconut milk, cold water, turmeric and salt until smooth, like thin cream. Let it rest for at least 20 minutes. Stir in the spring onions just before cooking.",
            tip: "Resting lets the flour soak up the liquid, so the pancakes turn out even and crisp. Stir the batter before every pancake: the flour sinks.",
        },
        {
            title: "Prepare the filling",
            description: "Toss the prawns and pork with the fish sauce. Put the bean sprouts and shallots in separate bowls next to the stove, so you can move fast.",
            tip: "Have everything ready before the first pancake: once the pan is hot, it all goes quickly.",
        },
        {
            title: "Fry the filling, then pour the batter",
            description: "Heat a 26 to 28 cm non-stick pan over medium-high heat with 1 tablespoon of oil. Add 3 to 4 slices of pork and 4 to 5 prawns and fry for 1 minute. Scatter over a few shallots, then pour in about a ladle of batter and immediately tilt and swirl the pan so it covers the bottom thinly. It should hiss. Add a handful of bean sprouts, cover with a lid and cook for 2 to 3 minutes.",
            tip: "A hot pan is important, but do not heat a non-stick pan until it smokes. The batter layer should be thin: if you can see through it at the edges, it is right.",
        },
        {
            title: "Crisp without the lid",
            description: "Take off the lid, add a few drops of oil around the edge and cook for another 3 to 4 minutes, until the edges are deep golden, lacy and lift away from the pan. The bottom should be crisp and slide easily when you push it with a spatula.",
            tip: "Turn the heat down a little if the edges brown too fast before the middle is crisp.",
        },
        {
            title: "Fold and eat at once",
            description: "Fold the pancake in half and slide it onto a plate. Eat straight away: tear off a piece, wrap it in a leaf with herbs and dip it in nước chấm. Make the next pancake while the first one is being eaten.",
            tip: "Bánh xèo goes soft within minutes. Keep the finished ones on a rack in the oven at 100°C if you want to serve several together.",
        },
    ],
};

export default function Page() {
    return <RecipeLayout recipe={recipe} />;
} 
