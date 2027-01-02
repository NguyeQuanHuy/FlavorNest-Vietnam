'use client';
// [CẦN NẤU THỬ] New recipe (Jan 2027): cook it, check amounts and times, add own photos, then remove this line.
import RecipeLayout, { RecipeData } from '../_components/RecipeLayout';

const recipe: RecipeData = {
    slug: "mien-xao",
    title: "Miến Xào (Vietnamese Stir-Fried Glass Noodles with Pork)",
    subtitle: "Springy glass noodles stir-fried with pork, wood ear mushrooms, carrot and spring onion: a Tết table favourite that needs nothing beyond a German supermarket and a bottle of fish sauce.",
    category: "MAIN COURSE",
    difficulty: "Easy",
    totalTime: "35 min",
    rating: 0,
    baseServings: 4,
    heroImage: "/images/recipes/mien-xao.jpg",
    intro: "Miến xào is the noodle dish on almost every Tết feast table in northern Vietnam, next to bánh chưng, giò lụa and nem rán. Glass noodles are stir-fried with thin strips of pork, crunchy wood ear mushrooms, carrot and onion until they soak up a savoury fish-sauce seasoning and turn glossy and springy. Families cook a big platter on New Year's Eve, and it is just as common on an ordinary weeknight.\n\nThe one thing that decides the result is how you soak the noodles. Soak them in cold or lukewarm water, never boiling, so they stay firm and bouncy in the pan. Cut them into shorter lengths with kitchen scissors, then toss them with the seasoning for only a few minutes. Overcooked glass noodles turn into one sticky lump.\n\nIn Germany every ingredient is in a normal supermarket: Glasnudeln and dried Mu-Err mushrooms on the Asia shelf, pork, carrots, onions, brown mushrooms and spring onions everywhere. For Tết 2027 (Saturday 6 February), it is the fastest dish on the menu: cook it last, about 20 minutes before everyone sits down on 5 February.",
    swaps: [
        { need: "Miến (glass noodles)", buy: "Glasnudeln (mung bean) on the Asia shelf at REWE, Edeka, Kaufland, Lidl or Aldi.", swap: "Vietnamese miến dong (canna starch) from an Asia shop is chewier and more traditional. Korean sweet potato noodles work too, but soak them longer." },
        { need: "Mộc nhĩ (wood ear mushroom)", buy: "Dried Mu-Err-Pilze on the Asia shelf.", swap: "Leave them out and use 100 g more Champignons." },
        { need: "Pork", buy: "Schweineschnitzel or Schweinenacken, cut into thin strips.", swap: "Chicken breast (Hähnchenbrust) or peeled prawns (Garnelen)." },
        { need: "Shiitake", buy: "Fresh shiitake in larger supermarkets.", swap: "Brown mushrooms (Champignons braun) are cheaper and taste good here." },
        { need: "Oyster sauce", buy: "Austernsauce on the Asia shelf.", swap: "1 extra tsp fish sauce and ½ tsp sugar." },
    ],
    ingredientSections: [
        {
            title: "Noodles & vegetables",
            items: [
                { amount: 200, unit: "g", name: "glass noodles (Glasnudeln)", note: "soaked 10-15 minutes in cold water, cut into 15 cm lengths" },
                { amount: 10, unit: "g", name: "dried wood ear mushrooms (Mu-Err)", note: "soaked 20 minutes, thinly sliced" },
                { amount: 150, unit: "g", name: "brown mushrooms or shiitake", note: "sliced" },
                { amount: 1, name: "carrot", note: "cut into thin matchsticks" },
                { amount: 1, name: "onion", note: "halved and sliced" },
                { amount: 4, name: "spring onions", note: "cut into 4 cm pieces" },
                { amount: 1, name: "small bunch coriander", note: "to finish" },
            ],
        },
        {
            title: "Pork",
            items: [
                { amount: 250, unit: "g", name: "pork (Schweineschnitzel or Schweinenacken)", note: "thin strips" },
                { amount: 1, unit: "tbsp", name: "fish sauce" },
                { amount: 0.5, unit: "tsp", name: "black pepper" },
                { amount: 2, name: "garlic cloves", note: "minced" },
            ],
        },
        {
            title: "Seasoning & frying",
            items: [
                { amount: 2, unit: "tbsp", name: "fish sauce" },
                { amount: 1, unit: "tbsp", name: "oyster sauce" },
                { amount: 1, unit: "tsp", name: "sugar" },
                { amount: 1, unit: "tsp", name: "dark soy sauce", note: "optional, for colour" },
                { amount: 120, unit: "ml", name: "water or chicken stock" },
                { amount: 2, name: "garlic cloves", note: "minced" },
                { amount: 3, unit: "tbsp", name: "neutral oil" },
                { amount: 0.5, unit: "tsp", name: "black pepper", note: "to finish" },
            ],
        },
    ],
    steps: [
        {
            title: "Soak noodles and mushrooms",
            description: "Put the glass noodles in a bowl of cold water for 10-15 minutes, until soft and bendy but still firm. Drain well and cut them into roughly 15 cm lengths with kitchen scissors. Soak the wood ear mushrooms in warm water for 20 minutes, cut off any hard bits and slice thinly.",
            tip: "Cold water keeps glass noodles springy. Hot water makes them soft before they even reach the pan.",
        },
        {
            title: "Marinate the pork",
            description: "Mix the pork strips with 1 tbsp fish sauce, the pepper and half the garlic. Leave for 10 minutes while you cut the vegetables. Stir together the seasoning: fish sauce, oyster sauce, sugar, dark soy sauce and water or stock.",
        },
        {
            title: "Fry pork, then vegetables",
            description: "Heat 1 tbsp oil in a wok or large pan over high heat. Fry the pork for 2-3 minutes until just cooked and lightly browned, then lift it onto a plate. Add 1 tbsp oil, fry the onion and remaining garlic for 1 minute, then the carrot, mushrooms and wood ear for 2-3 minutes. Tip onto the plate with the pork.",
            tip: "A big pan matters more than a real wok. Crowded vegetables steam and go limp.",
        },
        {
            title: "Toss the noodles",
            description: "Add the last tablespoon of oil and the drained noodles to the hot pan. Pour in the seasoning and toss with tongs or chopsticks for 2-3 minutes, until the noodles have soaked up the liquid and turn glossy and see-through.",
            tip: "If the noodles start to stick, add a splash of water. Stop as soon as the liquid is gone: a minute too long and they clump.",
        },
        {
            title: "Bring it together",
            description: "Return the pork and vegetables to the pan with the spring onions. Toss for 1 minute, taste and add a little more fish sauce or pepper if needed. Serve hot with coriander and black pepper on top.",
            tip: "For a Tết feast, serve it on a large platter. Leftovers reheat well in a pan with a spoon of water.",
        },
    ],
    tags: ["Noodles", "Pork", "Tết", "Quick"],
};

export default function Page() { return <RecipeLayout recipe={recipe} />; }
