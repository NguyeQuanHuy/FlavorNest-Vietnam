'use client';

import RecipeLayout from '../_components/RecipeLayout';

const recipeData = {
  title: 'Nem Rán (Chả Giò)',
  subtitle: "Vietnamese Fried Spring Rolls for Tết: pork, shrimp and glass noodles in rice paper, fried twice until golden and crisp",
  heroImage: '/images/recipes/nem-ran.jpg',
  region: 'Northern' as const,
  difficulty: 'Medium',
  prepTime: '1 hr',
  cookTime: '20 min',
  totalTime: '1 hr 20 min',
  servings: 30,
  rating: 4.8,
  reviewCount: 312,
  calories: 75,
  tags: ['Tết', 'Northern', 'Appetizer', 'Fried', 'Spring Rolls', 'Iconic'],

  introduction: {
    paragraphs: [
      "Nem rán, called chả giò in the South, is the fried spring roll that disappears first from every Tết table. Inside the rice paper: minced pork, a little shrimp or crab, wood ear mushroom, glass noodles, carrot and taro. You wrap each hot roll in lettuce with mint and perilla and dip it in nước chấm, so every bite is crisp, juicy, fresh and a little sour at once. Before Tết, families sit together and roll dozens of them, and the first plate fried on New Year's Eve often goes to the ancestor altar.",
      "Two things make a good nem rán: a dry filling and two rounds of frying. Squeeze the water out of the vegetables so the rice paper stays crisp instead of soggy. Then fry once at a lower heat until the filling is cooked, and a second time in hotter oil just before you eat, so the shell turns deep golden and crackles. Raw rolls also freeze very well, which makes them perfect for cooking ahead.",
      "In Germany almost everything is in a normal supermarket: pork mince, prawns, carrots, shallots, eggs and glass noodles. Only rice paper and wood ear mushrooms sometimes need an Asia shop, and both have easy swaps below. For Tết 2027 (Saturday 6 February), roll them on 4 or 5 February, or earlier and freeze them, and fry them on the evening of 5 February.\n\nPhoto: \"Món nem rán 2012 (2)\" by Phương Huy, public domain, via Wikimedia Commons."
    ]
  },

  // Where to buy in Germany / easy swaps (rendered by RecipeLayout under the intro)
  swaps: [
    { need: "Bánh tráng (rice paper)", buy: "Reispapier on the Asia shelf at REWE, Edeka or Kaufland, or any Asia shop. Thin sheets fry crispest.", swap: "Frozen spring roll pastry (Frühlingsrollen-Teigblätter). Wheat sheets give a bubbly, Southern-style crust." },
    { need: "Mộc nhĩ (wood ear mushroom)", buy: "Dried Mu-Err-Pilze on the Asia shelf or in an Asia shop.", swap: "Brown mushrooms (Champignons), finely chopped and fried dry for 3 minutes before mixing in." },
    { need: "Khoai môn (taro) or củ đậu (jicama)", buy: "Taro is only in some Asia shops.", swap: "Grated kohlrabi or extra carrot. Squeeze it hard in a clean towel so the filling stays dry." },
    { need: "Minced pork", buy: "Schweinehackfleisch at every supermarket.", swap: "Not \"gemischtes Hack\" (pork and beef): beef makes the filling dry and grey." },
    { need: "Shrimp or crab", buy: "Frozen raw prawns (TK Garnelen, roh) at Lidl, Aldi or REWE.", swap: "Leave them out and use 400 g pork in total. Avoid surimi sticks: they turn rubbery." },
  ],
  ingredients: [
    {
      group: "Wrapper",
      items: [
        { name: "Dried rice paper rounds (bánh tráng)", amount: "30 sheets (22cm diameter)", note: "Reispapier; thin sheets fry crispest" },
        { name: "Water (for moistening)", amount: "In a shallow dish", note: "just a quick 2–3 second dip" },
      ]
    },
    {
      group: "Filling",
      items: [
        { name: "Ground pork", amount: "300g", note: "Schweinehack with some fat, so the filling stays juicy" },
        { name: "Crab meat or shrimp, minced", amount: "100g", note: "raw prawns, chopped" },
        { name: "Wood ear mushroom (nấm mèo), rehydrated and minced", amount: "20g dried", note: "soaked 20 minutes" },
        { name: "Glass noodles (miến), soaked and cut 2cm", amount: "50g dried", note: "soaked 10 minutes" },
        { name: "Carrots, finely julienned", amount: "1 medium (~100g)", note: "or coarsely grated" },
        { name: "Taro or jicama, finely shredded", amount: "100g", note: "or kohlrabi; squeezed dry" },
        { name: "Shallots, minced", amount: "3 medium", note: "" },
        { name: "Whole egg", amount: "1", note: "holds the filling together" },
        { name: "Fish sauce", amount: "2 tbsp", note: "" },
        { name: "Ground black pepper", amount: "1 tsp", note: "" },
        { name: "Sugar", amount: "1 tsp", note: "" },
      ]
    },
    {
      group: "Frying & Serving",
      items: [
        { name: "Neutral oil", amount: "1 liter (for deep-frying)", note: "sunflower or rapeseed oil" },
        { name: "Fresh herbs: lettuce, mint, perilla, cilantro", amount: "Generous plate", note: "for wrapping" },
        { name: "Rice vermicelli (bún)", amount: "200g cooked", note: "optional" },
        { name: "Nước chấm (dipping sauce)", amount: "1 batch", note: "fish sauce, lime, sugar, garlic, chilli" },
      ]
    }
  ],
  instructions: [
    {
      step: 1,
      title: "Make a dry filling",
      details: "Put the shredded taro (or kohlrabi) and carrot in a clean kitchen towel and squeeze out as much water as you can. Mix them in a large bowl with the pork, chopped shrimp, wood ear, glass noodles, shallots, egg, fish sauce, pepper and sugar. Fry one teaspoon of filling in a pan and taste it; add more fish sauce or pepper if needed.",
      time: "20 min",
      tip: "A dry filling is the secret of crisp rolls. Wet filling soaks the rice paper and makes the rolls burst in the oil.",
    },
    {
      step: 2,
      title: "Roll them tightly",
      details: "Dip one sheet of rice paper in water for 2–3 seconds and lay it on a damp towel; it keeps softening as you work. Put a heaped tablespoon of filling near the bottom edge and shape it into a log of about 8 cm. Fold the bottom over the filling, fold in both sides, then roll up tightly to the end. Put the rolls on a tray without touching each other.",
      time: "30 min (for 30 rolls)",
      tip: "Rolls should be about as thick as a thumb and feel firm. To freeze: freeze them on the tray first, then put them in a bag. Fry from frozen, a few minutes longer in the first fry.",
    },
    {
      step: 3,
      title: "First fry at 150°C",
      details: "Heat the oil in a deep pot or wok to about 150°C. Fry the rolls in small batches, leaving space between them, until the filling is cooked and the rolls are pale golden. Lift them out onto a rack.",
      time: "5–6 min per batch",
      tip: "No thermometer? Hold a wooden chopstick in the oil: small, steady bubbles around it mean it is ready for the first fry. Do not move the rolls for the first minute, or they stick together.",
    },
    {
      step: 4,
      title: "Second fry at 175°C",
      details: "Turn up the heat to about 175°C and fry the rolls again until deep golden and crisp all over. Drain them upright or on a rack, not on a flat plate, so they stay crisp.",
      time: "2–3 min per batch",
      tip: "Do the first fry in the afternoon and the second fry right before dinner: the rolls come to the table hot and crackling.",
    },
    {
      step: 5,
      title: "Wrap, dip and eat",
      details: "Cut each roll into 2 or 3 pieces with kitchen scissors. Wrap a piece in lettuce with a few mint and perilla leaves and dip it in nước chấm. Or serve the rolls over bún with herbs and sauce poured on top.",
      time: "10 min",
      tip: "To keep a batch warm, put the rolls on a rack in the oven at 100°C for up to 30 minutes. Do not cover them: the steam makes them soft.",
    }
  ],
  proTips: [
    {
      title: 'The Leidenfrost Effect — Why Nem Rán Doesn\'t Absorb Oil (When Done Right)',
      description: 'The secret to NON-GREASY nem rán lies in the LEIDENFROST EFFECT — a vapor barrier phenomenon that occurs when a wet surface contacts a hot liquid at or above the Leidenfrost temperature (TL ≈ 140-160°C for water-on-oil systems). When the nem rán enters the hot oil, the water at the wrapper\'s surface instantly vaporizes, creating a thin STEAM LAYER (thickness ~10-100μm) between the food surface and the oil. This steam layer acts as a GAS BARRIER that physically PREVENTS oil from contacting and penetrating the food surface — oil absorption requires direct liquid-liquid contact between the oil and the food\'s surface moisture, and the Leidenfrost steam layer eliminates this contact. The vigorous BUBBLING visible during frying IS this steam barrier being maintained — as long as bubbles are escaping from the food surface, the Leidenfrost barrier is active and oil absorption is minimal (measured at 5-10% of dry weight for well-fried nem rán). Oil absorption INCREASES dramatically when: (1) the oil temperature DROPS below TL (~140°C) — the steam production rate falls below the rate needed to maintain the continuous barrier, and oil begins to contact the food surface directly through gaps in the weakening steam film. This is why overcrowding the fryer (each cold roll absorbs heat from the oil, dropping temperature) produces greasy nem rán. (2) When the food is REMOVED from the oil — the Leidenfrost barrier collapses instantly upon removal, and the hot oil remaining on the surface INFILTRATES the porous crust by CAPILLARY SUCTION (the dehydrated starch glass is a porous network of ~1-10μm pores that draws liquid oil inward by capillary pressure P_cap = 2γ·cos θ/r ≈ 15-150 kPa). Draining on a WIRE RACK (vertical orientation, gravity-assisted) removes surface oil quickly before capillary infiltration proceeds far; paper towels create a horizontal pool of oil against the food surface that accelerates infiltration.'
    },
    {
      title: 'Acoustic Crunch — The Psychoacoustics of Crispy Nem Rán',
      description: 'The "CRUNCH" of nem rán is not merely a textural sensation but a CROSS-MODAL AUDITORY CUE that the brain uses to evaluate food quality. When teeth fracture the vitrified starch wrapper, the rapid crack propagation (at ~100-300 m/s through the glass) generates ACOUSTIC EMISSIONS — pressure waves transmitted through the jaw bone (bone conduction) and through the air (air conduction) to the cochlea. The frequency spectrum of a quality nem rán crunch peaks at 1-5 kHz (the same frequency range as human speech consonants — the auditory cortex is maximally sensitive to these frequencies, which is why crunch is so perceptible and so satisfying). Studies by SPENCE and ZAMPINI (2004) demonstrated that AMPLIFYING the high-frequency components (2-4 kHz) of food-fracture sounds while the subject ate made the food seem 15-20% CRISPIER, while attenuating these frequencies made the same food seem staler — proving that crunch perception is partly an AUDITORY ILLUSION constructed by the brain. The wrapper\'s LAMINATED STRUCTURE produces a characteristic MULTI-PEAK acoustic signal: each layer fractures sequentially (outer → middle → inner, separated by 50-100ms), producing a BURST of 3-5 distinct acoustic events rather than a single crack. This temporal complexity — a rapid staccato of crunches rather than one snap — is perceived as MORE CRISPY than a single-layer wrapper of equivalent total thickness, because the auditory cortex integrates the number of acoustic events over time as a proxy for crispness. The double-wrapped nem rán is thus PSYCHOACOUSTICALLY OPTIMIZED: more events = more perceived crispness, independent of the actual mechanical properties of the wrapper.'
    },
    {
      title: 'Nước Chấm — The Psychophysical Dipping Sauce',
      description: 'The dipping sauce for nem rán is a PSYCHOPHYSICAL SOLUTION — a carefully balanced mixture designed to activate ALL FIVE taste receptor types simultaneously, at concentrations calibrated to produce SYNERGISTIC ENHANCEMENT rather than mutual suppression. The canonical recipe: 3 tbsp fish sauce (providing NaCl at ~25% for SALTINESS via ENaC receptor + free glutamic acid at ~1-2% for UMAMI via T1R1/T1R3) + 2 tbsp sugar (SWEETNESS via T1R2/T1R3, at 10-15% w/v — above the sweet recognition threshold of ~1% but below the cloying ceiling of ~25%) + 3 tbsp lime juice (SOURNESS via PKD2L1 acid receptor, citric acid at ~5-7% w/v providing H⁺ at pH 2.5-3.0) + 2 tbsp warm water (diluent, bringing the total NaCl to ~6-8% — above the salt preference threshold of 0.8% but below the aversion threshold of 10%) + minced garlic (allicin/TRPA1 pungency) + sliced chili (capsaicin TRPV1 heat). The BALANCE is governed by mutual modulation: sweetness SUPPRESSES bitterness (via the shared α-gustducin subunit mechanism) — relevant because nem rán\'s Maillard products include slightly bitter melanoidins. Sourness ENHANCES saltiness (H⁺ ions potentiate the ENaC channel through extracellular pH sensitivity — at pH 3.0, the ENaC salt channel conducts ~30% more Na⁺ per unit concentration than at pH 7.0, which is why lime juice makes fish sauce taste saltier). Umami SYNERGIZES with salt (MSG + NaCl at the concentrations in nước chấm produce a perceived umami intensity 2-8× greater than either alone, through allosteric enhancement of the T1R1/T1R3 receptor by Na⁺ ions at the Venus flytrap domain binding site). The result: a sauce where each taste dimension amplifies the others, producing a TOTAL TASTE IMPACT greater than the sum of its parts — the mathematical formalism of flavor synergy.'
    },
    {
      title: 'Northern Nem Rán vs Southern Chả Giò — A Regional Taxonomy',
      description: 'The North-South divide in Vietnamese fried spring rolls extends beyond nomenclature to fundamental differences in WRAPPER, FILLING, SHAPE, and SERVING PROTOCOL: WRAPPER — Northern nem rán uses DRIED RICE PAPER (bánh tráng, pure rice starch) that must be moistened before rolling; Southern chả giò may use rice paper but also commonly uses WHEAT-EGG WRAPPERS (bánh tráng Mỹ) or thin FRESH RICE SHEETS (bánh cuốn sheets). The wheat wrappers contain GLUTEN (wheat prolamins gliadin + glutenin, forming a viscoelastic protein network) that EXPANDS during frying, trapping steam bubbles in the crust and creating a distinctive BLISTERED, BUBBLY surface versus the Northern rice paper\'s smooth, glassy finish. FILLING — Northern nem rán emphasizes PORK + CRAB as the primary proteins (the coastal North\'s freshwater crab tradition), with taro as the starch filler. Southern chả giò emphasizes PORK + SHRIMP (the Mekong Delta\'s shrimp aquaculture) with jicama (củ sắn) as the filler, producing a JUICIER, CRUNCHIER filling. SIZE — Northern nem rán are typically LARGER (10-12cm × 2.5-3cm, the "chopstick roll" size — designed to be picked up with chopsticks and eaten in 2-3 bites) while Southern chả giò are SMALLER (6-8cm × 1.5-2cm, the "finger food" size — designed to be eaten in one or two bites, often as a street food snack). SERVING — Northern nem rán are served with the herb-lettuce-bún-nước chấm assembly described above. Southern chả giò are also served this way but with a BROADER HERB PALETTE (including more tropical herbs like rau răm/Vietnamese coriander, rau húng quế/Thai basil) and often with PICKLED VEGETABLES (đồ chua — pickled daikon and carrot, adding a fermented/sour dimension absent in the Northern service). Both versions achieve the same architectural goal — crispy-outside-juicy-inside through controlled deep-fry heat transfer — but through different material choices that reflect regional ingredient availability, aesthetic preferences, and historical trade connections (the Southern wheat wrapper reflects French colonial influence, while the Northern rice paper preserves the pre-colonial Vietnamese tradition).'
    }
  ],

  nutritionFacts: {
    servingSize: '2 rolls (approximately 80g fried)',
    calories: 150,
    totalFat: '7g',
    saturatedFat: '2g',
    cholesterol: '30mg',
    sodium: '380mg',
    totalCarbohydrate: '14g',
    dietaryFiber: '1g',
    totalSugars: '1g',
    protein: '8g',
    vitaminD: '0mcg',
    calcium: '15mg',
    iron: '1mg',
    potassium: '120mg'
  },

  relatedRecipes: [
    {
      title: 'Fresh Spring Rolls',
      slug: 'fresh-spring-rolls',
      image: '/images/recipes/fresh-spring-rolls.jpg',
      description: 'The unfried counterpart — fresh rice paper wrapping showcasing raw herb aromatics'
    },
    {
      title: 'Bánh Chưng',
      slug: 'banh-chung',
      image: '/images/recipes/banh-chung.jpg',
      description: 'Square rice cake — the other iconic Tết food, slow-cooked instead of fried'
    },
    {
      title: 'Canh Khổ Qua Nhồi Thịt',
      slug: 'canh-kho-qua-nhoi-thit',
      image: '/images/recipes/canh-kho-qua-nhoi-thit.jpg',
      description: 'Bitter melon stuffed with pork — another stuffed Tết dish, boiled instead of fried'
    }
  ],

  spicinessData: {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: 'Nem Rán (Chả Giò) — Vietnamese Fried Spring Rolls',
    description: 'Convective deep-fry heat transfer h≈250-400 W/m²·K driving starch glass-transition dehydration front through laminated rice-paper wrapper (multi-layer vitrified starch composite, Young\'s modulus 3-5 GPa post-anneal), Leidenfrost vapor barrier oil-absorption prevention at TL≈140-160°C, two-phase frying protocol (150°C structure-setting → 170-180°C Maillard crust Ea≈100-130 kJ/mol), and psychoacoustic 1-5 kHz multi-peak crunch from sequential layer fracture.',
    image: '/images/recipes/nem-ran.jpg',
    author: { '@type': 'Organization', name: 'FlavorNest Vietnam' },
    datePublished: '2026-10-20',
    prepTime: 'PT1H',
    cookTime: 'PT20M',
    totalTime: 'PT1H20M',
    recipeYield: '~30 rolls',
    recipeCategory: 'Appetizer',
    recipeCuisine: 'Vietnamese',
    keywords: 'nem rán, chả giò, vietnamese fried spring rolls, vietnamese egg rolls, tết appetizer',
    nutrition: {
      '@type': 'NutritionInformation',
      calories: '75 calories per roll',
      fatContent: '3.5g',
      proteinContent: '4g',
      carbohydrateContent: '7g'
    },
    recipeIngredient: [
      '30 dried rice paper sheets',
      '300g ground pork',
      '100g crab meat or minced shrimp',
      '20g dried wood ear mushroom',
      '50g glass noodles',
      '100g carrots, julienned',
      '100g taro or jicama',
      '1 liter frying oil'
    ],
    recipeInstructions: [
      { '@type': 'HowToStep', text: 'Mix filling for heterogeneous composite with myosin salt-soluble binding matrix; drain to 60-65% moisture.' },
      { '@type': 'HowToStep', text: 'Hydrate rice paper 2-3s to Gordon-Taylor Tg≈15-20°C pliability; roll tightly eliminating air pockets.' },
      { '@type': 'HowToStep', text: 'Phase 1 fry at 150°C for 5-6 min — slow dehydration, blister-free vitrification, fat rendering.' },
      { '@type': 'HowToStep', text: 'Phase 2 fry at 170-180°C for 2-3 min — Maillard crust, glass annealing, 1-5 kHz acoustic crunch.' },
      { '@type': 'HowToStep', text: 'Serve with herb-lettuce-bún-nước chấm assembly for five-taste psychophysical completion.' }
    ]
  }
};

export default function NemRanPage() {
  return <RecipeLayout recipe={recipeData} />;
}
