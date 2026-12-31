// "Techniques used in this recipe": links each recipe to the matching how-to guides
// by looking for keywords in its ingredients and steps. Server-safe, no state.
import Link from 'next/link';

const GUIDES: { href: string; title: string; match: RegExp }[] = [
    { href: '/how-to/nuoc-mau', title: 'Vietnamese caramel (nước màu)', match: /nước màu|nuoc mau|caramel sauce|dark caramel/ },
    { href: '/how-to/kho-braise', title: 'Braising Vietnamese-style (kho)', match: /\bkho\b|braise/ },
    { href: '/how-to/vietnamese-broth', title: 'A crystal-clear broth', match: /broth|stock|bones/ },
    { href: '/how-to/char-aromatics', title: 'Charring onion and ginger without a gas flame', match: /char(red|ring)? (the )?(onion|ginger|shallot)|charred (onion|ginger)/ },
    { href: '/how-to/toast-grind-vietnamese-spices', title: 'Toasting whole spices', match: /star anise|cinnamon stick|cardamom|cloves/ },
    { href: '/how-to/marinate-meat', title: 'Marinating meat the Vietnamese way', match: /marinat/ },
    { href: '/how-to/charcoal-grill', title: 'Grilling over charcoal', match: /charcoal|grill/ },
    { href: '/how-to/deep-fry-no-thermometer', title: 'Deep-frying without a thermometer', match: /deep[- ]fr|fry until (golden|crisp)|170 ?°c|180 ?°c/ },
    { href: '/how-to/crispy-fried-shallots', title: 'Crispy fried shallots (hành phi)', match: /fried shallot|hành phi/ },
    { href: '/how-to/mo-hanh', title: 'Spring onion oil (mỡ hành)', match: /scallion oil|spring onion oil|mỡ hành/ },
    { href: '/how-to/do-chua', title: 'Pickled carrot and daikon (đồ chua)', match: /đồ chua|do chua|pickled (carrot|daikon)/ },
    { href: '/how-to/steam-food', title: 'Steaming Vietnamese-style', match: /steam/ },
    { href: '/how-to/julienne-vietnamese-vegetables', title: 'Cutting vegetables into fine strips', match: /julienne|matchstick/ },
    { href: '/how-to/wash-store-fresh-herbs', title: 'Washing and storing fresh herbs', match: /\bmint\b|perilla|coriander|thai basil|rau răm|herb/ },
    { href: '/how-to/annatto-oil', title: 'Annatto oil (dầu điều)', match: /annatto|dầu điều/ },
    { href: '/how-to/muoi-ot-chanh', title: 'Chilli-lime dipping salt', match: /salt,? pepper (and|&) lime|muối tiêu chanh|muối ớt/ },
    { href: '/stories/nuoc-cham-guide', title: 'Nước chấm, the dipping sauce', match: /nước chấm|nuoc cham|dipping sauce/ },
    { href: '/how-to/banh-xeo-batter', title: 'Bánh xèo batter', match: /bánh xèo|banh xeo|turmeric batter/ },
    { href: '/how-to/velvet-meat', title: 'Velveting meat for stir-fries', match: /stir[- ]fr/ },
    { href: '/how-to/render-pork-fat', title: 'Rendering pork fat', match: /pork fat|lard|tóp mỡ/ },
    { href: '/how-to/steam-fish', title: 'Steaming fish', match: /steam(ed)? (whole )?fish/ },
    { href: '/how-to/select-fresh-seafood', title: 'Choosing fresh seafood', match: /prawn|shrimp|squid|clam|crab|mussel|scallop/ },
    { href: '/how-to/balance-flavors', title: 'Balancing sweet, sour and salty', match: /fish sauce/ },
];

export default function HowToLinks({ text, max = 4 }: { text: string; max?: number }) {
    const t = text.toLowerCase();
    const found = GUIDES.filter(g => g.match.test(t)).slice(0, max);
    if (!found.length) return null;
    return (
        <nav aria-labelledby="fn-howto-links" style={{ maxWidth: 1200, margin: '0 auto 40px', padding: '0 24px' }}>
            <div style={{ borderTop: '1px solid #EADFD2', paddingTop: 28 }}>
                <h2 id="fn-howto-links" style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.25rem, 2.4vw, 1.5rem)', fontWeight: 700, color: '#2D1A0E', margin: '0 0 14px' }}>
                    Techniques in this recipe
                </h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10, gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
                    {found.map(g => (
                        <li key={g.href}>
                            <Link href={g.href} className="block rounded-xl bg-white p-4 transition-shadow hover:shadow-md" style={{ border: '1px solid rgba(75,46,26,0.12)', textDecoration: 'none', color: '#2D1A0E', fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600 }}>
                                {g.title} <span aria-hidden style={{ color: '#B45309' }}>→</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
