'use client';
import RecipeLayout, { RecipeData } from '../_components/RecipeLayout';

const recipe: RecipeData = {
    slug: 'banh-chung',
    title: 'Bánh Chưng',
    subtitle: 'Vietnamese square sticky rice cake for Tết: rice, mung bean and peppery pork wrapped in leaves. Made in Germany with a pressure cooker in about 3 hours.',
    category: 'MAIN COURSE',
    difficulty: 'Hard',
    totalTime: '5 hrs + overnight soaking',
    rating: 4.9,
    baseServings: 8,
    heroImage: '/images/recipes/banh-chung.jpg',
    intro: 'Bánh chưng is the square sticky rice cake that sits on the ancestor altar in every Northern Vietnamese home at Tết. Inside the green leaves are three layers: glutinous rice, a soft layer of mung bean, and pork belly seasoned with lots of black pepper. Cut it into wedges and you see all three at once. The legend says Prince Lang Liêu made the first one for the Hùng king, square like the earth, and was chosen as the next king for it. In the South, families make the round version, bánh tét.\n\nAt home in Vietnam, families wrap the cakes a few days before Tết and keep a wood fire going all night, because the cakes need 8 to 10 hours in boiling water. In a German apartment that is hard, so this recipe makes 2 cakes of 15 cm and cooks them in a pressure cooker (Schnellkochtopf) in about 3 hours. A big normal pot works too, it just takes the full 8 to 10 hours.\n\nFor Tết 2027 (Saturday 6 February), wrap and cook the cakes on 3 or 4 February. In Vietnam bánh chưng sits on the shelf for days because it is cold in the North in winter, but German apartments are warm, so keep the cakes in the fridge and eat them within 7 to 10 days. Leftover slices fried in a pan until crisp (bánh chưng rán) are many people\'s favourite part.\n\nPhoto: "Bánh chưng" by pmquan, CC BY 2.0, via Wikimedia Commons.',
    swaps: [
        { need: 'Gạo nếp (glutinous rice)', buy: 'Klebreis (sweet rice) at the Asia-Markt or Go Asia, sometimes on the Asia shelf at REWE or Kaufland.', swap: 'No real swap. Normal rice or risotto rice will not hold together.' },
        { need: 'Đậu xanh (peeled split mung beans)', buy: 'Yellow split mung beans (Mungbohnen geschält) at the Asia-Markt.', swap: 'Yellow split peas (gelbe Schälerbsen) from the supermarket: a bit firmer, but they work.' },
        { need: 'Lá dong (dong leaves)', buy: 'Frozen lá dong at Go Asia or Dong Xuan Center in Berlin; frozen banana leaves (Bananenblätter) at most Asia-Markts.', swap: 'Banana leaves. The rice turns paler, not deep green. Add 2–3 drops of pandan extract to the rice for colour.' },
        { need: 'Pork belly with skin', buy: 'Schweinebauch mit Schwarte at the meat counter of REWE or Edeka.', swap: 'Packed Schweinebauch without skin from any supermarket. Keep some fat on it, or the filling turns dry.' },
        { need: 'Lạt giang (bamboo string)', buy: 'Not sold in Germany.', swap: 'Cotton kitchen string (Küchengarn), from the supermarket baking aisle or dm.' },
        { need: 'Wooden mould (khuôn)', buy: 'Sometimes at Dong Xuan Center or online.', swap: 'A square 15 cm cake tin or a sturdy cardboard box cut to 15 × 15 cm, lined with the leaves.' },
    ],
    ingredientSections: [
        {
            title: 'Rice',
            items: [
                { amount: 1, unit: 'kg', name: 'glutinous rice', note: 'soaked overnight, drained' },
                { amount: 2, unit: 'tsp', name: 'sea salt' },
                { amount: 12, name: 'dong leaves (lá dong)', note: 'or frozen banana leaves; thawed, wiped clean' },
            ],
        },
        {
            title: 'Mung bean filling',
            items: [
                { amount: 400, unit: 'g', name: 'split mung beans', note: 'soaked at least 4 hours or overnight, drained' },
                { amount: 1, unit: 'tsp', name: 'sea salt' },
                { amount: 0.5, unit: 'tsp', name: 'white pepper' },
            ],
        },
        {
            title: 'Pork',
            items: [
                { amount: 600, unit: 'g', name: 'pork belly', note: 'skin on, cut in long strips' },
                { amount: 4, name: 'shallots', note: 'minced' },
                { amount: 2, unit: 'tbsp', name: 'fish sauce' },
                { amount: 1, unit: 'tsp', name: 'sea salt' },
                { amount: 1, unit: 'tbsp', name: 'freshly cracked black pepper' },
            ],
        },
        {
            title: 'Wrapping and boiling',
            items: [
                { amount: 1, name: 'roll of cotton kitchen string', note: 'Küchengarn, or bamboo string (lạt giang)' },
                { amount: 1, name: 'square mould, 15 × 15 cm', note: 'wooden khuôn, cake tin or cardboard box' },
                { amount: 4, unit: 'L', name: 'water', note: 'enough to cover the cakes; about 8 L in a normal pot' },
            ],
        },
    ],
    steps: [
        {
            title: 'The night before: soak and marinate',
            description: 'Rinse the glutinous rice until the water runs almost clear, then cover with plenty of cold water and soak overnight. Soak the split mung beans in a separate bowl. Cut the pork belly into 4 long strips about 3 cm thick and toss with the shallots, fish sauce, salt and all of the black pepper. Cover and keep in the fridge overnight.',
            tip: 'Black pepper is the smell of bánh chưng. A full tablespoon for 600 g of pork is not too much.',
        },
        {
            title: 'Cook and mash the mung beans',
            description: 'Drain the mung beans and steam them for about 25 minutes, or simmer them in a little water until soft and dry. Mash lightly with a fork, season with salt and white pepper, and let cool. Split the mash into 4 equal balls: 2 per cake.',
        },
        {
            title: 'Prepare the rice and leaves',
            description: 'Drain the rice well in a sieve for 15 minutes and mix in the salt. Thaw the leaves, wipe both sides with a damp cloth and cut away the hard middle rib so they fold without cracking. Lay 2 lengths of string in a cross on the table, then set the mould on top.',
            tip: 'Frozen banana leaves tear easily. Hold them a few seconds over a gas flame or dip them in hot water: they turn soft and shiny.',
        },
        {
            title: 'Line the mould and fill',
            description: 'Line the mould with leaves in a cross, shiny side facing in, with plenty hanging over the edges. Spread about a quarter of the rice over the bottom and into the corners. Press one mung bean ball flat on top, lay 2 strips of pork in the middle, cover with a second flat ball of mung bean, then the same amount of rice again. Smooth the top so the cake is flat and fully closed.',
            tip: 'Fill the corners well. Empty corners turn into soft, uncooked spots.',
        },
        {
            title: 'Wrap and tie tightly',
            description: 'Fold the hanging leaves over the top, one side at a time, pressing down firmly. Lift the cake out of the mould and tie the string tightly in both directions, like a parcel. Make the second cake the same way. Each cake should feel heavy and hard when you press it.',
            tip: 'Loose cakes swell and burst while cooking. Tie as tight as the string allows.',
        },
        {
            title: 'Cook: 3 hours in a pressure cooker',
            description: 'Put the cakes flat in the pressure cooker, cover with water by 2 cm and put a plate on top so they stay under water. Close the lid, bring to full pressure and cook for 3 hours on low heat. Let the pressure drop by itself before opening. In a normal pot: cover with water by 5 cm and simmer for 8 to 10 hours, topping up with boiling water every hour so the cakes always stay covered.',
            tip: 'Only one 15 cm cake fits in most 6 L pressure cookers. Cook them one after the other, or make 4 smaller 10 cm cakes.',
        },
        {
            title: 'Press, cool and serve',
            description: 'Rinse the hot cakes briefly in cold water, then put them between 2 boards with a few heavy books or a pot of water on top for 4 hours, so they become firm and smooth. Keep in the fridge. To serve, untie, remove the leaves and cut into 8 wedges with the string: the green rice, the yellow mung bean and the pork in the centre. Eat with dưa hành (pickled shallots) and giò lụa.',
            tip: 'Cold bánh chưng from the fridge is hard. Steam a wedge for 10 minutes, or fry slices in a little oil until crisp on both sides.',
        },
    ],
};

export default function Page() {
    return <RecipeLayout recipe={recipe} />;
}
