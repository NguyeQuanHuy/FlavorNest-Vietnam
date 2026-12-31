// ─────────────────────────────────────────────────────────────────────────────
//  "Where to buy in Germany": German names, shop type and swaps for common
//  Vietnamese ingredients. Matched against ingredient names on every recipe page.
//  Shop types: Supermarkt (REWE, EDEKA, Kaufland, Lidl, Aldi), Asia-Markt, Metzgerei (butcher).
//  Keep entries short and practical; order matters (first match wins).
// ─────────────────────────────────────────────────────────────────────────────

export type Shop = 'Supermarkt' | 'Asia-Markt' | 'Metzgerei' | 'Fischtheke'

export type GermanIngredient = {
    id: string
    /** lower-case English / Vietnamese words to look for in the ingredient name */
    match: RegExp
    de: string
    shop: Shop
    swap?: string
}

export const GERMANY_INGREDIENTS: GermanIngredient[] = [
    { id: 'fish-sauce', match: /fish sauce|nước mắm|nuoc mam/, de: 'Fischsauce', shop: 'Asia-Markt', swap: 'Some large supermarkets stock it in the Asia aisle. No good substitute: buy one bottle.' },
    { id: 'shrimp-paste', match: /shrimp paste|mắm tôm|mam tom|mắm ruốc/, de: 'Garnelenpaste', shop: 'Asia-Markt' },
    { id: 'rice-paper', match: /rice paper|bánh tráng|banh trang/, de: 'Reispapier', shop: 'Asia-Markt', swap: 'Often in the Asia aisle of large supermarkets.' },
    { id: 'rice-vermicelli', match: /vermicelli|rice noodle|bún\b|\bbun noodle/, de: 'Reisnudeln (dünn)', shop: 'Supermarkt', swap: 'Asia aisle; Asia-Markt has more sizes.' },
    { id: 'pho-noodles', match: /pho noodle|bánh phở|flat rice noodle|rice stick/, de: 'Reisbandnudeln', shop: 'Supermarkt', swap: 'Asia aisle; fresh ones in the Asia-Markt fridge.' },
    { id: 'glass-noodles', match: /glass noodle|cellophane|bean thread|miến|mien/, de: 'Glasnudeln', shop: 'Supermarkt' },
    { id: 'glutinous-rice', match: /glutinous rice|sticky rice|gạo nếp|gao nep/, de: 'Klebreis', shop: 'Asia-Markt', swap: 'Some supermarkets sell Klebreis. Sushi rice is not the same.' },
    { id: 'jasmine-rice', match: /jasmine rice|\brice\b(?! (paper|noodle|flour|vinegar|wine))/, de: 'Jasminreis', shop: 'Supermarkt' },
    { id: 'rice-flour', match: /rice flour|bột gạo/, de: 'Reismehl', shop: 'Asia-Markt', swap: 'Bio-Reismehl in some supermarkets and Reformhäuser; texture can differ.' },
    { id: 'tapioca-starch', match: /tapioca starch|tapioca flour|bột năng/, de: 'Tapiokastärke', shop: 'Asia-Markt', swap: 'Speisestärke (corn starch) for thickening.' },
    { id: 'lemongrass', match: /lemongrass|\bsả\b/, de: 'Zitronengras', shop: 'Supermarkt', swap: 'Frozen, chopped in the Asia-Markt; or lime zest.' },
    { id: 'galangal', match: /galangal|riềng/, de: 'Galgant', shop: 'Asia-Markt', swap: 'Fresh ginger with a little lime zest.' },
    { id: 'ginger', match: /ginger|gừng/, de: 'Ingwer', shop: 'Supermarkt' },
    { id: 'shallot', match: /shallot|hành tím/, de: 'Schalotten', shop: 'Supermarkt' },
    { id: 'fried-shallot', match: /fried shallot|hành phi/, de: 'Röstzwiebeln', shop: 'Supermarkt' },
    { id: 'spring-onion', match: /spring onion|scallion|green onion|hành lá/, de: 'Frühlingszwiebeln', shop: 'Supermarkt' },
    { id: 'coriander', match: /coriander|cilantro|ngò\b|rau mùi/, de: 'Koriander', shop: 'Supermarkt' },
    { id: 'mint', match: /\bmint\b|húng lủi|rau thơm/, de: 'Minze', shop: 'Supermarkt' },
    { id: 'thai-basil', match: /thai basil|húng quế/, de: 'Thai-Basilikum', shop: 'Asia-Markt', swap: 'Normal basil with a few mint leaves.' },
    { id: 'perilla', match: /perilla|tía tô/, de: 'Shiso / Perilla', shop: 'Asia-Markt', swap: 'Mint and basil.' },
    { id: 'rau-ram', match: /vietnamese coriander|rau răm|laksa/, de: 'Rau Răm (Vietnamesischer Koriander)', shop: 'Asia-Markt', swap: 'Coriander with a little mint.' },
    { id: 'bean-sprouts', match: /bean sprout|giá\b/, de: 'Mungbohnensprossen', shop: 'Supermarkt' },
    { id: 'daikon', match: /daikon|white radish|củ cải/, de: 'Rettich', shop: 'Supermarkt' },
    { id: 'kohlrabi', match: /kohlrabi|su hào/, de: 'Kohlrabi', shop: 'Supermarkt' },
    { id: 'lime', match: /\blime\b|chanh\b/, de: 'Limetten', shop: 'Supermarkt', swap: 'Lemon in a pinch, but flatter and more sour.' },
    { id: 'chili', match: /chil(l)?i|\bớt\b/, de: 'Chilischoten', shop: 'Supermarkt', swap: 'Bird’s eye chillies in the Asia-Markt are hotter.' },
    { id: 'star-anise', match: /star anise|hoa hồi/, de: 'Sternanis', shop: 'Supermarkt' },
    { id: 'cinnamon', match: /cinnamon|quế/, de: 'Zimtstange', shop: 'Supermarkt' },
    { id: 'black-cardamom', match: /black cardamom|thảo quả/, de: 'Schwarzer Kardamom', shop: 'Asia-Markt', swap: 'Leave out and add a little more cinnamon.' },
    { id: 'rock-sugar', match: /rock sugar|đường phèn/, de: 'Kandiszucker', shop: 'Supermarkt' },
    { id: 'palm-sugar', match: /palm sugar|đường thốt nốt/, de: 'Palmzucker', shop: 'Asia-Markt', swap: 'Brown sugar.' },
    { id: 'coconut-milk', match: /coconut milk|coconut cream|nước cốt dừa/, de: 'Kokosmilch', shop: 'Supermarkt' },
    { id: 'coconut-water', match: /coconut water|nước dừa/, de: 'Kokoswasser', shop: 'Supermarkt' },
    { id: 'condensed-milk', match: /condensed milk|sữa đặc/, de: 'Gezuckerte Kondensmilch (Milchmädchen)', shop: 'Supermarkt', swap: 'Not "Kondensmilch" without sugar: that is evaporated milk.' },
    { id: 'hoisin', match: /hoisin/, de: 'Hoisinsauce', shop: 'Supermarkt' },
    { id: 'oyster-sauce', match: /oyster sauce|dầu hào/, de: 'Austernsauce', shop: 'Supermarkt' },
    { id: 'soy-sauce', match: /soy sauce|nước tương|xì dầu/, de: 'Sojasauce', shop: 'Supermarkt' },
    { id: 'tofu', match: /tofu|đậu phụ|đậu hũ/, de: 'Tofu (natur)', shop: 'Supermarkt' },
    { id: 'peanuts', match: /peanut|đậu phộng|lạc\b/, de: 'Erdnüsse (geröstet, ungesalzen)', shop: 'Supermarkt' },
    { id: 'mung-bean', match: /mung bean|đậu xanh/, de: 'Mungbohnen (geschält)', shop: 'Asia-Markt', swap: 'Gelbe Schälerbsen (yellow split peas) work for fillings.' },
    { id: 'wood-ear', match: /wood ear|mộc nhĩ|nấm mèo/, de: 'Mu-Err-Pilze', shop: 'Asia-Markt', swap: 'Brown mushrooms (Champignons), chopped.' },
    { id: 'shiitake', match: /shiitake|nấm hương/, de: 'Shiitake (getrocknet)', shop: 'Supermarkt' },
    { id: 'banana-leaf', match: /banana lea|lá chuối/, de: 'Bananenblätter (TK)', shop: 'Asia-Markt', swap: 'Baking paper plus foil.' },
    { id: 'pandan', match: /pandan|lá dứa/, de: 'Pandanblätter / Pandan-Extrakt', shop: 'Asia-Markt', swap: 'A drop of vanilla changes the taste but works in desserts.' },
    { id: 'pork-belly', match: /pork belly|ba chỉ|ba rọi/, de: 'Schweinebauch (mit Schwarte)', shop: 'Metzgerei', swap: 'Supermarket meat counter; ask for skin on.' },
    { id: 'pork-shoulder', match: /pork shoulder|pork neck|nạc vai/, de: 'Schweinenacken / Schweineschulter', shop: 'Supermarkt' },
    { id: 'minced-pork', match: /minced pork|ground pork|thịt heo xay|thịt băm/, de: 'Schweinehack (nicht gemischtes Hack)', shop: 'Supermarkt' },
    { id: 'pork-ribs', match: /pork rib|sườn/, de: 'Schweinerippchen / Spareribs', shop: 'Supermarkt' },
    { id: 'beef-bones', match: /beef bone|marrow bone|xương bò|xương ống/, de: 'Rinderknochen / Markknochen', shop: 'Metzgerei', swap: 'Ask at the meat counter; often cheap or free.' },
    { id: 'beef-brisket', match: /brisket|gầu bò/, de: 'Rinderbrust', shop: 'Metzgerei' },
    { id: 'beef-shank', match: /shank|bắp bò/, de: 'Beinscheibe / Wade', shop: 'Metzgerei' },
    { id: 'beef-steak', match: /sirloin|rump|eye of round|flank|beef tenderloin|thăn bò/, de: 'Rinderhüfte / Roastbeef', shop: 'Supermarkt' },
    { id: 'chicken-whole', match: /whole chicken|gà ta|boiling hen/, de: 'Suppenhuhn / ganzes Hähnchen', shop: 'Supermarkt' },
    { id: 'chicken-thigh', match: /chicken thigh|đùi gà/, de: 'Hähnchenschenkel (ohne Knochen)', shop: 'Supermarkt' },
    { id: 'duck', match: /\bduck\b(?! egg)|\bvịt\b/, de: 'Ente / Entenbrust', shop: 'Supermarkt', swap: 'Frozen whole ducks at Lidl/Aldi, mostly in winter.' },
    { id: 'duck-egg', match: /duck egg|trứng vịt/, de: 'Enteneier', shop: 'Asia-Markt', swap: 'Large hen eggs (Größe L).' },
    { id: 'prawns', match: /prawn|shrimp(?! paste)|\btôm\b/, de: 'Garnelen (TK, roh)', shop: 'Supermarkt' },
    { id: 'squid', match: /squid|mực/, de: 'Tintenfisch / Kalmar (TK)', shop: 'Fischtheke' },
    { id: 'catfish', match: /catfish|basa|pangasius|cá tra|cá basa/, de: 'Pangasius', shop: 'Supermarkt' },
    { id: 'mackerel', match: /mackerel|cá thu/, de: 'Makrele', shop: 'Fischtheke' },
    { id: 'clams', match: /clam|nghêu|ngao/, de: 'Venusmuscheln', shop: 'Fischtheke' },
    { id: 'tamarind', match: /tamarind|me chua/, de: 'Tamarindenpaste', shop: 'Asia-Markt', swap: 'Lime juice with a little brown sugar.' },
    { id: 'annatto', match: /annatto|hạt điều màu/, de: 'Annatto-Samen', shop: 'Asia-Markt', swap: 'Sweet paprika powder (Paprika edelsüß) for colour.' },
    { id: 'msg', match: /\bmsg\b|bột ngọt|mì chính/, de: 'Mononatriumglutamat (Glutamat)', shop: 'Asia-Markt', swap: 'Optional: leave out.' },
    { id: 'baguette', match: /baguette|bánh mì\b/, de: 'Aufback-Baguette (light, crusty)', shop: 'Supermarkt' },
]

export function matchGermanIngredients(names: string[]): { name: string; item: GermanIngredient }[] {
    const out: { name: string; item: GermanIngredient }[] = []
    const seen = new Set<string>()
    for (const raw of names) {
        const name = raw.toLowerCase()
        const item = GERMANY_INGREDIENTS.find(g => g.match.test(name))
        if (item && !seen.has(item.id)) { seen.add(item.id); out.push({ name: raw, item }) }
    }
    return out
}
