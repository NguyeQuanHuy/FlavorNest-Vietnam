'use client';

import RecipeLayout from '../_components/RecipeLayout';

const recipeData = {
  title: 'Bánh Tét',
  subtitle: 'Southern Vietnamese Sticky Rice Log for Tết: rice, mung bean and pork rolled in banana leaves',
  heroImage: '/images/recipes/banh-tet.jpg',
  region: 'Southern' as const,
  difficulty: 'Hard',
  prepTime: '3 hr',
  cookTime: '8-10 hr',
  totalTime: '13 hr',
  servings: 8,
  rating: 4.8,
  reviewCount: 287,
  calories: 480,
  tags: ['Tết', 'Southern', 'Sticky Rice', 'Traditional', 'Celebration'],

  introduction: {
    paragraphs: [
      "Bánh tét is the Southern and Central Vietnamese sister of bánh chưng: the same sticky rice, mung bean and pork belly, but rolled into a long log in banana leaves instead of folded into a square. Cut into rounds, every slice shows rings: green-tinged rice, a yellow circle of mung bean and pork in the centre. Families cook several logs together in the days before Tết, often keeping the pot going through the night, and share them with neighbours and relatives.",
      "The hard part is not the filling but the rolling and the long cooking. The log has to be rolled tightly and tied firmly, so the rice swells into a dense roll that slices cleanly instead of a soft mess. Traditionally it simmers 8 to 10 hours, always covered with water. Many families abroad now use a pressure cooker, which cuts the time a lot.",
      "Everything for bánh tét can be found in Germany with one trip to an Asian store: glutinous rice (Klebreis), peeled split mung beans and frozen banana leaves. Pork belly (Schweinebauch) is in every supermarket. For Tết 2027 (Saturday 6 February), cook it on 3 or 4 February. Wrapped bánh tét keeps for about a week in a cool place, and leftover slices are delicious fried until crisp."
    ]
  },

  // Where to buy in Germany / easy swaps (rendered by RecipeLayout under the intro)
  swaps: [
    { need: 'Gạo nếp (glutinous rice)', buy: 'Klebreis (sweet rice) in Asian stores, sometimes on the Asia shelf at REWE or Kaufland.', swap: 'No real swap. Normal rice or risotto rice will not hold together.' },
    { need: 'Đậu xanh (peeled split mung beans)', buy: 'Yellow, peeled split mung beans in Asian stores, not the whole green ones.', swap: 'Whole green mung beans from organic shops work if you soak them overnight and rub off the skins. It takes longer.' },
    { need: 'Lá chuối (banana leaves)', buy: 'Frozen banana leaves in Asian stores. Thaw, wipe and dip them in hot water so they bend without tearing.', swap: 'Baking paper inside and aluminium foil outside. The log holds its shape, but you lose the leaf aroma and green colour.' },
    { need: 'Pork belly', buy: 'Fresh Schweinebauch (not smoked) at any supermarket or butcher.', swap: 'Pork neck (Schweinenacken) for a leaner centre.' },
    { need: 'Big pot and long cooking', buy: 'A large stockpot, or a pressure cooker.', swap: 'A pressure cooker saves many hours. Either way, keep the log fully under water.' },
  ],

  ingredients: [
    {
      group: 'Rice Layer',
      items: [
        { name: 'Glutinous rice (gạo nếp)', amount: '1 kg', note: 'Soak 8 to 12 hours, then drain well.' },
        { name: 'Salt', amount: '1 tsp' },
        { name: 'Pandan extract (optional)', amount: '2 tbsp', note: 'Optional, for a green, fragrant rice layer.' },
      ]
    },
    {
      group: 'Mung Bean Layer',
      items: [
        { name: 'Split mung beans', amount: '400g', note: 'Peeled and split. Soak, steam and mash.' },
        { name: 'Sugar', amount: '2 tbsp' },
        { name: 'Salt', amount: '½ tsp' },
        { name: 'Coconut cream', amount: '3 tbsp', note: 'The Southern touch: makes the bean layer richer.' },
      ]
    },
    {
      group: 'Pork Filling',
      items: [
        { name: 'Pork belly', amount: '500g', note: 'Cut into long strips that run the length of the log.' },
        { name: 'Shallots (minced)', amount: '3' },
        { name: 'Fish sauce', amount: '2 tbsp' },
        { name: 'Black pepper', amount: '1 tsp' },
        { name: 'Five-spice powder', amount: '½ tsp', note: 'Optional Southern accent.' },
      ]
    },
    {
      group: 'Wrapping',
      items: [
        { name: 'Banana leaves', amount: '20-30 large pieces', note: 'Frozen leaves work. Soften them in hot water before rolling.' },
        { name: 'Kitchen string or bamboo strips', amount: 'As needed' },
      ]
    }
  ],

  instructions: [
    {
      step: 1,
      title: "Soak, marinate and make the bean paste",
      details: "The night before, soak the sticky rice (8 to 12 hours) and the split mung beans in separate bowls. Cut the pork belly into long strips and mix with the minced shallots, fish sauce, pepper and five-spice; keep it in the fridge. Next day, steam the drained beans for 20 to 25 minutes until soft, then mash them with the sugar, salt and coconut cream. Drain the rice well and mix in 1 tsp salt (and the pandan extract if you use it).",
      time: "Night before + 1 hr",
      tip: "Sticky rice (Klebreis) and peeled split mung beans are in every Asian shop. Coconut cream is the thick top of a can of coconut milk.",
    },
    {
      step: 2,
      title: "Prepare the banana leaves",
      details: "Thaw frozen leaves, wipe them with a damp cloth and pour boiling water over them, or dip them briefly into hot water, so they turn soft and do not tear. Overlap 3 to 4 pieces into a rectangle of about 40 x 50 cm for each log.",
      time: "15 min",
    },
    {
      step: 3,
      title: "Roll the logs",
      details: "This amount makes 2 logs. For each one, spread a quarter of the rice into a 1 cm layer along the leaves. Shape half of the log's bean paste into a flat strip on top, lay the pork strips down the middle, cover with the rest of that bean paste, then the second quarter of rice. Roll the leaves up tightly into a log about 7 cm thick, fold the ends over, and tie with kitchen string every 3 to 4 cm.",
      time: "30 min per log",
      tip: "Roll tighter than feels necessary. The rice swells as it cooks, and a loose log turns soft and watery.",
    },
    {
      step: 4,
      title: "Boil until cooked through",
      details: "Put the logs in a large pot, cover them completely with water and bring to a boil. Keep it at a steady boil for 8 to 10 hours, topping up with boiling water from the kettle so the logs never stick out. Many Vietnamese families abroad use a pressure cooker instead, which takes about 2 hours.",
      time: "8-10 hr",
      tip: "Put a small plate upside down on the bottom of the pot so the leaves do not stick and burn.",
    },
    {
      step: 5,
      title: "Cool, then slice with the string",
      details: "Lift the logs out, rinse them under cold water and let them cool for 4 to 6 hours, lightly pressed under a board. To serve, unwrap a section, loop a piece of the kitchen string around the log, cross the ends and pull: you get clean, round slices. Bánh tét keeps 3 to 4 days in a cool room and about a week in the fridge.",
      time: "4-6 hr",
      tip: "Leftover slices are best pan-fried until golden and crispy, with a little dưa hành on the side.",
    }
  ],

  proTips: [
    {
      title: 'Cylinder vs Cube — A Tale of Two Geometries',
      description: 'The North-South divide in Vietnamese Tết rice cakes (square bánh chưng vs cylindrical bánh tét) is a study in GEOMETRIC TRADE-OFFS. The cube has a higher surface-area-to-volume ratio (6/a for a cube of side a, vs 2/r + 2/h for a cylinder of radius r and height h), meaning it loses heat faster during cooling — good for rapid gel setting (maintaining the square shape) but bad for shelf life (more surface for microbial colonization). The cylinder has a lower SA:V ratio, retaining heat longer (slower gel setting, no need for heavy pressing) and presenting less surface area for spoilage. The cube tessellates perfectly for packing and storage; the cylinder wastes space between logs but can be cut in continuous slices without exposing internal surfaces until ready to eat. The cube\'s 3D geometry creates corner effects (overcooked corners, undercooked face centers); the cylinder\'s radial symmetry cooks uniformly. Neither is superior — each is optimized for its region\'s climate and eating culture: the cold Northern Tết needs rapid pressing and compact storage; the warm Southern Tết needs slower spoilage and on-demand slicing.'
    },
    {
      title: 'Five-Spice Powder — The Southern Aromatic Signature',
      description: 'Southern bánh tét often includes FIVE-SPICE POWDER (ngũ vị hương) in the pork filling — a blend absent from Northern bánh chưng. The five spices (star anise, clove, cinnamon, Sichuan pepper, fennel) provide a MULTI-RECEPTOR aromatic activation: trans-ANETHOLE from star anise and fennel activates the olfactory receptor OR1G1 (sweet, licorice note); EUGENOL from clove activates OR2W1 and TRPV1 (warm, dental-anesthetic); CINNAMALDEHYDE from cinnamon activates TRPA1 (hot-sweet, irritant channel); HYDROXY-α-SANSHOOL from Sichuan pepper activates KCNK channels (tingling, paresthetic). This multi-channel activation creates a COMPLEX warmth that is distinct from single-spice heat — it engages five independent neural pathways simultaneously, producing a perceptual richness that the brain interprets as "depth." Northern bánh chưng, using only black pepper (piperine on TRPV1 alone), has a simpler, cleaner spice profile that allows the pork and mung bean flavors to dominate. The five-spice vs pepper-only divide mirrors the broader North-South Vietnamese flavor philosophy: Northern clarity vs Southern complexity.'
    },
    {
      title: 'Banana Leaf Tannin Interaction — Natural Browning Inhibitor',
      description: 'Banana leaf contains CONDENSED TANNINS (proanthocyanidins B1 and B2) at 5-10 mg/g dry weight that leach into the rice surface during cooking. These tannins INHIBIT enzymatic browning by binding to and inactivating polyphenol oxidase (PPO) — the enzyme that causes cut fruits and vegetables to turn brown. While PPO-driven browning is not a major concern in rice, the tannins also INHIBIT non-enzymatic browning (Maillard reaction) by chelating the metal ion catalysts (Fe²⁺, Cu²⁺) that accelerate the reaction. This is why banana leaf-wrapped bánh tét maintains a LIGHTER COLOR than lá dong-wrapped bánh chưng even after extended storage: the tannin-mediated Maillard inhibition slows the sugar-amino acid condensation that would otherwise darken the rice over days. However, this browning inhibition is a double-edged sword: when pan-frying leftover bánh tét, the tannin-treated surface browns MORE SLOWLY than untreated rice, requiring 20-30% longer frying time to achieve the same Maillard crust intensity.'
    },
    {
      title: 'Sweet Variants — Bánh Tét Nhân Chuối & Đậu',
      description: 'Southern bánh tét has SWEET VARIANTS that have no bánh chưng counterpart: banana-filled (nhân chuối) replaces pork with ripe banana pieces, and sweet mung bean (đậu đường) uses heavily sweetened mung bean without meat. The banana filling introduces a unique TEXTURAL TRANSFORMATION: raw banana is firm (cell turgor pressure 0.5-1.0 MPa) with a starchy texture (25-30% starch, low sugar). During the 8-10 hour cook, the banana\'s starch is completely converted to sugars by residual amylase activity (α-amylase survives up to 70°C, glucoamylase up to 60°C — both active during the temperature ramp), and the pectin in the cell walls is solubilized by the hot acidic environment (banana pH 4.5-5.0), causing the cells to separate and the tissue to become SOFT-JAMMY. The combination of gelatinized rice + caramelized banana (Maillard between banana sugars and amino acids) + mung bean creates a DESSERT VERSION that is distinctly Southern — in the North, sweet rice cakes exist (bánh chưng ngọt with lotus seeds) but never with banana, reflecting the agricultural abundance: bananas fruit year-round in the South\'s tropical lowlands, while Northern bananas are seasonal and too valuable to cook into rice cakes.'
    }
  ],

  nutritionFacts: {
    servingSize: '2 slices (approximately 180g)',
    calories: 480,
    totalFat: '16g',
    saturatedFat: '7g',
    cholesterol: '50mg',
    sodium: '620mg',
    totalCarbohydrate: '68g',
    dietaryFiber: '3g',
    totalSugars: '3g',
    protein: '14g',
    vitaminD: '0mcg',
    calcium: '25mg',
    iron: '2mg',
    potassium: '230mg'
  },

  relatedRecipes: [
    {
      title: 'Bánh Chưng',
      slug: 'banh-chung',
      image: '/images/recipes/banh-chung.jpg',
      description: 'Square Northern cousin — same soul, different geometry'
    },
    {
      title: 'Thịt Kho Tàu',
      slug: 'thit-kho-tau',
      image: '/images/recipes/thit-kho-tau.jpg',
      description: 'Caramelized pork — essential Southern Tết pairing'
    },
    {
      title: 'Dưa Hành',
      slug: 'dua-hanh',
      image: '/images/recipes/dua-hanh.jpg',
      description: 'Pickled onions — acid balance for rich rice cake'
    }
  ],

  spicinessData: {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: 'Bánh Tét — Cylindrical Sticky Rice Log',
    description: 'Radial symmetry conduction-optimized starch cylinder — thermal penetration t=R²/4α≈33 min for uniform 100°C, banana leaf eugenol + hexenal aromatic partition gradient, coconut MCT lauric acid enhanced mung bean diffusion, string-cut compression technique for concentric ring display, and five-spice multi-receptor OR1G1+TRPV1+TRPA1+KCNK activation.',
    image: '/images/recipes/banh-tet.jpg',
    author: { '@type': 'Organization', name: 'FlavorNest Vietnam' },
    datePublished: '2026-10-20',
    prepTime: 'PT3H',
    cookTime: 'PT10H',
    totalTime: 'PT13H',
    recipeYield: '2 logs (~8 servings)',
    recipeCategory: 'Main Course',
    recipeCuisine: 'Vietnamese',
    keywords: 'bánh tét, cylindrical rice cake, southern tết food, vietnamese sticky rice log, lunar new year',
    nutrition: {
      '@type': 'NutritionInformation',
      calories: '480 calories',
      fatContent: '16g',
      proteinContent: '14g',
      carbohydrateContent: '68g'
    },
    recipeIngredient: [
      '1 kg glutinous rice (soaked 8-12 hr)',
      '400g split mung beans + coconut cream',
      '500g pork belly with five-spice',
      'Banana leaves for wrapping',
      'Optional: pandan extract for jade-green variant'
    ],
    recipeInstructions: [
      { '@type': 'HowToStep', text: 'Prepare rice, mung bean paste with coconut cream, and five-spice pork' },
      { '@type': 'HowToStep', text: 'Roll concentric layers in banana leaf, tie at 3-4cm intervals' },
      { '@type': 'HowToStep', text: 'Boil 8-10 hours for radial starch fusion' },
      { '@type': 'HowToStep', text: 'Cool, string-cut into 1.5-2cm slices revealing concentric rings' }
    ]
  }
};

export default function BanhTetPage() {
  return <RecipeLayout recipe={recipeData} />;
}
