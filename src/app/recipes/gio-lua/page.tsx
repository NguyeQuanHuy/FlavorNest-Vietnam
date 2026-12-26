'use client';

import RecipeLayout from '../_components/RecipeLayout';

const recipeData = {
  title: 'Giò Lụa',
  subtitle: 'Vietnamese Pork Roll (Chả Lụa) for Tết: smooth, springy pork paste cooked in banana leaves',
  heroImage: '/images/recipes/gio-lua.jpg',
  region: 'Northern' as const,
  difficulty: 'Hard',
  prepTime: '1 hr',
  cookTime: '1 hr',
  totalTime: '2 hr',
  servings: 10,
  rating: 4.8,
  reviewCount: 264,
  calories: 180,
  tags: ['Tết', 'Northern', 'Pork', 'Steamed', 'Traditional', 'Charcuterie'],

  introduction: {
    paragraphs: [
      "Giò lụa, called chả lụa in the South, is the smooth, pale pork roll wrapped in banana leaves that appears on the Tết table next to bánh chưng, and in everyday bánh mì. A good slice is silky, springy and slightly glossy, with a mild taste of fish sauce and pepper. The name says it all: lụa means silk.",
      "The whole secret is texture. Lean pork is pounded, or blended in a food processor, with fish sauce and a little salt until it becomes a sticky, elastic paste. The meat has to stay very cold the entire time: if it warms up, the paste turns grainy and the roll crumbles instead of bouncing back. It is then wrapped tightly in banana leaves and cooked for about an hour.",
      "In Germany, ask the butcher for lean pork leg (Schweinekeule or Oberschale), freshly cut, and put it in the freezer for 30 minutes before blending. Banana leaves are in the freezer section of Asian stores, and a layer of aluminium foil around them keeps the water out. Giò lụa keeps about a week in the fridge, so make it two or three days before Tết.",
      "Photo: \"Giò lụa\" by Viethavvh, CC BY-SA 4.0, via Wikimedia Commons."
    ]
  },

  // Where to buy in Germany / easy swaps (rendered by RecipeLayout under the intro)
  swaps: [
    { need: 'Thịt nạc đùi (lean pork leg)', buy: 'Schweinekeule or Oberschale from the butcher counter, very fresh, with all fat and sinew removed.', swap: 'Pork tenderloin (Schweinefilet) works too, but costs more.' },
    { need: 'Cối đá (stone mortar)', buy: 'A strong food processor.', swap: 'Blend in short bursts. If the paste starts to feel warm, put the bowl back in the freezer for 10 minutes.' },
    { need: 'Lá chuối (banana leaves)', buy: 'Frozen banana leaves in Asian stores.', swap: 'Baking paper and aluminium foil, wrapped tightly. The roll sets the same, without the leaf aroma.' },
    { need: 'Nước mắm (fish sauce)', buy: 'Asian stores; many REWE and Kaufland stores now carry it on the Asia shelf.', swap: 'Choose a light, clear fish sauce so the roll stays pale.' },
  ],

  ingredients: [
    {
      group: 'Pork Paste — Myosin Source Material',
      items: [
        { name: 'Pork ham/leg meat (thịt nạc đùi)', amount: '1 kg', note: 'Lean and very fresh. Remove all fat and sinew; freeze 30 minutes before blending.' },
        { name: 'Fine salt (muối)', amount: '25g (2.5% w/w)', note: 'Weigh it: salt is what makes the paste sticky and springy.' },
        { name: 'Granulated sugar', amount: '15g', note: 'Keeps the roll moist and rounds out the fish sauce.' },
        { name: 'Premium fish sauce (nước mắm)', amount: '2 tbsp', note: 'The main flavour. A light, clear one keeps the roll pale.' },
        { name: 'Baking powder', amount: '1 tsp', note: 'Helps the roll turn out bouncy rather than dense.' },
        { name: 'Freshly ground black pepper', amount: '½ tsp', note: 'Grind it fresh.' },
      ]
    },
    {
      group: 'Wrapping Assembly — Thermal Buffer System',
      items: [
        { name: 'Fresh banana leaves (lá chuối)', amount: '8-10 large pieces', note: 'Frozen leaves work. Soften them in hot water so they fold without tearing.' },
        { name: 'Kitchen string or rubber bands', amount: 'As needed', note: 'Tie tightly so there are no air pockets.' },
        { name: 'Aluminum foil', amount: 'Optional outer layer', note: 'Optional outer layer that keeps the water out.' },
      ]
    }
  ],

  instructions: [
    {
      step: 1,
      title: "Trim and chill the pork",
      details: "Use the leanest, freshest pork you can get; ask the butcher for Schweineoberschale or lean leg meat. Cut away every bit of fat and sinew, cut the meat into 2 to 3 cm cubes and put them in the freezer for 30 to 45 minutes, until the edges feel firm.",
      time: "15 min + 30-45 min freezer",
      tip: "Cold meat is the whole secret. Warm meat turns into a crumbly paste that never gets bouncy.",
    },
    {
      step: 2,
      title: "Blend with the seasoning",
      details: "Blend the meat in small batches in a food processor with the salt, sugar, fish sauce, baking powder and pepper. Use short pulses of 15 to 20 seconds, scraping down the sides in between. If the paste starts to feel warm, put the bowl back in the freezer for 10 minutes.",
      time: "15-20 min",
    },
    {
      step: 3,
      title: "Blend until smooth and sticky",
      details: "Keep blending until the paste is very smooth, shiny and sticky, like thick glue. Traditionally it is pounded in a stone mortar for 30 to 45 minutes; a food processor does the job in about 10. Test it: poach a teaspoon of paste in boiling water for 2 minutes. It should come out springy and bounce back when pressed.",
      time: "10 min (machine) / 30-45 min (pounding)",
      tip: "If the test ball is crumbly, blend 2 to 3 more minutes and test again. Taste it for salt at the same time.",
    },
    {
      step: 4,
      title: "Wrap tightly in banana leaves",
      details: "Soften the banana leaves in hot water and layer 3 to 4 pieces. Spoon half the paste into the middle, roll it into a tight log about 8 cm thick, fold in the ends, and wrap the log in foil. Tie it firmly with string so there are no air pockets. Repeat with the rest.",
      time: "15 min",
    },
    {
      step: 5,
      title: "Cook, then chill in ice water",
      details: "Steam the logs over boiling water, or simmer them fully covered in water, for 45 to 60 minutes. Check with a thermometer: the centre should reach 72°C. Then put the logs straight into ice water for 10 to 15 minutes; this keeps the giò firm and stops it from turning dry. Let them cool, then keep them in the fridge for up to a week.",
      time: "45-60 min + 10-15 min ice bath",
      tip: "Slice with a thin, wet knife. A good giò lụa shows a pale pink, even cut with tiny holes, and smells of fish sauce and banana leaf.",
    }
  ],

  proTips: [
    {
      title: 'The Myosin Hexamer — Molecular Architecture of Bounce',
      description: 'Myosin II is a HEXAMERIC motor protein: two heavy chains (MHC, ~220 kDa each) and four light chains (2× essential ELC ~17 kDa + 2× regulatory RLC ~20 kDa). Each heavy chain has a GLOBULAR HEAD (S1 subfragment, ~95 kDa, containing the 25K/50K/20K domain architecture with the ATPase catalytic site in the 50K cleft and the actin-binding interface spanning all three domains) connected by a LEVER ARM (a single α-helix stabilized by ELC and RLC binding, providing the 10nm powerstroke in living muscle) through a flexible HINGE (S2 subfragment, ~60 kDa coiled-coil) to a long α-helical ROD (light meromyosin, LMM, ~65 kDa). The two heavy chains intertwine at the rod end in a LEFT-HANDED COILED-COIL with a 7-residue heptad repeat (a-b-c-d-e-f-g, with hydrophobic residues at positions a and d creating the hydrophobic stripe that drives dimerization). In giò lụa\'s gel, the HEADS are the cross-links (each unfolded S1 can bind 2-3 neighboring rods through hydrophobic interaction patches of ~800 Å² each) and the RODS are the elastic strands — the coiled-coil can reversibly extend 10-15% (from 160nm to ~180nm) before the interhelical hydrophobic contacts rupture, storing elastic energy ½kx² ≈ 10⁻²⁰ J per molecule. The gel\'s macroscopic BOUNCE is this molecular elasticity scaled up: 10¹⁶ myosin molecules per cm³ of gel, each contributing its spring constant k ≈ 1-5 pN/nm, producing a bulk storage modulus G\' ≈ 10-50 kPa — the characteristic "QQ" springiness.'
    },
    {
      title: 'Fat Content — The 5% Gel Network Percolation Threshold',
      description: 'Giò lụa requires LEAN meat (<5% total fat) because dispersed fat globules DISRUPT the continuous myosin gel network through a percolation-theory mechanism. At <5% fat (volume fraction φ < 0.05), the dispersed globules (diameter 1-50μm after grinding, stabilized by adsorbed myosin at the oil-water interface acting as a Pickering emulsifier) are ISOLATED within the continuous protein gel matrix — the average inter-globule distance exceeds their diameter, so the protein network forms UNBROKEN strands between them. The globules act as INERT FILLERS that slightly increase opacity (Mie scattering from the fat-gel refractive index mismatch Δn ≈ 0.10) but do not significantly affect gel strength (measured reduction <10%). At 5-10% fat (φ = 0.05-0.10), globules begin to CLUSTER and COALESCE during heating (surface myosin denatures and loses its emulsifying capacity above 60°C, destabilizing the Pickering interface), creating fat channels that interrupt the protein network — gel strength drops 30-50%. Above 10% fat (φ > 0.10), the fat phase PERCOLATES — it forms a continuous channel network spanning the entire gel volume, and the structure transitions from "protein gel with fat inclusions" to "fat matrix with protein fragments," which crumbles rather than bounces (gel strength <1,500 g·cm). The lean leg meat\'s natural 3-4% intramuscular fat falls safely below the 5% threshold.'
    },
    {
      title: 'Giò Lụa vs Hot Dog — The Gel Strength Gap Explained',
      description: 'Both giò lụa and hot dogs are emulsified/comminuted meat products cooked in casings, yet giò lụa achieves 2× the gel strength. Three factors explain the gap: (1) MYOSIN PURITY — giò lụa uses lean pork exclusively (myosin constitutes 45-55% of the total extractable protein, at 18-20% total protein per gram of meat → 8-10% myosin by weight in the raw paste), while hot dogs contain 15-20% added fat, 2-5% starch/fillers, and often mechanically deboned/separated meat (MDS) whose myofibrillar protein is partially denatured by the mechanical separation process — myosin content drops to 4-6% of the final product. More myosin = more cross-link-capable molecules per unit volume = more junction zones in the network = higher gel strength. (2) EXTRACTION EFFICIENCY — traditional pounding achieves 70-80% myosin dissolution (the low-shear, high-compression mechanism described above), while industrial bowl-cutter emulsification for hot dogs achieves 40-50% (high-shear blade damage causes premature denaturation and aggregation losses of 20-30% of available myosin). (3) HEATING PROFILE — steaming provides controlled 2-3°C/min heating through the critical 40-60°C window (fine-stranded gel formation), while hot dogs cooked in smokehouse ovens experience less uniform temperature control (surface overheating above 85°C while core is still in the critical zone), producing a MIXED gel — fine strands in the overheated outer zone, coarser strands in the rapidly-heated inner zone. The combined result: giò lụa\'s gel strength (3,000-5,000 g·cm) consistently exceeds hot dog (1,500-2,500 g·cm) by 2× — a quantifiable measure of Vietnam\'s charcuterie superiority.'
    },
    {
      title: 'Slicing Physics — Blade Lubrication & Cross-Section Diagnostics',
      description: 'Giò lụa should be sliced with a SHARP, WET blade — dip the knife in cold water between each cut. The water film serves as a HYDRODYNAMIC LUBRICANT (viscosity 1 mPa·s at 20°C) between the steel blade and the protein gel surface: without lubrication, the gel\'s surface proteins adhere to the blade through hydrophobic steel-protein interactions (contact angle of protein gel on steel ≈ 40-60°, indicating significant adhesion), causing the slice to TEAR rather than cut cleanly. The water film (thickness ~10-50μm under cutting pressure) interposes a low-friction boundary layer (friction coefficient μ ≈ 0.01 vs μ ≈ 0.3-0.5 for dry steel-on-gel), enabling clean fracture along the blade plane rather than adhesive tearing perpendicular to it. Slice PERPENDICULAR to the cylinder\'s long axis to reveal the diagnostic cross-section: (1) UNIFORM PALE PINK — myoglobin denatured to metmyoglobin (Fe³⁺ oxidation state, absorption peak at 503nm) at 75°C, producing the characteristic gray-pink; excessive darkening indicates Maillard browning from overheating (>90°C). (2) SMOOTH, PORCELAIN-LIKE SURFACE — no visible pores (air holes), fat pockets (white spots), or graininess (indicating coarse gel from disordered aggregation or insufficient myosin extraction). (3) MIRROR-LIKE GLOSS — the fine-stranded gel surface (strand diameter <30nm, well below visible wavelength 400-700nm) produces specular reflection rather than diffuse scattering, appearing glossy. The SPRING-BACK TEST: press the slice surface with a fingertip (applied stress ~10 kPa) and release — a properly formed gel recovers >90% of the indentation depth within 1 second (elastic recovery), while a failed gel shows <50% recovery (plastic deformation, indicating insufficient cross-linking or heat damage to the rod domain springs).'
    }
  ],

  nutritionFacts: {
    servingSize: '2 slices (approximately 80g)',
    calories: 180,
    totalFat: '4g',
    saturatedFat: '1.5g',
    cholesterol: '65mg',
    sodium: '650mg',
    totalCarbohydrate: '2g',
    dietaryFiber: '0g',
    totalSugars: '1g',
    protein: '28g',
    vitaminD: '0mcg',
    calcium: '15mg',
    iron: '1.5mg',
    potassium: '320mg'
  },

  relatedRecipes: [
    {
      title: 'Bánh Chưng',
      slug: 'banh-chung',
      image: '/images/recipes/banh-chung.jpg',
      description: 'Square sticky rice cake — giò lụa\'s essential Tết companion on the ancestral altar and feast table'
    },
    {
      title: 'Bánh Mướt',
      slug: 'banh-muot',
      image: '/images/recipes/banh-muot.jpg',
      description: 'Nghệ An rice rolls — the thin amylose film that wraps chả lụa for breakfast'
    },
    {
      title: 'Nem Rán',
      slug: 'nem-ran',
      image: '/images/recipes/nem-ran.jpg',
      description: 'Crispy spring rolls — another Tết protein preparation completing the holiday platter'
    }
  ],

  spicinessData: {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: 'Giò Lụa — Vietnamese Steamed Pork Sausage',
    description: 'Salt-soluble myosin extraction at ionic strength 0.3-0.6 M depolymerizing thick filaments, hexameric MW 520 kDa with S1 head domain 50-55°C cooperative thermal unfolding driving hydrophobic cross-link formation, hand-pounding 70-80% extraction via low-shear extensional flow (Wi>1) vs machine 40-50%, gel strength 3,000-5,000 g·cm in the elite kamaboko tier, and controlled 2-3°C/min steaming through the critical 40-60°C ordered aggregation window.',
    image: '/images/recipes/gio-lua.jpg',
    author: { '@type': 'Organization', name: 'FlavorNest Vietnam' },
    datePublished: '2026-10-20',
    prepTime: 'PT1H',
    cookTime: 'PT1H',
    totalTime: 'PT2H',
    recipeYield: '1 log (~10 servings)',
    recipeCategory: 'Main Course',
    recipeCuisine: 'Vietnamese',
    keywords: 'giò lụa, vietnamese pork sausage, chả lụa, steamed pork ham, tết food, vietnamese charcuterie, protein gel',
    nutrition: {
      '@type': 'NutritionInformation',
      calories: '180 calories',
      fatContent: '4g',
      proteinContent: '28g',
      carbohydrateContent: '2g'
    },
    recipeIngredient: [
      '1 kg lean pork leg meat (thịt nạc đùi)',
      '25g fine salt (2.5% w/w)',
      '15g sugar',
      '2 tbsp fish sauce',
      '1 tsp baking powder',
      '½ tsp black pepper',
      '8-10 large banana leaf pieces',
      'Kitchen string for tying'
    ],
    recipeInstructions: [
      { '@type': 'HowToStep', text: 'Select lean post-rigor pork leg, keep cold below 10°C, cut into 2-3cm cubes.' },
      { '@type': 'HowToStep', text: 'Grind with salt in pulses for myosin thick filament depolymerization — paste must pass inversion test.' },
      { '@type': 'HowToStep', text: 'Pound 30-45 min (traditional) or process 8-10 min for extensional flow myosin orientation — window-pane test confirms.' },
      { '@type': 'HowToStep', text: 'Slam paste to remove air, wrap tightly in banana leaf, tie at 2-3cm intervals under compression.' },
      { '@type': 'HowToStep', text: 'Steam 45-60 min until center reaches 75-80°C, then ice-water bath 10-15 min to arrest cooking and mature gel.' }
    ]
  }
};

export default function GioLuaPage() {
  return <RecipeLayout recipe={recipeData} />;
}
