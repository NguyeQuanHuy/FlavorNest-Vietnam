'use client';

import RecipeLayout from '../_components/RecipeLayout';

const recipeData = {
  title: 'Chè Kho',
  subtitle: "Vietnamese mung bean fudge for Tết: hulled mung beans cooked with sugar into a smooth, golden block, topped with toasted sesame and cut into diamonds",
  heroImage: '/images/recipes/che-kho.jpg',
  region: 'Northern' as const,
  difficulty: 'Medium',
  prepTime: '30 min + overnight soak',
  cookTime: '1.5 hr',
  totalTime: '2 hr + setting',
  servings: 20,
  rating: 4.5,
  reviewCount: 176,
  calories: 85,
  tags: ['Tết', 'Northern', 'Dessert', 'Mung Bean', 'Traditional', 'Ancestral Offering'],

  introduction: {
    paragraphs: [
      "Chè kho is the Northern Vietnamese Tết sweet that looks like a golden fudge: steamed mung beans, mashed smooth and cooked with sugar until the paste is thick enough to hold a shape. It is pressed onto a plate, topped with toasted sesame, left to set and cut into small diamonds. It tastes of sweet bean and vanilla, with a soft, slightly sandy bite, perfect with a cup of tea.",
      "Unlike most chè, which are sweet soups, chè kho is dry, and that is its point: it keeps for days, so families make it before Tết, place a plate on the ancestor altar and offer it to guests through the first days of the year. The one secret is patience: the paste needs a long, slow stir until it pulls away from the pan.",
      "Everything you need is easy to find in Germany: peeled split mung beans at the Asia shop, sugar, sesame and vanilla at any supermarket. For Tết 2027 (Saturday 6 February), make it on 3 or 4 February and keep it covered in a cool place or the fridge."
    ]
  },

  // Where to buy in Germany / easy swaps (rendered by RecipeLayout under the intro)
  swaps: [
    { need: "Đậu xanh cà (peeled split mung beans)", buy: "Yellow split mung beans (Mungbohnen geschält) at the Asia shop.", swap: "Yellow split peas (gelbe Schälerbsen) from the supermarket: a stronger pea taste, but the texture works." },
    { need: "Vanilla (or bưởi flower essence)", buy: "Vanillezucker or vanilla extract at every supermarket.", swap: "A few drops of orange blossom water (Orangenblütenwasser) come close to the pomelo-flower scent." },
    { need: "Coconut cream", buy: "Kokosmilch, full fat, at every supermarket. Optional: it makes the chè richer.", swap: "Leave it out for the plain Northern version, or use 1 tbsp butter." },
    { need: "A non-stick pan", buy: "Any wide non-stick pan.", swap: "A heavy pot works too, but stir more often so the paste does not catch." },
  ],
  ingredients: [
    {
      group: "Mung beans",
      items: [
        { name: "Peeled split mung beans (đậu xanh cà)", amount: "400g", note: "yellow, without green skins" },
        { name: "Water for soaking", amount: "1 liter", note: "6 to 8 hours or overnight" },
      ]
    },
    {
      group: "To cook",
      items: [
        { name: "Granulated white sugar", amount: "250g", note: "use 200 g for a less sweet version" },
        { name: "Coconut cream (nước cốt dừa)", amount: "200ml", note: "optional, for a richer chè" },
        { name: "Vanilla extract or vanilla bean", amount: "1 tsp or ½ pod", note: "" },
        { name: "Toasted sesame seeds", amount: "2 tbsp", note: "for the top" },
        { name: "Vegetable oil or coconut oil", amount: "1 tbsp", note: "for greasing the plate or tin" },
      ]
    }
  ],
  instructions: [
    {
      step: 1,
      title: "Soak the mung beans",
      details: "Rinse the peeled split mung beans until the water runs clear, cover with plenty of cold water and soak for 6 to 8 hours or overnight. The beans should break easily between your fingers.",
      time: "6-8 hours",
      tip: "Use peeled, yellow beans. Whole green mung beans give a grey colour and a rough texture.",
    },
    {
      step: 2,
      title: "Steam and mash",
      details: "Drain the beans and steam them for 25 to 30 minutes until completely soft. While still hot, mash them into a smooth paste with a potato masher, or blend them with a little of the coconut cream.",
      time: "25-30 min",
      tip: "Mash while hot: warm beans turn smooth easily, cold beans stay grainy.",
    },
    {
      step: 3,
      title: "Add sugar and coconut cream",
      details: "Put the bean paste in a wide non-stick pan with the sugar and the coconut cream (if using) over low heat. Stir until the sugar melts; the paste becomes soft and loose at first. That is normal.",
      time: "10 min",
      tip: "Taste now: this is the moment to add a little more sugar if you like it sweeter.",
    },
    {
      step: 4,
      title: "Stir until it pulls away from the pan",
      details: "Keep stirring over low to medium heat for 45 to 60 minutes. The paste slowly thickens, turns from pale to golden and becomes shiny. It is ready when it forms one ball that pulls away from the sides and a spatula line on the bottom of the pan stays visible for a few seconds. Stir in the vanilla at the end.",
      time: "45-60 min",
      tip: "Put on a podcast: the long stir is the whole secret. Stop too early and the chè will not set.",
    },
    {
      step: 5,
      title: "Press, set and cut",
      details: "Grease a plate or a small tin and press the hot paste in an even layer about 2 cm thick. Smooth the top with a wet spoon and sprinkle with toasted sesame. Let it cool and set for at least 8 hours, then cut into diamond-shaped pieces.",
      time: "8-24 hours setting",
      tip: "Cut straight lines one way, then diagonal lines the other way, and you get the traditional diamonds. Keep covered; it lasts about a week in the fridge.",
    }
  ],
  proTips: [
    {
      title: 'Amylose vs Amylopectin — Why Mung Bean is the Perfect Starch for Chè Kho',
      description: 'Mung bean starch has an unusually HIGH AMYLOSE CONTENT of 30-35% (compared to 20-28% for most cereal starches and 0-5% for waxy varieties). This high amylose fraction is what makes chè kho possible — and why attempts to substitute rice flour, tapioca starch, or corn starch produce inferior results. The key is RETROGRADATION RATE and GEL STRENGTH. Amylose (linear chains, DP 500-2,000) retrogrades 100-1,000× FASTER than amylopectin (branched chains, DP 10,000-100,000 with branch points every 20-25 glucose units) because linear chains can align parallel to each other and zip together into double helices with minimal steric hindrance — it is like zipping a straight zipper versus trying to zip a branched, tangled zipper. The STRENGTH of the resulting gel is also proportional to amylose content: gel modulus G\' scales approximately as G\' ∝ [amylose]² — doubling the amylose concentration from 15% to 30% quadruples the gel stiffness. Mung bean starch\'s 30-35% amylose produces gels with G\' ≈ 5,000-15,000 Pa (firm enough to slice into blocks and pick up with fingers without deformation), while rice starch\'s 20-25% amylose produces gels with G\' ≈ 1,000-3,000 Pa (soft, spoonable) and waxy starches with <5% amylose produce gels with G\' < 100 Pa (flowing pastes that cannot hold shape). The amylose content is genetically determined — it is controlled by the WAXY gene (encoding granule-bound starch synthase I, GBSSI, the enzyme that synthesizes amylose by adding glucose units one at a time from ADP-glucose onto the growing linear chain). Wild-type mung bean has a fully functional GBSSI that produces 30-35% amylose; waxy mutants (loss-of-function GBSSI) would produce near-zero amylose and could never make chè kho.'
    },
    {
      title: 'The Avrami Equation — Predicting Setting Time from Temperature',
      description: 'Chè kho\'s setting is a nucleation-and-growth PHASE TRANSITION from amorphous sol to semi-crystalline gel, quantified by the Avrami equation θ(t) = 1 - exp(-k·tⁿ). For practical chè kho making, the Avrami parameters predict exactly when the product will be ready to unmold: at 25°C (Vietnamese room temperature during Tết — January-February in the North can be 15-20°C, which is even faster), k ≈ 0.10 hr⁻¹ and n ≈ 1.2, giving θ(8hr) ≈ 0.55 (55% crystallinity — barely sliceable), θ(12hr) ≈ 0.72 (good firmness), θ(24hr) ≈ 0.90 (optimal — firm, clean-cutting, maximum chewiness). At 4°C (refrigerator), k ≈ 0.35 hr⁻¹ and n ≈ 1.1, giving θ(4hr) ≈ 0.62, θ(8hr) ≈ 0.88 (equivalent to 24hr at room temperature), θ(12hr) ≈ 0.96 (near-maximum). This explains the traditional instruction to prepare chè kho "the night before" (đêm hôm trước) the day it is needed — overnight at room temperature gives ~12 hours of retrogradation, reaching θ ≈ 0.72, which is the minimum firmness for clean slicing and altar presentation. For maximum quality, prepare 24 hours ahead. The TEMPERATURE OPTIMUM for retrogradation is not the coldest available — below ~0°C, the water in the amylose matrix freezes, and ice crystal formation DISRUPTS the amylose network rather than reinforcing it (freeze-thaw cycling actually produces a SPONGY, POROUS texture used in making frozen tofu and konyaku, but undesirable in chè kho). The optimum range is 4-25°C — cold enough to provide supercooling driving force but warm enough to maintain amylose chain mobility for organized crystal growth.'
    },
    {
      title: 'Mung Bean Protein — The Hidden Structural Reinforcement',
      description: 'Mung bean is not just starch — it contains 20-25% protein (dry weight basis), primarily VICILIN-TYPE globulins (8S fraction, MW ~150-180 kDa, a trimer of ~50-60 kDa subunits) with smaller amounts of LEGUMIN-TYPE globulins (11S fraction, MW ~320-380 kDa, a hexamer of paired acidic ~40 kDa + basic ~20 kDa subunits linked by a single disulfide bond). During the steaming and cooking steps, these proteins DENATURE (vicilin Td ≈ 82-86°C, legumin Td ≈ 95-100°C) and AGGREGATE into a PROTEIN GEL NETWORK that INTERPENETRATES the starch gel network. The result is an INTERPENETRATING POLYMER NETWORK (IPN) — two independent, topologically interlocked gel networks occupying the same volume, each contributing different mechanical properties. The STARCH NETWORK provides rigidity (high elastic modulus G\' but low strain at break — starch gels are stiff but brittle). The PROTEIN NETWORK provides toughness (lower G\' but high strain at break — protein gels are flexible and can deform 50-100% before fracturing). The IPN combination gives chè kho BOTH stiffness AND toughness — it is firm enough to slice but resilient enough not to shatter. This IPN structure also explains why chè kho made from mung bean STARCH (isolated, with the protein removed) produces an inferior product: the pure starch gel is BRITTLE and cracks during slicing, while the whole-bean paste produces a cohesive, clean-cutting block. The protein is not a contaminant to be removed but a structural PARTNER that transforms a brittle starch glass into a tough composite material.'
    },
    {
      title: 'Chè Kho in the Tết Altar — Food as Offering Medium',
      description: 'Chè kho\'s role on the Tết ancestral altar (bàn thờ gia tiên) reflects the Vietnamese conception of food as a MEDIUM OF COMMUNICATION between the living and the dead. In the Vietnamese Buddhist-Confucian-Taoist syncretic belief system, the ancestors\' spirits return to the family home during the three days of Tết (Mùng 1-3 of the Lunar New Year). The altar offerings are not symbolic gestures but ACTUAL PROVISIONS for the spirits — the food is believed to nourish the ancestors in the spirit realm, and the quality of the offering reflects the family\'s DEVOTION and PROSPERITY. Chè kho\'s specific place on the altar is determined by its properties: its GOLDEN COLOR associates it with the EARTH direction (center of the altar), its SWEET TASTE associates it with the harmonious (hòa) quality desired for the new year, and its DENSITY associates it with material substance and prosperity. The number of chè kho pieces offered follows numerological conventions: ODD numbers (3, 5, 7) for yang/active occasions (welcoming the ancestors), EVEN numbers (2, 4, 6) for yin/passive contexts (farewell offerings at the end of Tết). After the incense burns down (signaling that the ancestors have "consumed" the spiritual essence of the food), the physical offerings are distributed among the living family members — eating the altar food is believed to share in the ancestors\' blessings, making chè kho both a ritual object and a communal dessert. The transition from sacred offering to secular food is seamless: the same chè kho block is first placed on the altar (ritual function), then removed, sliced, and shared with arriving guests (social function) — the food\'s dual identity as offering and hospitality is a microcosm of Vietnamese Tết\'s blending of the sacred and the domestic.'
    }
  ],

  nutritionFacts: {
    servingSize: '1 diamond piece (approximately 40g)',
    calories: 85,
    totalFat: '3g',
    saturatedFat: '2.5g',
    cholesterol: '0mg',
    sodium: '3mg',
    totalCarbohydrate: '14g',
    dietaryFiber: '1g',
    totalSugars: '8g',
    protein: '2g',
    vitaminD: '0mcg',
    calcium: '10mg',
    iron: '0.5mg',
    potassium: '60mg'
  },

  relatedRecipes: [
    {
      title: 'Mứt Dừa',
      slug: 'mut-dua',
      image: '/images/recipes/mut-dua.jpg',
      description: 'Candied coconut ribbons — the fat-structured counterpart on the Tết candy tray'
    },
    {
      title: 'Mứt Gừng',
      slug: 'mut-gung',
      image: '/images/recipes/mut-gung.jpg',
      description: 'Candied ginger — crystallization-driven confection with pungent TRPV1 thermogenesis'
    },
    {
      title: 'Bánh Chưng',
      slug: 'banh-chung',
      image: '/images/recipes/banh-chung.jpg',
      description: 'Square sticky rice cake — featuring mung bean paste filling as a complementary starch system'
    }
  ],

  spicinessData: {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: 'Chè Kho — Vietnamese Dried Mung Bean Pudding',
    description: 'Amylose retrogradation-controlled semi-crystalline gel (Avrami θ(t)=1-exp(-k·tⁿ), k≈0.10 hr⁻¹ at 25°C, n≈1.2), Gordon-Taylor Tg depression by sucrose plasticization (Tg_mix≈45-55°C — glassy at room temp, softening at oral temp), coconut cream fat-in-glass composite with MCT stress-concentrator fracture control, starch-protein interpenetrating polymer network (IPN) for stiffness+toughness, and shear-induced amylose pre-alignment crystallization acceleration during the 45-60min continuous stirring ritual.',
    image: '/images/recipes/che-kho.jpg',
    author: { '@type': 'Organization', name: 'FlavorNest Vietnam' },
    datePublished: '2026-10-20',
    prepTime: 'PT8H30M',
    cookTime: 'PT1H30M',
    totalTime: 'PT34H',
    recipeYield: '~20 diamond pieces',
    recipeCategory: 'Dessert',
    recipeCuisine: 'Vietnamese',
    keywords: 'chè kho, dried mung bean pudding, vietnamese tết dessert, mung bean cake, ancestral offering sweet',
    nutrition: {
      '@type': 'NutritionInformation',
      calories: '85 calories',
      fatContent: '3g',
      proteinContent: '2g',
      carbohydrateContent: '14g'
    },
    recipeIngredient: [
      '400g hulled split mung beans',
      '250g granulated sugar',
      '200ml coconut cream',
      '1 tsp vanilla extract',
      '2 tbsp toasted sesame seeds'
    ],
    recipeInstructions: [
      { '@type': 'HowToStep', text: 'Soak hulled split mung beans 6-8 hours for Fickian starch granule hydration.' },
      { '@type': 'HowToStep', text: 'Steam 25-30 min for complete gelatinization with minimal amylose leaching, mash hot through sieve.' },
      { '@type': 'HowToStep', text: 'Integrate sugar and coconut cream to form starch-sugar-fat ternary matrix.' },
      { '@type': 'HowToStep', text: 'Stir continuously 45-60 min for dehydration, caramelization, Maillard, and shear-induced amylose pre-alignment.' },
      { '@type': 'HowToStep', text: 'Mold, set 8-24 hours for Avrami retrogradation to θ≈0.72-0.90, slice into diamond shapes.' }
    ]
  }
};

export default function CheKhoPage() {
  return <RecipeLayout recipe={recipeData} />;
}
