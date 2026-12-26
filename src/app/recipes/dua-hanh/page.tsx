'use client';

import RecipeLayout from '../_components/RecipeLayout';

const recipeData = {
  title: 'Dưa Hành',
  subtitle: 'Vietnamese Pickled Shallots for Tết: crunchy, sour, and made with only salt, water and a week of patience',
  heroImage: '/images/recipes/dua-hanh.jpg',
  region: 'Northern' as const,
  difficulty: 'Easy',
  prepTime: '30 min',
  cookTime: '0 min (fermentation: 5-7 days)',
  totalTime: '5-7 days',
  servings: 20,
  rating: 4.6,
  reviewCount: 198,
  calories: 15,
  tags: ['Tết', 'Northern', 'Fermented', 'Vegetarian', 'Condiment', 'Probiotic'],

  introduction: {
    paragraphs: [
      "Dưa hành is the small jar of sour, crunchy pickled shallots that sits on every Northern Vietnamese Tết table. It is less a side dish than a counterweight: a bite of dưa hành after a slice of fatty thịt đông, bánh chưng or thịt kho cuts the richness and gets you ready for the next bite. There is even an old Tết couplet about it, \"Thịt mỡ, dưa hành, câu đối đỏ\": fatty pork, pickled shallots and red couplets, the three things that make it feel like Tết.",
      "The method is simple lacto-fermentation, the same idea as sauerkraut. Peeled shallots go into a 5% salt brine and stay completely under the liquid. Within a few days, natural lactic acid bacteria turn the shallots' own sugar into acid: the brine goes cloudy, small bubbles rise, and the shallots turn sour while staying crisp. No vinegar is needed. After 5 to 7 days at room temperature they are fully sour, and the jar keeps for weeks in the fridge.",
      "The good news if you live in Europe: everything you need is in an ordinary supermarket. Small shallots (Schalotten) from REWE, Lidl or Aldi work perfectly, salt without iodine is in every spice aisle, and a clip-top glass jar does the job of a clay crock. Start the jar 7 to 10 days before Tết. For Tết 2027 (Saturday 6 February), that means around 27 to 30 January."
    ]
  },

  // Where to buy in Germany / easy swaps (rendered by RecipeLayout under the intro)
  swaps: [
    { need: 'Hành củ (small shallots)', buy: 'Schalotten in net bags at REWE, Lidl, Aldi or Edeka. Pick the smallest, firmest ones.', swap: 'Small pearl onions (Perlzwiebeln), or quartered red onions. Red onions turn softer and colour the brine pink.' },
    { need: 'Coarse sea salt', buy: 'Salt without iodine (Salz ohne Jod, Steinsalz or Meersalz) in the spice aisle.', swap: 'Any salt without iodine or anti-caking agents. Weigh it: 50 g per litre of water.' },
    { need: 'Nước tro (wood ash water)', buy: 'Not sold in supermarkets.', swap: 'Skip it. Very fresh, firm shallots kept under the brine stay crunchy without it.' },
    { need: 'Vại sành (clay crock)', buy: 'A 1 to 2 L clip-top or WECK glass jar from the supermarket, dm or Rossmann.', swap: 'A small zip bag filled with brine makes a good weight to keep the shallots under.' },
    { need: 'Rice wash water (optional)', buy: 'The water from rinsing rice a second time. Any supermarket rice works.', swap: 'Leave it out. The fermentation starts on its own, about a day later.' },
  ],

  ingredients: [
    {
      group: 'Onion Substrate',
      items: [
        { name: 'Pearl onions or shallots (hành củ)', amount: '1 kg', note: 'Small, firm shallots. Peel them but keep the root end so they hold together.' },
        { name: 'Wood ash or slaked lime (nước tro)', amount: '2 tbsp in 1L water', note: 'Optional, for extra crunch. Rinse the shallots well after soaking. Skip it if you cannot find it.' },
      ]
    },
    {
      group: 'Fermentation Brine',
      items: [
        { name: 'Coarse sea salt (muối hạt)', amount: '50g per liter water (5% w/v)', note: '5% brine, so weigh it. Use salt without iodine.' },
        { name: 'Warm water (35-40°C)', amount: '1 liter', note: 'Warm water dissolves the salt faster. Let it cool completely before pouring it over the shallots.' },
        { name: 'Granulated sugar', amount: '2 tbsp', note: 'Gives the bacteria a quick start, so the shallots turn sour sooner.' },
        { name: 'Rice wash water (nước vo gạo)', amount: '200ml (optional)', note: 'Optional. The second rinse of rice carries natural bacteria that kick-start the fermentation.' },
      ]
    },
    {
      group: 'Equipment',
      items: [
        { name: 'Glass jar or ceramic crock (vại sành)', amount: '2-3 liter capacity', note: 'Glass or ceramic only. Metal can discolour the shallots.' },
        { name: 'Fermentation weight or plate', amount: '1 piece', note: 'Keeps every shallot under the brine. Anything above the liquid can go mouldy.' },
      ]
    }
  ],

  instructions: [
    {
      step: 1,
      title: "Peel the shallots",
      details: "Cut off the green tops and trim the root, but leave the root end on so each shallot holds together. Peel off the papery skins. For extra crunch, soak the peeled shallots for 2 to 4 hours in 1 litre water with 2 tbsp slaked lime or wood-ash water, then rinse them very well.",
      time: "15 min + optional 2-4 hr soak",
      tip: "Cover the shallots with warm water for 10 minutes before peeling. The skins slip off, and your eyes water less.",
    },
    {
      step: 2,
      title: "Make the brine",
      details: "Dissolve 50 g salt and 2 tbsp sugar in 1 litre warm water. Let it cool completely to room temperature. If you like, add 200 ml water from the second rinse of your rice; it helps the pickle turn sour sooner.",
      time: "10 min",
      tip: "Weigh the salt, do not guess. Use salt without iodine (Meersalz or Kochsalz ohne Jod), as iodine can slow the fermentation.",
    },
    {
      step: 3,
      title: "Pack the jar",
      details: "Rinse a glass jar with boiling water. Pack the shallots in tightly, then pour in the cooled brine until it covers them by 2 to 3 cm. Weigh them down with a small plate or a zip bag filled with water, so nothing floats above the brine. Close the lid loosely.",
      time: "5 min",
    },
    {
      step: 4,
      title: "Let it turn sour",
      details: "Leave the jar at room temperature, out of the sun. After 2 to 3 days the brine turns cloudy and you will see small bubbles: that is normal, it means the fermentation is working. Start tasting on day 4. It is ready when the shallots are pleasantly sour, crunchy and turn from white to ivory.",
      time: "5-7 days",
      tip: "A heated German flat in winter (about 19-20°C) usually needs the full 7 days. A thin white film on top can be skimmed off; pink or black mould or a rotten smell means throw it away.",
    },
    {
      step: 5,
      title: "Chill and serve",
      details: "Move the jar to the fridge to stop it getting more sour. Keep the shallots under the brine and always use a clean spoon. Serve a small bowl next to rich Tết dishes like thịt kho, bánh chưng or giò lụa: the sour crunch cuts through the fat.",
      time: "Ongoing",
    }
  ],

  proTips: [
    {
      title: 'The Allium Fructooligosaccharide (FOS) — Prebiotic Substrate for LAB',
      description: 'Onions contain 2-8% dry weight of FRUCTOOLIGOSACCHARIDES (FOS) — short-chain fructose polymers (degree of polymerization DP 3-10) linked by β(2→1) glycosidic bonds to a terminal glucose unit. These FOS are the secret to dưa hành\'s particularly robust fermentation compared to other pickled vegetables: while most plant substrates provide only simple sugars (glucose, fructose, sucrose — fermented within 24-48 hours), FOS provides a SLOW-RELEASE sugar source. LAB express cell-wall-associated β-fructofuranosidase (EC 3.2.1.26) that cleaves FOS chains from the non-reducing end, releasing one fructose molecule per hydrolysis event — but the enzyme\'s Km for FOS (≈5-15 mM) is higher than for sucrose (≈2-5 mM), so FOS hydrolysis proceeds MORE SLOWLY than sucrose fermentation. The result: fructose is released gradually over the entire 5-7 day fermentation period, maintaining continuous LAB metabolic activity and lactic acid production even after the simple sugars are exhausted (typically by Day 2). This sustained fermentation produces a more UNIFORMLY ACIDIFIED product (pH gradient from surface to center <0.3 pH units at Day 7, vs >0.5 for simple-sugar-only substrates) and a MORE COMPLEX flavor profile (the extended Leuconostoc Phase 1 in particular benefits from FOS-derived fructose, producing more diacetyl and acetoin). After fermentation, any undigested FOS in the pickled onion acts as a PREBIOTIC in the consumer\'s gut — the same β(2→1) linkage that LAB slowly hydrolyze is completely resistant to human digestive enzymes (which can only cleave α-glycosidic bonds), so the intact FOS reaches the colon where it selectively feeds Bifidobacterium and Lactobacillus populations. Dưa hành is thus a SYNBIOTIC food: it delivers BOTH probiotics (live LAB) AND prebiotics (residual FOS) in a single bite.'
    },
    {
      title: 'The Tết Pairing Logic — Acid-Fat Counterbalance System',
      description: 'Dưa hành is NEVER eaten alone during Tết — it is the ACID COUNTERBALANCE to the feast\'s fat-heavy dishes, and this pairing is not tradition for tradition\'s sake but a PHYSIOLOGICALLY OPTIMIZED digestive strategy. The Tết table centers on: bánh chưng (520 kcal/serving, 15-20% fat from pork belly and mung bean lipids), thịt kho tàu (450 kcal, 25-30% fat from braised pork belly), giò lụa (180 kcal, lean but dense protein requiring robust gastric proteolysis), and nem rán (300 kcal, deep-fried). Dưa hành\'s lactic acid (1-2% w/v at pH 3.5) serves three digestive functions upon consumption: (1) GASTRIC pH REDUCTION — the ingested acid (10-20 mEq H⁺ per 50g serving) supplements the stomach\'s own HCl production, lowering gastric pH from the post-meal buffered value of 3.0-4.0 (food proteins buffer stomach acid via their amino and carboxylate groups) to 2.0-2.5, which is the pH optimum for PEPSIN (the primary gastric protease, with maximum proteolytic activity at pH 1.5-2.5 and complete inactivation above pH 6.5). This accelerates protein digestion of the dense giò lụa and meat dishes. (2) BILE ACID STIMULUS — the acid bolus reaching the duodenum triggers CHOLECYSTOKININ (CCK) release from I-cells in the duodenal and jejunal mucosa, stimulating gallbladder contraction and bile acid secretion (bile acids are the EMULSIFIERS that solubilize the dietary fat from bánh chưng and thịt kho tàu into mixed micelles of 4-8nm diameter, accessible to pancreatic lipase). (3) PALATE REFRESHMENT — the tartness of lactic acid (sourness intensity ~1.5× that of acetic acid at equal molarity) stimulates salivary flow (sour taste is the strongest gustatory stimulus for parotid salivary secretion, at 2-3× the flow rate induced by sweet or salty stimuli), which mechanically clears the palate of residual fat film between bites, resetting the taste receptors for the next mouthful. This is empirical digestive optimization — the Tết menu is a complete ENZYMATIC SUPPORT SYSTEM disguised as a feast.'
    },
    {
      title: 'Troubleshooting — Soft, Slimy, or Off-Flavor Dưa Hành',
      description: 'SOFTENING: the onions lose their crunch and become mushy. Cause: insufficient Ca²⁺ pre-treatment (pectin not cross-linked), excessive fermentation temperature (>30°C accelerates pectinolytic enzyme activity from LAB cell-surface pectinases), or too low salt concentration (<3%, allowing pectinolytic Enterobacteriaceae to grow in the first 48 hours before LAB acid production eliminates them). Fix: ensure 2-4 hour Ca(OH)₂ soak, maintain 20-25°C during fermentation, and verify salt at 5% w/v. SLIMINESS: a viscous, ropy texture in the brine. Cause: DEXTRAN production — Leuconostoc mesenteroides (the Phase 1 heterofermentative pioneer) produces dextran, a high-molecular-weight α(1→6)-linked glucan polymer, from sucrose via the dextransucrase enzyme. When sucrose concentration is high (>2% w/v in the brine, possible if too much sugar was added), dextran accumulates as a viscous, slimy EXOPOLYSACCHARIDE that makes the brine unappealingly ropy. Fix: reduce added sugar, or skim the slimy brine off and replace with fresh 5% salt solution — the sliminess is aesthetic only and not harmful, as Leuconostoc is a food-grade organism. OFF-FLAVORS: rotten egg (H₂S), putrid (cadaverine, putrescine), or fecal (skatole, indole). Cause: CONTAMINATION by non-LAB organisms, usually Enterobacteriaceae or Clostridium species that metabolize amino acids via DECARBOXYLATION (histidine → histamine, lysine → cadaverine, ornithine → putrescine) and DESULFURATION (cysteine → H₂S via cysteine desulfhydrase). This indicates a FAILED fermentation — insufficient salt, pH did not drop fast enough, or anaerobic conditions were not maintained (surface exposure allowed aerobic competitors to consume the sugar before LAB could acidify). Fix: discard and restart with stricter salt concentration (5%), ensure complete submersion, and optionally add rice wash water as a LAB starter inoculum to accelerate the initial pH drop below 4.5 within 48 hours.'
    },
    {
      title: 'Hành vs Kiệu — Two Allium Fermentation Traditions',
      description: 'While dưa hành uses pearl onions (Allium cepa var. aggregatum), the Tết table in Central and Southern Vietnam often features DƯA KIỆU — fermented Chinese chives/rakkyo (Allium chinense). The two Allium species differ in their fermentation chemistry: ONION (hành) is rich in DIPROPYL DISULFIDE and propanethial S-oxide (the lacrymatory compound), producing a sharp, sulfurous, complex flavor after fermentation. RAKKYO (kiệu) is rich in DIALLYL DISULFIDE and methyl allyl trisulfide (the same organosulfur compounds found in garlic), producing a milder, more garlicky, sweeter flavor. The FOS content also differs: onion 2-8% vs rakkyo 10-20% dry weight — rakkyo has among the highest FOS concentrations of any food plant, making it a superior PREBIOTIC substrate. The higher FOS in rakkyo means its fermentation proceeds more slowly (more slow-release substrate, less initial simple sugar), producing a subtler acid profile over 7-14 days vs onion\'s 5-7 days. The texture also differs: rakkyo\'s smaller bulb size (1-2cm vs onion\'s 2-4cm) and thinner cell walls produce a more delicate crunch, while onion\'s thicker tissue provides a satisfying snap. The choice between hành and kiệu maps onto the North-South culinary divide: Northern Tết tables feature the sharper, more pungent dưa hành (matching the region\'s preference for bold, assertive flavors with minimal sweetness), while Southern tables favor the milder, sweeter dưa kiệu (consonant with the South\'s sweeter palate and coconut-rich cuisine). Both are valid solutions to the same engineering problem — Allium preservation through LAB fermentation — optimized for different regional flavor preferences.'
    }
  ],

  nutritionFacts: {
    servingSize: '50g (approximately 5-6 pickled onions)',
    calories: 15,
    totalFat: '0g',
    saturatedFat: '0g',
    cholesterol: '0mg',
    sodium: '480mg',
    totalCarbohydrate: '3g',
    dietaryFiber: '1g',
    totalSugars: '1g',
    protein: '0.5g',
    vitaminD: '0mcg',
    calcium: '25mg',
    iron: '0.3mg',
    potassium: '60mg'
  },

  relatedRecipes: [
    {
      title: 'Bánh Chưng',
      slug: 'banh-chung',
      image: '/images/recipes/banh-chung.jpg',
      description: 'Square sticky rice cake — dưa hành\'s essential fatty counterpart on the Tết altar'
    },
    {
      title: 'Thịt Kho Tàu',
      slug: 'thit-kho-tau',
      image: '/images/recipes/thit-kho-tau.jpg',
      description: 'Caramelized pork belly — the fat-heavy braise that needs acid counterbalance'
    },
    {
      title: 'Giò Lụa',
      slug: 'gio-lua',
      image: '/images/recipes/gio-lua.jpg',
      description: 'Pork sausage — the dense protein gel enhanced by dưa hành\'s gastric pH reduction'
    }
  ],

  spicinessData: {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: 'Dưa Hành — Vietnamese Pickled Pearl Onions',
    description: 'Lactic acid fermentation triple-gate preservation: NaCl 5% halotolerance selection, Leuconostoc→Lactobacillus pH 6.5→3.2 microbial succession, and anaerobic CO₂ blanket oxygen exclusion. Ca(OH)₂ egg-box pectin cross-linking for crunch retention. Allium FOS 2-8% slow-release prebiotic substrate. Synbiotic food delivering 10⁸-10⁹ CFU/mL live L. plantarum probiotics plus residual FOS prebiotics.',
    image: '/images/recipes/dua-hanh.jpg',
    author: { '@type': 'Organization', name: 'FlavorNest Vietnam' },
    datePublished: '2026-10-20',
    prepTime: 'PT30M',
    cookTime: 'P7D',
    totalTime: 'P7D',
    recipeYield: '~20 servings',
    recipeCategory: 'Condiment',
    recipeCuisine: 'Vietnamese',
    keywords: 'dưa hành, vietnamese pickled onions, fermented onions, tết condiment, lacto-fermented, probiotic pickle',
    nutrition: {
      '@type': 'NutritionInformation',
      calories: '15 calories',
      fatContent: '0g',
      proteinContent: '0.5g',
      carbohydrateContent: '3g',
      sodiumContent: '480mg'
    },
    recipeIngredient: [
      '1 kg pearl onions or shallots',
      '50g coarse sea salt per liter water (5% w/v)',
      '2 tbsp slaked lime or wood ash in 1L water (Ca²⁺ pre-soak)',
      '2 tbsp sugar',
      '200ml rice wash water (optional LAB inoculum)',
      'Fermentation weight and glass jar'
    ],
    recipeInstructions: [
      { '@type': 'HowToStep', text: 'Peel onions, soak 2-4 hours in Ca(OH)₂ solution for pectin egg-box cross-linking, rinse thoroughly.' },
      { '@type': 'HowToStep', text: 'Dissolve 5% NaCl + sugar in warm water, cool to room temperature, optionally add rice wash water as LAB inoculum.' },
      { '@type': 'HowToStep', text: 'Pack onions tightly in glass jar, cover with brine ensuring 2-3cm submersion, weight down, cover loosely.' },
      { '@type': 'HowToStep', text: 'Ferment 5-7 days at 20-28°C, monitoring Leuconostoc→Lactobacillus succession until pH reaches 3.2-3.5.' },
      { '@type': 'HowToStep', text: 'Transfer to refrigerator for flavor maturation — ethyl lactate esterification and sulfur compound transformation over 2-4 weeks.' }
    ]
  }
};

export default function DuaHanhPage() {
  return <RecipeLayout recipe={recipeData} />;
}
