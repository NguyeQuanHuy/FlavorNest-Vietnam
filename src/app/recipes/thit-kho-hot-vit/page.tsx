'use client';

import RecipeLayout, { RecipeData } from '../_components/RecipeLayout';

const recipe: RecipeData = {
    slug: 'thit-kho-hot-vit',
    title: 'Thịt Kho Hột Vịt',
    subtitle:
        'Vietnamese caramelised pork belly and eggs braised in coconut water: the Southern Tết pot, made with Kokoswasser from the German supermarket.',
    category: 'MAIN COURSE',
    difficulty: 'Medium',
    totalTime: '2 hrs',
    rating: 4.9,
    baseServings: 6,
    heroImage: '/images/recipes/thit-kho-hot-vit.jpg',
    intro:
        'Thịt kho hột vịt is the big pot that Southern Vietnamese families cook before Tết: chunks of pork belly and peeled eggs, slowly braised in coconut water and fish sauce until the fat turns soft and see-through and the sauce is shiny and amber. "Hột vịt" means duck eggs, but many families use chicken eggs. It is eaten with plain rice and something sour on the side, usually dưa giá (pickled bean sprouts) or dưa cải (pickled mustard greens), which cut the richness.\n\nOne pot lasts for days, and it tastes better on the second and third day, when the eggs have taken on the colour of the sauce. That is why it is cooked before Tết: during the first days of the new year nobody has to cook.\n\nThe coconut water is the secret, and in Germany it is easy: unsweetened Kokoswasser in cartons is sold at REWE, Lidl, Aldi and dm. For Tết 2027 (Saturday 6 February), cook it on 4 or 5 February. Keep it covered in the fridge and eat it within 4 to 5 days, bringing it to a boil each time you reheat it.',
    swaps: [
        { need: 'Nước dừa (fresh coconut water)', buy: 'Kokoswasser in 1 L cartons at REWE, Lidl, Aldi, Edeka or dm. Check the label: 100% coconut water, no sugar added.', swap: 'A young green coconut from the Asia-Markt gives the best taste. No coconut water at all? Use water plus 1 extra tablespoon of sugar: less fragrant, still good.' },
        { need: 'Hột vịt (duck eggs)', buy: 'Enteneier at many Asia-Markts and Turkish shops, sometimes at Edeka.', swap: 'Chicken eggs, size L. Cook them 9 minutes so the yolk stays firm in the long braise.' },
        { need: 'Pork belly with skin', buy: 'Schweinebauch mit Schwarte at the meat counter of REWE or Edeka. Ask for one piece, not slices.', swap: 'Packed Schweinebauch without skin. Cut bigger pieces (5 cm), they shrink a lot.' },
        { need: 'Nước mắm (fish sauce)', buy: 'Vietnamese brands at the Asia-Markt; Thai fish sauce on the Asia shelf at REWE or Kaufland.', swap: 'Brands differ a lot in saltiness: start with 2 tbsp and add more at the end.' },
        { need: 'Nước màu (caramel colour)', buy: 'Bottled nước màu at the Asia-Markt.', swap: 'Make it: melt 2 tbsp sugar in a dry pan until dark amber, add 3 tbsp water, done. Or use the dark soy sauce in this recipe.' },
    ],
    ingredientSections: [
        {
            title: 'The Meat and Eggs',
            items: [
                { amount: 1, unit: 'kg', name: 'pork belly', note: 'cut into 4-5cm large cubes' },
                { amount: 6, name: 'duck eggs', note: 'or large chicken eggs; hard-boiled and peeled' },
                { amount: 1, unit: 'L', name: 'coconut water', note: 'fresh, or unsweetened Kokoswasser from a carton' },
            ],
        },
        {
            title: 'Aromatics and Seasoning',
            items: [
                { amount: 3, unit: 'tbsp', name: 'fish sauce', note: 'premium quality' },
                { amount: 2, unit: 'tbsp', name: 'coconut nectar or sugar' },
                { amount: 3, name: 'shallots', note: 'minced' },
                { amount: 4, unit: 'cloves', name: 'garlic', note: 'minced' },
                { amount: 1, unit: 'tsp', name: 'dark soy sauce', note: 'for deep golden color' },
                { amount: 0.5, unit: 'tsp', name: 'black pepper' },
            ],
        },
        {
            title: 'Optional Garnish',
            items: [
                { amount: 2, name: 'bird\'s eye chillies', note: 'kept whole for aroma' },
                { amount: 1, unit: 'handful', name: 'pickled bean sprouts', note: 'served on the side' },
            ],
        },
    ],
    steps: [
        {
            title: 'Blanch the pork and boil the eggs',
            description: 'Put the pork cubes in a pot of cold water, bring to a boil and boil for 3 minutes. Drain and rinse under cold water. Meanwhile, boil the eggs for 9 minutes (duck eggs 12 minutes), cool them in cold water and peel.',
            tip: 'Blanching removes the grey foam before the braise starts, so the sauce stays clear and amber instead of murky.',
        },
        {
            title: 'Marinate the pork',
            description: 'Mix the blanched pork with the shallots, garlic, sugar, fish sauce, dark soy sauce and pepper. Leave for at least 30 minutes, or up to 2 hours in the fridge.',
            tip: 'A longer marinade gives the meat more colour and flavour all the way through.',
        },
        {
            title: 'Sear the meat',
            description: 'Heat a heavy pot over medium heat. Lift the pork out of the marinade and sear it, skin side first, until the sides are firm and lightly golden, about 8 minutes. Keep the marinade.',
        },
        {
            title: 'Braise in coconut water',
            description: 'Pour in the marinade and the coconut water: the meat should be just covered (top up with a little water if needed). Bring to a boil, skim off any foam, then turn the heat to low. Simmer with the lid half on for 45 minutes.',
            tip: 'The surface should only tremble. A hard boil makes the sauce cloudy and the meat stringy.',
        },
        {
            title: 'Add the eggs',
            description: 'Gently push the peeled eggs and the whole chillies into the sauce. Simmer for another 30 to 45 minutes, turning the eggs once or twice, until the pork is soft enough to cut with a spoon.',
            tip: 'Do not stir hard at this stage, or the soft fat and the eggs break.',
        },
        {
            title: 'Taste, reduce and serve',
            description: 'Taste the sauce and add fish sauce if needed. If it is still thin, let it bubble uncovered for 5 to 10 minutes. Serve with plain rice and dưa giá or any sour pickle. For Tết, make it a day ahead: it tastes even better reheated.',
        },
    ],
};

export default function Page() {
    return <RecipeLayout recipe={recipe} />;
}
