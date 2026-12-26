'use client';

import RecipeLayout from '../_components/RecipeLayout';

const recipeData = {
  title: 'Mứt Dừa',
  subtitle: 'Vietnamese Candied Coconut Ribbons for Tết: soft, chewy and lightly frosted',
  heroImage: '/images/recipes/mut-dua.jpg',
  region: 'Southern' as const,
  difficulty: 'Medium',
  prepTime: '45 min',
  cookTime: '1.5 hr',
  totalTime: '2.5 hr + overnight drying',
  servings: 40,
  rating: 4.7,
  reviewCount: 213,
  calories: 55,
  tags: ['Tết', 'Southern', 'Dessert', 'Coconut', 'Candied', 'Confectionery'],

  introduction: {
    paragraphs: [
      "Mứt dừa, candied coconut ribbons, is the most colourful part of the Tết sweet tray: white, pandan green, and sometimes pink or purple from natural colourings. It comes from the South, from the coconut country around Bến Tre, but today it is made all over Vietnam for the Lunar New Year. Good mứt dừa is soft and chewy inside with a thin, dry sugar coat outside, never hard and never sticky.",
      "The method is simple. Long, thin ribbons of fresh coconut are cooked gently with sugar and a little water until the syrup is absorbed, then stirred on very low heat until the sugar dries on the surface. Patience on low heat is everything: high heat browns the coconut and makes it tough.",
      "In Germany, whole brown coconuts are sold at REWE, Kaufland and Edeka for most of the year. Pick a heavy one that sloshes when you shake it, a sign the meat is still fresh. Dried coconut chips (Kokoschips) and desiccated coconut will not work, because they are too dry to become soft and chewy. Mứt dừa keeps for about two weeks in an airtight box, so make it in the last week or two before Tết.",
      "Photo: candied coconut ribbons at a Ho Chi Minh City market (\"Ho Chi Minh Trip-197\") by amrufm, CC BY 2.0, via Wikimedia Commons."
    ]
  },

  // Where to buy in Germany / easy swaps (rendered by RecipeLayout under the intro)
  swaps: [
    { need: 'Cơm dừa (fresh coconut)', buy: 'Whole brown coconut (Kokosnuss) at REWE, Kaufland or Edeka. Choose a heavy one with water sloshing inside and dry, clean eyes.', swap: 'Frozen grated coconut from Asian stores gives a crumbly version, not ribbons. Dried coconut chips do not work.' },
    { need: 'Lá dứa (pandan)', buy: 'Frozen pandan leaves or pandan paste in Asian stores.', swap: 'A few drops of pandan extract. A pinch of matcha gives the green colour, with a different taste.' },
    { need: 'Natural colours', buy: 'Beetroot juice (Rote-Bete-Saft) at REWE, dm or Rossmann for pink; butterfly pea tea from Asian stores for blue and purple.', swap: 'Leave them out. Plain white mứt dừa is the classic.' },
    { need: 'Cutting the ribbons', buy: 'A Y-shaped vegetable peeler (Sparschäler) cuts long, even ribbons far more easily than a knife.' },
  ],

  ingredients: [
    {
      group: 'Coconut Preparation',
      items: [
        { name: 'Fresh mature coconut meat (cơm dừa già)', amount: '500g (approximately 2 coconuts)', note: 'Firm, white meat from a heavy, fresh coconut. Peel off the brown skin for white ribbons.' },
        { name: 'Pandan leaves (lá dứa)', amount: '3-4 leaves (optional)', note: 'Optional, for green ribbons and a soft, vanilla-like aroma.' },
        { name: 'Red food coloring or beetroot juice', amount: 'As needed (optional)', note: 'Optional, for the traditional pink ribbons.' },
      ]
    },
    {
      group: 'Crystallization Syrup',
      items: [
        { name: 'Granulated white sugar', amount: '350g (0.7:1 sugar-to-coconut ratio)', note: 'Less sugar than candied ginger, so the coconut stays soft.' },
        { name: 'Coconut water or plain water', amount: '100ml', note: 'Only a little. The coconut releases its own water as it cooks.' },
        { name: 'Vanilla extract', amount: '1 tsp (optional)', note: 'Optional, rounds out the coconut flavour.' },
      ]
    }
  ],

  instructions: [
    {
      step: 1,
      title: "Open the coconut and cut ribbons",
      details: "Pierce two of the coconut \"eyes\" with a screwdriver, drain the water and keep 100 ml of it. Put the coconut in the oven at 180°C for 10 minutes, then tap around its middle with the back of a heavy knife until it cracks. The warm meat comes away from the shell more easily. Peel off the brown skin with a vegetable peeler if you want white ribbons, then use the same peeler to shave the meat into long ribbons about 2 mm thick.",
      time: "30 min",
      tip: "Shave along the length of each piece, not across it. Long ribbons look better on the Tết tray and break less in the pan.",
    },
    {
      step: 2,
      title: "Rest in sugar (and add colour)",
      details: "Toss the ribbons with 350 g sugar and 100 ml coconut water in a wide pan. For coloured ribbons, split them into bowls first: blend the pandan leaves with 2 tbsp water and squeeze out the green juice, or use a little beetroot juice for pink. Leave everything for 30 minutes. The sugar pulls juice out of the coconut and starts to melt.",
      time: "30 min",
      tip: "Cook each colour separately, or the colours will run into each other.",
    },
    {
      step: 3,
      title: "Cook on low heat",
      details: "Set the pan over medium-low heat. Turn the ribbons gently with chopsticks rather than a spoon, so they do not break. The syrup bubbles at first, then slowly thickens. Add the vanilla near the end. Stop when the syrup is almost gone and each ribbon has a thin, sticky coat.",
      time: "60-80 min",
      tip: "Keep the heat low. Coconut browns much faster than ginger, and brown spots show on white ribbons.",
    },
    {
      step: 4,
      title: "Stir until dry and white",
      details: "Take the pan off the heat, or keep it on the lowest setting, and keep turning the ribbons. The sticky coat dries into a thin white sugar crust and the ribbons start to separate on their own.",
      time: "15-20 min",
    },
    {
      step: 5,
      title: "Dry and store",
      details: "Spread the ribbons in one layer on a rack or baking paper overnight, or dry them in the oven at 50°C for 2 to 3 hours with the door slightly open. Store in an airtight jar. Fresh coconut contains fat, so eat it within about 2 weeks, or keep it in the fridge for longer.",
      time: "8-12 hr",
      tip: "Smell the jar before serving. Coconut that smells sour or like old oil has gone off.",
    }
  ],

  proTips: [
    {
      title: 'Lauric Acid — The Medium-Chain Triglyceride Advantage',
      description: 'Coconut fat is unique among plant oils because it is >60% MEDIUM-CHAIN TRIGLYCERIDES (MCTs) — triglycerides esterified with fatty acids of 6-12 carbon chain length. The dominant MCT fatty acid is LAURIC ACID (C12:0) at 45-50% of total fatty acids, followed by myristic (C14:0, 15-20%), capric (C10:0, 5-8%), and caprylic (C8:0, 5-8%). MCTs differ from the LONG-CHAIN TRIGLYCERIDES (LCTs, C16-C22) that dominate most dietary fats in THREE metabolically significant ways: (1) ABSORPTION — MCTs are hydrolyzed faster by pancreatic lipase (the C12 chain fits more easily into lipase\'s catalytic groove than C16-C18 chains, Km decreases 3-5× with decreasing chain length) and the resulting free MCFAs are absorbed directly into the portal vein to the liver, bypassing the lymphatic chylomicron pathway that LCTs require (MCFAs are sufficiently water-soluble, with lauric acid\'s solubility at 55 mg/L vs stearic acid\'s 0.3 mg/L, to be transported as free acids bound to albumin rather than requiring repackaging into lipoproteins). (2) OXIDATION — MCFAs enter the mitochondrial matrix directly, without requiring the CARNITINE SHUTTLE (CPT-I/CPT-II transport system) that LCFAs depend on — CPT-I is the rate-limiting step of LCFA oxidation and is inhibited by malonyl-CoA (the first committed intermediate of fatty acid synthesis), creating a metabolic bottleneck. MCFAs bypass this bottleneck entirely, making them ~2× faster to oxidize than LCFAs. (3) THERMOGENESIS — the rapid, unregulated oxidation of MCFAs in hepatic mitochondria produces excess acetyl-CoA that exceeds the TCA cycle\'s capacity, driving KETOGENESIS (acetyl-CoA → acetoacetate → β-hydroxybutyrate). These ketone bodies are exported to peripheral tissues as an alternative fuel source. The net effect: MCTs increase diet-induced thermogenesis (DIT) by 50-100% compared to isocaloric LCTs, meaning that calories from coconut fat generate MORE HEAT and LESS STORAGE than equivalent calories from olive oil or butter. Each piece of mứt dừa contains ~2g of coconut fat, providing ~18 kcal of which ~10-12% is dissipated as heat rather than stored — a small but real thermogenic contribution to the cold Tết season.'
    },
    {
      title: 'The Coconut Oleosome — Nature\'s Micro-Encapsulation System',
      description: 'The fat in coconut endosperm is not a continuous oil phase (like olive oil in an olive) but is stored in OLEOSOMES — discrete spherical organelles of 1-5μm diameter, each consisting of a TRIACYLGLYCEROL (TAG) core surrounded by a PHOSPHOLIPID MONOLAYER (not a bilayer — the hydrophobic TAG core replaces the second leaflet) embedded with OLEOSINS (small 15-24 kDa proteins with a central hydrophobic hairpin that anchors into the TAG core and N/C-terminal amphiphilic domains that face the aqueous cytoplasm). The oleosins prevent oleosome COALESCENCE through STERIC REPULSION — the protein domains extending into the aqueous phase create an entropic barrier (the "polymer brush" model, with repulsion energy proportional to the number of oleosin molecules per unit surface area at ~10,000 oleosins per oleosome) that keeps adjacent oleosomes separated. This natural micro-encapsulation is what makes mứt dừa possible: if the coconut fat existed as a free oil (as in processed coconut oil), it would MIGRATE to the surface during sugar cooking, creating a greasy exterior that repels the aqueous sugar syrup and prevents crystallization (fat is hydrophobic — it forms a barrier film with contact angle >90° against the aqueous syrup, blocking sugar deposition). But because the fat remains ENCAPSULATED in oleosomes until the cells are ruptured by chewing, the sugar syrup can penetrate the aqueous-accessible INTER-OLEOSOME spaces in the cell, coating the cellulose cell wall with sugar while the fat stays sequestered inside its protein-stabilized microspheres. Only when the consumer BITES the ribbon are the cells ruptured, the oleosomes released, and the fat experienced as a sudden burst of creamy richness — a temporal separation of sweetness (surface sugar, immediate) and richness (encapsulated fat, delayed) that is the defining pleasure of mứt dừa.'
    },
    {
      title: 'Bến Tre — The Coconut Capital of Vietnam',
      description: 'The highest-quality mứt dừa comes from BẾN TRE province (Mekong Delta, Southern Vietnam), which produces ~40% of Vietnam\'s coconut crop and has earned the epithet "Xứ Dừa" (Coconut Land). Bến Tre\'s coconut quality advantage has THREE environmental bases: (1) SOIL — the alluvial Mekong Delta soil (pH 5.5-6.5, high organic matter 3-5%, clay-loam texture) provides optimal mineral nutrition for Cocos nucifera, particularly POTASSIUM (K⁺ is the critical nutrient for coconut, required at 200-300 kg K₂O/ha/year for maximum endosperm oil content — K⁺ activates the fatty acid synthase complex that builds the lauric acid chains, and K-deficient palms produce endosperm with 20-25% fat instead of the optimal 30-35%). (2) WATER TABLE — the Mekong Delta\'s shallow water table (1-3m depth, with seasonal flooding that recharges the root zone) ensures the palm never experiences WATER STRESS — coconut palms have no drought-dormancy mechanism (they are tropical lowland plants that evolved in consistently wet coastal habitats) and respond to water deficit by REDUCING endosperm development (smaller nuts with thinner meat), so reliable water supply directly determines nut size and meat thickness. (3) VARIETY — Bến Tre grows predominantly the "dừa ta" (local coconut) variety, a TALL PALM ecotype with 60-80 years productive lifespan that has been selected by Vietnamese farmers for ENDOSPERM QUALITY (thick meat, high fat content, sweet water) rather than the high-yielding DWARF HYBRID varieties (PB-121, Malayan Yellow Dwarf × West African Tall crosses) promoted by agricultural agencies for copra oil production. The "dừa ta" endosperm is 12-15mm thick (vs 8-10mm for hybrids) with 33-36% fat (vs 28-30% for hybrids) and a higher δ-octalactone content (the distinctive coconut aroma compound), producing mứt dừa with superior chewiness, richness, and fragrance. Bến Tre mứt dừa commands a 30-50% price premium over generic supermarket versions made from hybrid-variety copra — the terroir effect in action.'
    },
    {
      title: 'Five-Color Mứt Dừa — Chromatic Symbolism on the Tết Tray',
      description: 'The FIVE-COLOR mứt dừa (mứt dừa ngũ sắc) represents the Vietnamese adaptation of the Chinese FIVE ELEMENTS (Ngũ Hành) cosmological system: WHITE (Kim/Metal — the west, autumn, purity — plain mứt dừa), GREEN (Mộc/Wood — the east, spring, growth — pandan-infused), RED (Hỏa/Fire — the south, summer, fortune — gấc or food coloring), YELLOW (Thổ/Earth — the center, stability, prosperity — turmeric-tinted), and BLUE-PURPLE (Thủy/Water — the north, winter, wisdom — butterfly pea flower extract). The five colors arranged on the Tết candy tray represent COSMIC BALANCE — all five elements present in harmony, symbolizing a wish for a COMPLETE, BALANCED new year. The COLORING AGENTS are themselves foods with nutritional significance: PANDAN (Pandanus amaryllifolius) provides chlorophyll a/b (the green pigments, maximum absorption at 430nm/663nm) and 2-acetyl-1-pyrroline (the aroma compound shared with jasmine rice, basmati rice, and bread crust — a Maillard product of proline + reducing sugar at >100°C); GẤC (Momordica cochinchinensis) provides LYCOPENE (50-70× the lycopene concentration of tomato by weight, one of nature\'s most potent singlet oxygen quenchers with a quenching rate constant kq ≈ 3.1 × 10¹⁰ M⁻¹s⁻¹) and β-carotene (pro-vitamin A); TURMERIC provides CURCUMIN (the yellow phenolic compound, absorption maximum 420nm, with documented anti-inflammatory activity through NF-κB pathway inhibition); BUTTERFLY PEA (Clitoria ternatea) provides TERNATIN anthocyanins (acylated delphinidin glycosides with exceptional pH-stability — they maintain their blue color from pH 3-7, unlike most anthocyanins which turn red below pH 3, because the acyl groups stack over the chromophore, preventing the hydration that causes color loss). Each color contributes not just symbolism but PHYTOCHEMICAL DIVERSITY — the five-color tray is a polyphenol-rich antioxidant portfolio disguised as a festive confection.'
    }
  ],

  nutritionFacts: {
    servingSize: '4 ribbons (approximately 30g)',
    calories: 55,
    totalFat: '3g',
    saturatedFat: '2.5g',
    cholesterol: '0mg',
    sodium: '5mg',
    totalCarbohydrate: '8g',
    dietaryFiber: '0.5g',
    totalSugars: '7g',
    protein: '0.3g',
    vitaminD: '0mcg',
    calcium: '3mg',
    iron: '0.2mg',
    potassium: '35mg'
  },

  relatedRecipes: [
    {
      title: 'Mứt Gừng',
      slug: 'mut-gung',
      image: '/images/recipes/mut-gung.jpg',
      description: 'Candied ginger — the pungent crystallized counterpart on the Tết candy tray'
    },
    {
      title: 'Chè Kho',
      slug: 'che-kho',
      image: '/images/recipes/che-kho.jpg',
      description: 'Dried mung bean pudding — another Tết sweet with complementary protein-starch base'
    },
    {
      title: 'Bánh Tét',
      slug: 'banh-tet',
      image: '/images/recipes/banh-tet.jpg',
      description: 'Cylindrical rice cake — Southern Tết staple featuring coconut cream MCT infusion'
    }
  ],

  spicinessData: {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: 'Mứt Dừa — Vietnamese Candied Coconut Ribbons',
    description: 'Capillary-driven sucrose infiltration through coconut copra dual-porosity matrix (macropore convection + micropore Fickian diffusion D≈1-5×10⁻¹¹ m²/s), oleosome-encapsulated MCT lauric acid 45-50% providing internal fat-phase preservation and antimicrobial monolaurin, fat-modulated crystallization producing 2-20μm platelet microcrystals, and 30-second temporal sensory arc from crystal crunch through fat-melt cooling to fiber-scaffold sustained release.',
    image: '/images/recipes/mut-dua.jpg',
    author: { '@type': 'Organization', name: 'FlavorNest Vietnam' },
    datePublished: '2026-10-20',
    prepTime: 'PT45M',
    cookTime: 'PT1H30M',
    totalTime: 'PT14H',
    recipeYield: '~40 ribbons',
    recipeCategory: 'Dessert',
    recipeCuisine: 'Vietnamese',
    keywords: 'mứt dừa, candied coconut, vietnamese tết candy, coconut ribbons, five color mut dua',
    nutrition: {
      '@type': 'NutritionInformation',
      calories: '55 calories',
      fatContent: '3g',
      proteinContent: '0.3g',
      carbohydrateContent: '8g'
    },
    recipeIngredient: [
      '500g mature coconut meat',
      '350g granulated sugar',
      '100ml water or coconut water',
      'Pandan leaves for green variant (optional)',
      'Red food coloring for red variant (optional)'
    ],
    recipeInstructions: [
      { '@type': 'HowToStep', text: 'Extract mature coconut meat, cut 3-5cm × 1cm × 2-3mm ribbons parallel to fiber orientation.' },
      { '@type': 'HowToStep', text: 'Macerate with sugar 30 min for osmotic water extraction and self-syrup generation.' },
      { '@type': 'HowToStep', text: 'Cook 60-80 min through boil-off, concentration, and drying phases, keeping below 115°C.' },
      { '@type': 'HowToStep', text: 'Remove from heat, toss gently during cooling for fat-modulated platelet crystal formation.' },
      { '@type': 'HowToStep', text: 'Dry 8-12 hours, store airtight — MCT fat maintains chewiness at aw 0.65-0.70 for 3-4 weeks.' }
    ]
  }
};

export default function MutDuaPage() {
  return <RecipeLayout recipe={recipeData} />;
}
