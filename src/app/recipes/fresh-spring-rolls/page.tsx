'use client';
import RecipeLayout, { RecipeData } from '../_components/RecipeLayout';

const recipe: RecipeData = {
    slug: 'fresh-spring-rolls',
    title: "Gỏi Cuốn: Fresh Spring Rolls with Shrimp and Pork",
    subtitle: "Vietnamese fresh spring rolls: shrimp, pork, rice noodles and herbs rolled in rice paper, with hoisin-peanut sauce. No frying, ready in 45 minutes, everything from the supermarket.",
    category: 'MAIN COURSE',
    difficulty: 'Easy',
    totalTime: '45 min',
    rating: 4.7,
    baseServings: 4,
    heroImage: '/images/recipes/fresh-spring-rolls.jpg',
    intro: `Gỏi cuốn is the cool, fresh opposite of the fried spring roll: no oil, no frying, just soft rice paper wrapped around pink prawns, thin slices of pork, rice noodles, lettuce and herbs. Through the translucent wrapper you can see every layer before you bite. Dipped in a thick hoisin-peanut sauce, each roll is light, clean and fresh, and two or three make a meal.

In Vietnam gỏi cuốn is often rolled at the table: everyone gets a plate of fillings, a bowl of warm water and a stack of rice paper, and rolls their own. It is the perfect dinner for friends in Germany too, especially in summer, because the only cooking is boiling some pork and prawns. If you have never worked with rice paper, start here: once you have rolled three, you know how.

Everything for gỏi cuốn is in a German supermarket: rice paper and hoisin on the Asia shelf at REWE, Edeka or Kaufland, cooked prawns in the fridge section, butter lettuce, mint and coriander. Only perilla and Vietnamese herbs need an Asian shop, and normal mint is a fine swap.

Photo: "Gỏi cuốn" by Phuongnhu, CC BY-SA 3.0, via Wikimedia Commons.`,
    swaps: [
        { need: "Bánh tráng (rice paper, 22 cm)", buy: "Reispapier on the Asia shelf at REWE, Edeka, Kaufland or any Asia shop.", swap: "Smaller 16 cm sheets work: make more, smaller rolls." },
        { need: "Fresh prawns", buy: "Raw frozen prawns (TK Garnelen, roh) at Lidl, Aldi or REWE.", swap: "Cooked, peeled prawns from the fridge section: just halve them, no cooking needed." },
        { need: "Vietnamese herbs (rau thơm, tía tô)", buy: "Thai basil and perilla (Shiso) at the Asia shop.", swap: "Normal mint (Minze) and coriander from the supermarket. Mint is the most important one." },
        { need: "Butter lettuce", buy: "Kopfsalat or Buttersalat at every supermarket.", swap: "Little Gem or Romana hearts, the soft inner leaves." },
        { need: "Hoisin sauce", buy: "Hoisin on the Asia shelf of most supermarkets.", swap: "Use nước chấm (fish sauce, lime, sugar, garlic) instead for a lighter dip." },
        { need: "Pork belly", buy: "Schweinebauch, one piece, at any meat counter.", swap: "Vegetarian: fried tofu strips and extra vegetables (cucumber, carrot)." },
    ],
    ingredientSections: [
        {
            title: "Fillings",
            items: [
                { amount: 300, unit: "g", name: "medium prawns", note: "raw or cooked, peeled" },
                { amount: 200, unit: "g", name: "pork belly", note: "one piece" },
                { amount: 1, name: "shallot", note: "for cooking the pork" },
                { amount: 100, unit: "g", name: "thin rice vermicelli (bún)", note: "cooked and cooled" },
                { amount: 1, name: "head butter lettuce", note: "leaves separated" },
                { amount: 1, name: "bunch mint, perilla and coriander", note: "or just mint" },
                { amount: 0.5, name: "cucumber", note: "cut into thin sticks (optional)" },
                { amount: 16, name: "round rice paper sheets", note: "22 cm diameter" },
            ],
        },
        {
            title: "Hoisin-peanut sauce",
            items: [
                { amount: 3, unit: "tbsp", name: "hoisin sauce" },
                { amount: 2, unit: "tbsp", name: "smooth peanut butter" },
                { amount: 4, unit: "tbsp", name: "warm water", note: "or the pork cooking water" },
                { amount: 1, unit: "tsp", name: "sugar" },
                { amount: 1, name: "garlic clove", note: "finely minced" },
                { amount: 2, unit: "tbsp", name: "crushed roasted peanuts" },
                { amount: 1, name: "red chilli", note: "sliced, optional" },
            ],
        },
    ],
    steps: [
        {
            title: "Cook the pork and prawns",
            description: "Put the pork belly in a small pot with the shallot and a pinch of salt, cover with water and simmer for 20 to 25 minutes until cooked through. Let it cool in the water, then slice it as thinly as you can. Cook raw prawns in boiling water for 2 to 3 minutes until pink, cool, peel and halve them lengthwise.",
            tip: "Slice the pork when it is cold: warm pork tears, cold pork gives thin, neat slices.",
        },
        {
            title: "Make the sauce",
            description: "Fry the garlic in a few drops of oil for 30 seconds, then stir in the hoisin, peanut butter, sugar and warm water until smooth and pourable. Pour into small bowls and top with crushed peanuts and chilli.",
            tip: "The sauce thickens as it cools. Add a spoon of warm water if it gets too thick.",
        },
        {
            title: "Set out everything",
            description: "Cook the rice noodles as the packet says, rinse with cold water and drain well. Put all fillings on plates, a wide bowl of warm water next to them and a damp tea towel or board to roll on.",
            tip: "For a roll-your-own dinner, put everything in the middle of the table and let everyone roll their own.",
        },
        {
            title: "Soften the rice paper",
            description: "Dip one sheet of rice paper in the warm water for about 5 seconds, until just bendy, and lay it flat on the board. It keeps softening while you add the filling.",
            tip: "Over-soaked rice paper tears. If it is still a little stiff when you lay it down, that is right.",
        },
        {
            title: "Roll",
            description: "On the lower third, lay a lettuce leaf, a few herbs, a small handful of noodles and some pork. Fold the bottom edge over and roll once. Lay 3 prawn halves, cut side down, in a row just above, fold in the sides, then roll up tightly to the end. The prawns now show through the paper.",
            tip: "Do not overfill: a little less filling and a tight roll looks better and does not tear.",
        },
        {
            title: "Serve straight away",
            description: "Serve the rolls whole or cut in half, with the peanut sauce. Gỏi cuốn is best within an hour; cover leftovers with a damp towel so the rice paper does not dry out.",
            tip: "Rolls in the fridge turn hard. If you must make them ahead, wrap each one in cling film.",
        },
    ],
};
export default function Page() { return <RecipeLayout recipe={recipe} />; } 
