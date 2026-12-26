'use client';

import RecipeLayout from '../_components/RecipeLayout';

const recipeData = {
  title: 'Mứt Gừng',
  subtitle: 'Vietnamese Candied Ginger for Tết: sweet, sugar-frosted slices with a warming bite',
  heroImage: '/images/recipes/mut-gung.jpg',
  region: 'Northern' as const,
  difficulty: 'Medium',
  prepTime: '1 hr',
  cookTime: '2 hr',
  totalTime: '3 hr + overnight drying',
  servings: 30,
  rating: 4.6,
  reviewCount: 187,
  calories: 45,
  tags: ['Tết', 'Northern', 'Dessert', 'Ginger', 'Candied', 'Confectionery'],

  introduction: {
    paragraphs: [
      "Mứt gừng is candied ginger, one of the classic sweets on the Tết tray (khay mứt) that families set out for guests over the Lunar New Year. Thin slices of ginger are simmered in syrup, then stirred over low heat until the sugar dries into a white frosting. It tastes sweet first and hot second, as the ginger warmth arrives a few seconds later. That is why it is so loved in the cold Northern winter, eaten with a cup of hot green tea.",
      "The trick is in two places. First, soaking the sliced ginger in salted water and blanching it takes away the harsh, raw burn while keeping a pleasant heat. Second, the sugar has to dry slowly: once the syrup thickens, keep stirring on very low heat until it turns from clear and sticky to dry and white. Rush it and the ginger stays sticky; let it get too hot and the sugar turns into caramel.",
      "You do not need an Asian store for this one. Fresh ginger (Ingwer) and white sugar are in every German supermarket. Look for plump, smooth ginger with thin skin, which is easier to slice and less fibrous. Mứt gừng keeps for about a month in an airtight jar, so you can make it two or three weeks before Tết.",
      "Photo: \"Candied ginger\" by François Nguyen, CC BY 2.0, via Wikimedia Commons."
    ]
  },

  // Where to buy in Germany / easy swaps (rendered by RecipeLayout under the intro)
  swaps: [
    { need: 'Gừng (ginger)', buy: 'Ingwer at any supermarket. Choose large, plump, smooth pieces; organic (Bio) ginger often has thinner skin.', swap: 'Young ginger with pink tips, sold in Asian stores in winter, is milder and less fibrous.' },
    { need: 'Phèn chua (alum, optional)', buy: 'Sold as Alaun in some pharmacies (Apotheke), not in supermarkets.', swap: 'Skip it. The slices are a little less crisp but taste the same.' },
    { need: 'White sugar', buy: 'Weißer Zucker (Kristallzucker) at any supermarket.', swap: 'Avoid brown sugar and honey: brown sugar makes it darker and stickier, honey will not dry at all.' },
    { need: 'Chanh (lime)', buy: 'Limetten at REWE, Lidl or Aldi.', swap: 'Lemon juice works the same.' },
  ],

  ingredients: [
    {
      group: 'Ginger Preparation',
      items: [
        { name: 'Fresh mature ginger rhizome (gừng già)', amount: '500g', note: 'Large, plump pieces are easier to slice thinly (2 to 3 mm).' },
        { name: 'Fine salt', amount: '1 tbsp', note: 'For soaking the slices. It tames the raw, harsh heat.' },
        { name: 'Alum (phèn chua) — optional', amount: '½ tsp', note: 'Optional, keeps the slices crisp. Skip it if you cannot find it.' },
      ]
    },
    {
      group: 'Crystallization Syrup',
      items: [
        { name: 'Granulated white sugar', amount: '400g (0.8:1 sugar-to-ginger ratio)', note: 'Plain white sugar dries into the classic white frosting.' },
        { name: 'Water', amount: '150ml', note: 'Just enough to dissolve the sugar. It cooks off.' },
        { name: 'Fresh lime juice', amount: '1 tbsp (optional)', note: 'Optional. Stops the syrup from crystallising too early.' },
      ]
    }
  ],

  instructions: [
    {
      step: 1,
      title: "Peel and slice the ginger",
      details: "Scrape the skin off the ginger with the edge of a teaspoon; it follows every bump and wastes less than a knife. Slice the ginger 2 to 3 mm thick, cutting on a slight diagonal so the slices come out longer and hold together while they cook.",
      time: "20 min",
      tip: "Keep the slices even. Very thin slices curl and turn brittle; thick ones stay fiery and unsweetened in the middle.",
    },
    {
      step: 2,
      title: "Salt, squeeze and rinse",
      details: "Toss the slices with 1 tbsp salt and leave them for 30 minutes. A yellow liquid will collect in the bowl: that is the harsh, raw burn coming out. Squeeze the slices firmly by hand, then rinse them twice in clean water. If you use alum, soak the slices for 15 minutes in 500 ml water with ½ tsp alum, then rinse again.",
      time: "40 min",
      tip: "Taste a slice. If it is still too hot for you, drop the slices into boiling water for 1 minute and drain. That makes a milder, more kid-friendly mứt gừng.",
    },
    {
      step: 3,
      title: "Simmer in the syrup",
      details: "Put the ginger, 400 g sugar, 150 ml water and the lime juice in a wide, heavy pan. Bring to a boil, then turn the heat down to low. Over the next hour the slices turn see-through and the syrup slowly thickens. Stir now and then at first, and more often as the syrup gets thick. It is ready when almost all the syrup has soaked in and what is left moves slowly when you tilt the pan.",
      time: "60-90 min",
      tip: "If the syrup starts to turn golden, take the pan off the heat at once and stir in 1 to 2 tbsp water. Golden means caramel, and caramel will not dry white.",
    },
    {
      step: 4,
      title: "Stir until the sugar turns white",
      details: "Take the pan off the heat and keep stirring with a wooden spoon. After a few minutes the shiny syrup turns cloudy, then white and powdery, coating every slice. Keep stirring until the slices feel dry and separate easily.",
      time: "15-20 min",
      tip: "Still sticky after 20 minutes? Toss the slices with 1 to 2 tbsp powdered sugar (Puderzucker). It starts the white crust straight away.",
    },
    {
      step: 5,
      title: "Dry and store",
      details: "Spread the slices in one layer on a rack or baking paper, not touching, and leave them overnight. In a hurry, dry them in the oven at 50 to 60°C for 2 to 3 hours with the door slightly open. Store in an airtight jar for about a month.",
      time: "6-12 hr",
      tip: "Dry them away from the stove and the kettle: steam makes the sugar sticky again. Dry winter air from the heating actually helps.",
    }
  ],

  proTips: [
    {
      title: 'Gingerol vs Shogaol — The Thermal Pungency Switch',
      description: '[6]-Gingerol (the major pungent compound in raw ginger, at 1-3% of dry weight) and [6]-shogaol (its thermal dehydration product) differ in THREE pharmacologically significant ways: (1) POTENCY — shogaol\'s TRPV1 binding affinity is 3-4× higher (Ki ≈ 5-15 μM vs gingerol\'s 20-50 μM) because the α,β-unsaturated carbonyl (conjugated enone) in shogaol\'s structure acts as a Michael acceptor, forming REVERSIBLE COVALENT BONDS with the cysteine residues (Cys157, Cys616) lining the TRPV1 vanilloid binding pocket — a stronger interaction than gingerol\'s non-covalent hydrogen bonding via its β-hydroxy group. (2) LIPOPHILICITY — shogaol\'s log P (3.8) exceeds gingerol\'s (2.5) because the dehydration eliminates the polar hydroxyl group, making the molecule more HYDROPHOBIC. This drives shogaol preferentially into the lipid bilayer of the oral mucosa (membrane/water partition coefficient Km/w ≈ 6,300 for shogaol vs ≈ 300 for gingerol), where it accesses MEMBRANE-EMBEDDED TRPV1 receptors from the lipid phase — a fundamentally different activation pathway than gingerol\'s aqueous-phase approach. (3) TEMPORAL PROFILE — gingerol produces QUICK-ONSET, SHORT-DURATION heat (onset 1-3s, peak 5-8s, fade 15-20s) because it reaches TRPV1 quickly through the aqueous saliva but is also quickly diluted and swallowed. Shogaol produces SLOW-ONSET, LONG-DURATION heat (onset 3-5s, peak 10-15s, fade 30-60s) because its membrane partitioning creates a slow-loading, slow-releasing DEPOT effect — it takes longer to accumulate in the membrane but also takes longer to desorb. The 30-50% gingerol→shogaol conversion achieved in mứt gừng cooking creates a BLENDED pungency profile that combines the immediacy of gingerol with the depth of shogaol — neither raw ginger (all gingerol, sharp but fleeting) nor dried ginger powder (>70% shogaol, deep but harsh) can achieve this balanced temporal architecture.'
    },
    {
      title: 'Sucrose Crystallization — Nucleation Theory Applied',
      description: 'The crystallization step follows CLASSICAL NUCLEATION THEORY (CNT): in a supersaturated solution (S = C/C_sat > 1), sucrose molecules spontaneously form clusters (embryos) through random collision and association. Most embryos are thermodynamically UNSTABLE — they dissolve back into solution because the energetic cost of creating a new crystal-solution INTERFACE (surface free energy γ ≈ 10 mJ/m², creating an energy penalty proportional to surface area ∝ r²) exceeds the energetic gain of forming the CRYSTALLINE INTERIOR (volume free energy ΔGv ∝ -kT·ln S per molecule, a gain proportional to volume ∝ r³). The competition between surface penalty (r²) and volume gain (r³) produces a CRITICAL NUCLEUS RADIUS r* = 2γv/(kT·ln S) — embryos smaller than r* dissolve (surface penalty dominates), while those larger than r* GROW spontaneously (volume gain dominates). For sucrose at S = 2.0 and 60°C: r* ≈ 1.5-2.0 nm (approximately 10-15 sucrose molecules). The NUCLEATION RATE J (nuclei formed per unit volume per unit time) is J = A·exp(-ΔG*/kT), where ΔG* = 16πγ³v²/[3(kT·ln S)²] is the energy barrier. At S = 2.0: J ≈ 10¹²-10¹⁵ nuclei/m³/s — enormous nucleation density producing MILLIONS of tiny crystals per cm² of ginger surface rather than a few large crystals. This high nucleation density is what creates the characteristic FROST — a dense, uniform coating of microcrystals that scatter light diffusely (each crystal is smaller than the wavelength of visible light, producing Rayleigh/Mie scattering from the aggregate) rather than the few large, transparent crystals that would form at lower supersaturation (S < 1.5).'
    },
    {
      title: 'Regional Variations — Northern Spicy vs Southern Sweet',
      description: 'Mứt gừng exists on a PUNGENCY SPECTRUM across Vietnam\'s regions that reflects the North-South taste gradient: NORTHERN mứt gừng (Hà Nội, Bắc Ninh) uses MATURE ginger (gừng già, 10-12 months) with a HIGH sugar-to-ginger ratio of 0.8:1 but MINIMAL blanching — the full gingerol content is retained and partially converted to shogaol, producing an ASSERTIVELY PUNGENT product where the heat DOMINATES the sweetness. The northern palate values this intensity — mứt gừng is eaten deliberately, one piece at a time, with hot trà sen (lotus tea), where the ginger\'s warmth complements the tea\'s floral astringency. CENTRAL mứt gừng (Huế) takes the pungency further, sometimes adding a thin chili powder coating over the sugar crust — the capsaicin (TRPV1 agonist like gingerol/shogaol, but with 10× higher potency at Ki ≈ 0.5-5 μM) creates a triple-pungency hit: immediate capsaicin → mid-range gingerol → lingering shogaol. SOUTHERN mứt gừng (Sài Gòn) uses YOUNG ginger (gừng non, 5-7 months, lower gingerol 0.5-1%) with aggressive blanching (2-3 rounds of boiling water, extracting 50-70% of remaining pungent compounds) and a higher sugar ratio (1:1 or even 1.2:1). The result is a SWEET-FORWARD product where the ginger provides aromatic warmth rather than pungent heat — more approachable for children and those who prefer mứt as a casual snack rather than a deliberate sensory experience. This North-South pungency gradient mirrors the general Vietnamese flavor principle: Northern cooking emphasizes CLARITY AND INTENSITY (fewer ingredients, each at high impact), while Southern cooking emphasizes BALANCE AND SWEETNESS (more ingredients at moderate individual impact, unified by sugar and coconut).'
    },
    {
      title: 'Thermogenic Medicine — TRPV1-Mediated Metabolic Activation',
      description: 'Ginger\'s thermogenic effect — the subjective warmth and measured metabolic increase after consumption — operates through a well-characterized TRPV1→sympathetic nervous system→thermogenesis cascade: (1) Gingerol/shogaol activate TRPV1 receptors in the oral and gastric mucosa. TRPV1 is a non-selective cation channel (permeable to Ca²⁺, Na⁺, Mg²⁺) that normally opens at temperatures above 43°C — pungent compounds trigger it at normal body temperature, producing a "phantom heat" signal. (2) The TRPV1 activation generates afferent nerve signals via the vagus nerve (cranial nerve X) and spinal dorsal root ganglia to the hypothalamus, specifically the preoptic area (POA) and the dorsomedial nucleus (DMH) — the brain\'s thermoregulatory center. (3) The hypothalamus responds to the perceived "heating" by activating COUNTER-REGULATORY COOLING mechanisms: peripheral VASODILATION (increased skin blood flow, mediated by CGRP — calcitonin gene-related peptide — released from sensory nerve endings, causing arteriolar smooth muscle relaxation). This vasodilation produces the characteristic FACIAL FLUSH and SENSATION OF WARMTH after eating pungent ginger — the body is literally trying to dump excess heat that doesn\'t actually exist. (4) Simultaneously, the sympathetic nervous system activates BROWN ADIPOSE TISSUE (BAT) thermogenesis via β3-adrenergic receptor signaling → UCP1 (uncoupling protein 1) activation → mitochondrial proton gradient dissipation as heat instead of ATP. Measured effects in human studies: 5-10% increase in resting metabolic rate for 2-3 hours after consuming 2g dried ginger (equivalent to ~10g fresh ginger, or approximately 4-5 pieces of mứt gừng). In the cold, humid Tết season of Northern Vietnam, this TRPV1-mediated thermogenesis is genuinely therapeutic — it\'s not just a folk belief but a pharmacologically validated warming mechanism delivered in the culturally appropriate vehicle of a festive confection.'
    }
  ],

  nutritionFacts: {
    servingSize: '3 pieces (approximately 25g)',
    calories: 45,
    totalFat: '0g',
    saturatedFat: '0g',
    cholesterol: '0mg',
    sodium: '10mg',
    totalCarbohydrate: '11g',
    dietaryFiber: '0.3g',
    totalSugars: '9g',
    protein: '0.2g',
    vitaminD: '0mcg',
    calcium: '3mg',
    iron: '0.2mg',
    potassium: '40mg'
  },

  relatedRecipes: [
    {
      title: 'Mứt Dừa',
      slug: 'mut-dua',
      image: '/images/recipes/mut-dua.jpg',
      description: 'Candied coconut — another Tết crystallized confection with MCT lauric acid'
    },
    {
      title: 'Chè Kho',
      slug: 'che-kho',
      image: '/images/recipes/che-kho.jpg',
      description: 'Dried mung bean pudding — pairs with mứt gừng on the Tết sweets tray'
    },
    {
      title: 'Bánh Chưng',
      slug: 'banh-chung',
      image: '/images/recipes/banh-chung.jpg',
      description: 'Square rice cake — the savory anchor that mứt gừng\'s sweetness counterbalances'
    }
  ],

  spicinessData: {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: 'Mứt Gừng — Vietnamese Candied Ginger',
    description: 'Supersaturated sucrose crystallization at S≈2.0 depositing 5-50μm microcrystal frost coating via classical nucleation theory, with simultaneous gingerol-to-shogaol thermal dehydration (E1cb elimination, k≈0.02-0.05 min⁻¹ at 100°C, 30-50% conversion) shifting TRPV1 pungency from sharp-wet aqueous-phase to deep-dry membrane-partitioned heat.',
    image: '/images/recipes/mut-gung.jpg',
    author: { '@type': 'Organization', name: 'FlavorNest Vietnam' },
    datePublished: '2026-10-20',
    prepTime: 'PT1H',
    cookTime: 'PT2H',
    totalTime: 'PT15H',
    recipeYield: '~30 pieces',
    recipeCategory: 'Dessert',
    recipeCuisine: 'Vietnamese',
    keywords: 'mứt gừng, candied ginger, vietnamese tết candy, crystallized ginger, ginger confection',
    nutrition: {
      '@type': 'NutritionInformation',
      calories: '45 calories',
      fatContent: '0g',
      proteinContent: '0.2g',
      carbohydrateContent: '11g'
    },
    recipeIngredient: [
      '500g mature ginger rhizome',
      '400g granulated sugar',
      '150ml water',
      '1 tbsp salt',
      '1 tbsp lime juice (optional)'
    ],
    recipeInstructions: [
      { '@type': 'HowToStep', text: 'Select mature ginger, peel, slice 2-3mm diagonal to fiber orientation.' },
      { '@type': 'HowToStep', text: 'Salt osmotic pre-treatment 30 min to extract bitterness, squeeze and rinse.' },
      { '@type': 'HowToStep', text: 'Cook with sugar and water in 3 phases: osmotic infusion, equilibration, concentration (60-90 min).' },
      { '@type': 'HowToStep', text: 'Remove from heat, stir continuously during cooling to trigger supersaturation crystallization.' },
      { '@type': 'HowToStep', text: 'Dry 6-12 hours at room temperature, store airtight at aw 0.65-0.70.' }
    ]
  }
};

export default function MutGungPage() {
  return <RecipeLayout recipe={recipeData} />;
}
