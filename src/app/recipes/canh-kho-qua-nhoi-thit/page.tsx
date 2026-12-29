'use client';

import RecipeLayout, { RecipeData } from '../_components/RecipeLayout';

const recipe: RecipeData = {
    slug: 'canh-kho-qua-nhoi-thit',
    title: "Canh Khổ Qua Nhồi Thịt (Stuffed Bitter Melon Soup)",
    subtitle: "Southern Vietnamese Tết soup: bitter melon rings stuffed with pork and wood ear, simmered in clear broth. \"Khổ qua\" means the hardship passes.",
    category: 'MAIN COURSE',
    difficulty: 'Medium',
    totalTime: '1 hr',
    rating: 4.6,
    baseServings: 4,
    heroImage: '/images/recipes/canh-kho-qua-nhoi-thit.jpg',
    intro: `The name khổ qua sounds like "the hardship passes", and that is why this soup is on the Southern Tết table every year: a bowl that wishes the troubles of the old year away. The bitterness is real, but it softens in the broth, and the pork filling brings sweetness that balances the whole bowl.

It is also the lightest dish of a rich Tết meal, a clear, comforting soup next to thịt kho, chả giò and sticky rice. For Tết 2027 (Saturday 6 February), stuff the rings in the morning of 5 February and simmer them an hour before dinner.

In Germany bitter melon (Bittermelone or Bittergurke) is sold at most Asia shops and sometimes at Turkish or Indian grocers. Choose firm, bright green fruits; the darker and more wrinkled, the more bitter.`,
    swaps: [
        { need: "Khổ qua (bitter melon)", buy: "Bittermelone / Bittergurke at Asia shops, Indian or Turkish grocers.", swap: "Thick rings of courgette (Zucchini): not bitter, so the meaning is gone, but the soup is lovely." },
        { need: "Mộc nhĩ (wood ear mushroom)", buy: "Dried Mu-Err-Pilze on the Asia shelf.", swap: "Finely chopped brown mushrooms (Champignons)." },
        { need: "Glass noodles", buy: "Glasnudeln on the Asia shelf of every supermarket.", swap: "Leave them out." },
        { need: "Pork bone stock", buy: "Schweineknochen at the meat counter, or a jar of Schweinefond.", swap: "Chicken stock (Hühnerbrühe) works well and is lighter." },
    ],
    ingredientSections: [
        {
            title: 'Bitter melons',
            items: [
                { amount: 4, name: 'medium bitter melons', note: 'about 200g each' },
                { amount: 1, unit: 'tbsp', name: 'sea salt', note: 'for rubbing' },
            ],
        },
        {
            title: 'Pork filling',
            items: [
                { amount: 400, unit: 'g', name: 'ground pork', note: '20% fat' },
                { amount: 15, unit: 'g', name: 'dried wood ear mushrooms', note: 'soaked and minced' },
                { amount: 30, unit: 'g', name: 'glass noodles', note: 'soaked and cut short' },
                { amount: 3, name: 'shallots', note: 'minced' },
                { amount: 1, name: 'egg', note: 'lightly beaten' },
                { amount: 2, unit: 'tbsp', name: 'fish sauce' },
                { amount: 1, unit: 'tsp', name: 'sugar' },
                { amount: 1, unit: 'tsp', name: 'black pepper' },
            ],
        },
        {
            title: 'Broth',
            items: [
                { amount: 1.5, unit: 'L', name: 'pork bone stock', note: 'or water + bones' },
                { amount: 1, unit: 'tbsp', name: 'fish sauce' },
                { amount: 2, name: 'spring onions', note: 'sliced, for garnish' },
                { amount: 1, name: 'small bunch cilantro', note: 'chopped' },
                { amount: 0.5, unit: 'tsp', name: 'freshly cracked black pepper' },
            ],
        },
    ],
    steps: [
        {
            title: 'Hollow the bitter melons',
            description: 'Cut each bitter melon into 3 or 4 even rings. Use the handle of a teaspoon to carefully scoop out the seeds and the spongy white pith from the center of each segment.',
            tip: 'The whiter you scrape, the less bitter the final dish. That inner white lining holds the majority of the melon’s intense bitterness, so a clean scrape ensures a milder, more balanced flavor.',
        },
        {
            title: 'Tame the bitterness',
            description: 'Rub the hollowed rings thoroughly with salt and let them rest for 15 minutes to draw out the bitter juices, then rinse under cold water. For an even milder taste, blanch the rings in boiling water for 1 minute before stuffing.',
        },
        {
            title: 'Mix the filling',
            description: 'In a mixing bowl, combine ground pork with rehydrated wood ear mushrooms, chopped glass noodles, minced shallots, an egg, fish sauce, and a pinch of sugar. Knead the mixture by hand for about 2 minutes until it becomes tacky and sticky.',
        },
        {
            title: 'Stuff the rings',
            description: 'Carefully press the pork filling into the hollowed centers of each ring. Use your thumb to pack it tightly so there are no air pockets, mounding the filling slightly above the rim for a professional, rounded look.',
        },
        {
            title: 'Simmer in pork stock',
            description: 'Gently lower the stuffed rings into a pot of simmering pork or chicken stock. Cook over medium-low heat for about 30 minutes, frequently skimming the foam off the surface to keep the broth crystal clear.',
            tip: 'Do not let the soup boil hard; a rolling boil can cause the meat to expand too quickly and leak out of the rings. Keep it at a gentle simmer to ensure the melon softens without falling apart.',
        },
        {
            title: 'Season and serve',
            description: 'Taste the broth and adjust the seasoning with a splash of fish sauce and a pinch of salt. Scatter a handful of chopped spring onions, cilantro, and freshly cracked black pepper over the top before serving hot with steamed jasmine rice.',
        },
    ],
};

export default function Page() {
    return <RecipeLayout recipe={recipe} />;
}
