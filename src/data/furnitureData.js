export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'Products', href: '#products' },
  { label: 'Our Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_DATA = {
  heading: 'Furniture That Turns Spaces Into Experiences.',
  tagline: 'Crafted for Comfort. Designed for Life.',
  description:
    'Discover thoughtfully designed furniture crafted with premium materials, timeless aesthetics, and exceptional craftsmanship.',
  image:
    'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=960&q=78',
  imageAlt:
    'Sunlit luxury architectural living room featuring warm timber ceiling, tailored lounge seating, and solid wood coffee table',
};

export const FURNITURE_CATEGORIES = [
  'Living Room',
  'Bedroom',
  'Office Furniture',
  'Dining Room',
  'Custom Furniture',
];

export const COLLECTIONS = [
  {
    id: 'living-room',
    title: 'Living Room',
    eyebrow: 'Lounge & Seating',
    description:
      'Sculptural silhouettes, breathable upholstery, and solid timber accents designed for effortless daily gathering.',
    image:
      'https://images.pexels.com/photos/6580377/pexels-photo-6580377.jpeg?auto=compress&cs=tinysrgb&w=1080',
    alt: 'Contemporary minimalist living room with deep olive upholstered seating and slatted solid wood stools',
  },
  {
    id: 'dining-room',
    title: 'Dining Room',
    eyebrow: 'Gathering & Tableware',
    description:
      'Architectural hardwood dining tables proportioned to anchor family meals, quiet conversation, and timeless hospitality.',
    image:
      'https://images.pexels.com/photos/2995012/pexels-photo-2995012.jpeg?auto=compress&cs=tinysrgb&w=1080',
    objectPosition: 'object-[50%_75%]',
    alt: 'Sunlit minimalist dining interior with natural solid wood dining table and sculpted chairs',
  },
  {
    id: 'bedroom',
    title: 'Bedroom',
    eyebrow: 'Sanctuary & Rest',
    description:
      'Calm, grounded timber bed frames and integrated storage crafted in warm neutral finishes for restorative sleep.',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1080&q=80',
    alt: 'Warm luxury bedroom featuring tailored upholstered headboard, layered linens, and soft ambient light',
  },
  {
    id: 'office-furniture',
    title: 'Office Furniture',
    eyebrow: 'Executive & Studio',
    description:
      'Solid wood executive desks and ergonomic seating engineered to balance focused posture with architectural poise.',
    image:
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1080&q=80',
    alt: 'Bright architectural office workspace with solid wood-trimmed conference desk and minimalist chairs',
  },
  {
    id: 'custom-furniture',
    title: 'Custom Furniture',
    eyebrow: 'Bespoke & Modular',
    description:
      'Made-to-measure wardrobes, architectural credenzas, and full interior woodwork tailored precisely to your floor plan.',
    image:
      'https://images.pexels.com/photos/12277129/pexels-photo-12277129.jpeg?auto=compress&cs=tinysrgb&w=1080',
    alt: 'Bespoke light-wood credenza cabinet paired with a minimalist upholstered lounge armchair',
  },
];

export const FEATURED_PRODUCTS = [
  // =========================================================================
  // 1. LIVING ROOM (10 Unique Products)
  // =========================================================================
  {
    id: 'premium-sofa-set',
    name: 'Premium Sofa Set',
    category: 'Living Room',
    material: 'Fabric',
    specLabel: 'Configuration',
    specValue: '3+2 Seater',
    price: '$2,450',
    finish: 'Emerald Velvet, Bouclé & Linen Weave',
    image:
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=960&q=80',
    alt: 'Tailored upholstered fabric sofa resting on tapered solid wood legs in a minimalist room',
    summary:
      'Deep-seated 3+2 lounge composition featuring multi-density cushioning over a kiln-seasoned hardwood frame.',
    highlights: [
      'Balanced 3+2 seater geometry for spacious living rooms',
      'Breathable stain-resistant woven upholstery fabric',
      'Turned solid timber legs with mortise-reinforced rails',
    ],
  },
  {
    id: 'sienna-leather-lounger',
    name: 'Sienna Saddle Leather Sofa',
    category: 'Living Room',
    material: 'Top-Grain Leather',
    specLabel: 'Dimensions',
    specValue: '205 × 92 cm',
    price: '$2,180',
    finish: 'Cognac Aniline & Matte Steel',
    image:
      'https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Cognac top-grain leather two-seater sofa illuminated by architectural daylight',
    summary:
      'Supple cognac aniline leather tailored over feather-wrapped cushions and a low architectural steel base.',
    highlights: [
      'Full-grain vegetable-tanned leather develops rich patina',
      'Slender blackened steel sled frame',
      'Reinforced kiln-dried beech inner structure',
    ],
  },
  {
    id: 'verona-boucle-sectional',
    name: 'Verona L-Shape Bouclé Sectional',
    category: 'Living Room',
    material: 'Woven Bouclé',
    specLabel: 'Configuration',
    specValue: '4-Seater Chaise',
    price: '$3,290',
    finish: 'Warm Ivory & Natural Oak Feet',
    image:
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Spacious cream L-shaped sectional sofa anchored beside a hardwood architectural staircase',
    summary:
      'Generous corner chaise sectional crafted for open-plan living spaces with enveloping plush upholstery.',
    highlights: [
      'Reversible left or right chaise corner orientation',
      'Solid oak plinth perimeter support',
      'Removable zippered back and seat cushions',
    ],
  },
  {
    id: 'copenhagen-corner-sofa',
    name: 'Copenhagen Architectural Sectional',
    category: 'Living Room',
    material: 'Performance Weave',
    specLabel: 'Dimensions',
    specValue: '285 × 175 cm',
    price: '$2,980',
    finish: 'Anthracite Grey & Brushed Steel',
    image:
      'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Dark charcoal architectural L-shaped corner sofa with adjustable headrests',
    summary:
      'Low-slung modern corner seating with articulated headrests and tailored boxed piping for structured comfort.',
    highlights: [
      'Multi-position ratchet headrest mechanisms',
      'High-rub performance woven fabric rated for daily family wear',
      'No-sag serpentine spring suspension system',
    ],
  },
  {
    id: 'kanso-stone-sofa',
    name: 'Kanso Linen Sofa & Marble Table',
    category: 'Living Room',
    material: 'Belgian Linen',
    specLabel: 'Configuration',
    specValue: '3-Seater Low Profile',
    price: '$2,340',
    finish: 'Oatmeal Stone & Honey Ash',
    image:
      'https://images.pexels.com/photos/6758245/pexels-photo-6758245.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Tailored beige linen three-seater sofa styled with throw cushions behind a veined marble table',
    summary:
      'Calm monolithic proportions clad in textured oatmeal linen with deep armrests and tonal lumbar pillows.',
    highlights: [
      '100% Belgian flax-blend breathable upholstery',
      'Included trio of feather-filled contrast cushions',
      'Corner-blocked solid wood inner joinery',
    ],
  },
  {
    id: 'oslo-lounge-chair-ottoman',
    name: 'Oslo Wing Armchair & Ottoman',
    category: 'Living Room',
    material: 'Wool & Solid Ash',
    specLabel: 'Set Includes',
    specValue: 'Chair + Footstool',
    price: '$980',
    finish: 'Charcoal Felt & Natural Ash',
    image:
      'https://images.pexels.com/photos/2082090/pexels-photo-2082090.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Sculpted dark grey mid-century lounge armchair paired with angled ottoman on hardwood flooring',
    summary:
      'Nordic-inspired sculpted reading shell resting on tapered solid ash legs with a coordinated angled ottoman.',
    highlights: [
      'Ergonomic reclined pitch ideal for reading corners',
      'Molded dense foam shell wrapped in felted wool blend',
      'Hand-turned splayed solid ash timber legs',
    ],
  },
  {
    id: 'heritage-leather-armchairs',
    name: 'Heritage Wingback Club Chairs',
    category: 'Living Room',
    material: 'Full-Grain Leather',
    specLabel: 'Dimensions',
    specValue: '82 × 88 cm',
    price: '$1,650',
    finish: 'Espresso Distressed Hide',
    image:
      'https://images.pexels.com/photos/33646085/pexels-photo-33646085.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Matched pair of channeled dark brown leather wingback lounge armchairs',
    summary:
      'Classic winged club silhouette finished with vertical channel stitching and solid beech tapered framing.',
    highlights: [
      'Vertical channel-tufted high backrest for shoulder support',
      'Hand-waxed espresso full-grain hide',
      'Double-doweled hardwood frame',
    ],
  },
  {
    id: 'kyoto-curved-accent-chair',
    name: 'Kyoto Curved Velvet Lounge Chair',
    category: 'Living Room',
    material: 'Matte Velvet & Timber',
    specLabel: 'Dimensions',
    specValue: '76 × 74 cm',
    price: '$790',
    finish: 'Warm Stone Velvet & Dark Oak',
    image:
      'https://images.pexels.com/photos/28238626/pexels-photo-28238626.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Sculptural grey upholstered curved lounge armchairs arranged inside a timber pavilion',
    summary:
      'Wrap-around crescent backrest tailored in soft stone velvet, suited for living rooms and private reception suites.',
    highlights: [
      'Continuous barrel-curve arm and back sweep',
      'Stain-treated matte pile upholstery',
      'Compact architectural footprint',
    ],
  },
  {
    id: 'walnut-slatted-media-console',
    name: 'Aria Walnut Media TV Console',
    category: 'Living Room',
    material: 'Solid Walnut',
    specLabel: 'Dimensions',
    specValue: '180 × 45 cm',
    price: '$1,190',
    finish: 'Natural Matte Walnut Oil',
    image:
      'https://images.pexels.com/photos/1714433/pexels-photo-1714433.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Low architectural solid walnut TV media console with lower open storage shelf',
    summary:
      'Minimalist low-slung television credenza crafted in solid walnut planks with dual-tier ventilation shelving.',
    highlights: [
      'Full-length 180 cm tabletop supporting wide displays',
      'Open lower deck for acoustic consoles and woven baskets',
      'Concealed rear cable pass-through cutouts',
    ],
  },
  {
    id: 'nero-nested-coffee-tables',
    name: 'Nero Twin Nesting Coffee Tables',
    category: 'Living Room',
    material: 'Ebonized Ash',
    specLabel: 'Dimensions',
    specValue: '90 cm + 65 cm Round',
    price: '$740',
    finish: 'Matte Espresso Oak Stain',
    image:
      'https://images.pexels.com/photos/298842/pexels-photo-298842.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Staggered dark matte wooden nesting coffee tables positioned before a textured linen couch',
    summary:
      'Paired circular nesting center tables milled from ebonized solid ash with tapered tripod dowel legs.',
    highlights: [
      'Dual staggered heights nest cleanly to save floor area',
      'Water-resistant satin lacquer finish',
      'Beveled under-edge top profile',
    ],
  },

  // =========================================================================
  // 2. BEDROOM (10 Unique Products)
  // =========================================================================
  {
    id: 'wooden-king-size-bed',
    name: 'Wooden King Size Bed',
    category: 'Bedroom',
    material: 'Solid Wood',
    specLabel: 'Size',
    specValue: 'King Size',
    price: '$2,490',
    finish: 'Rich Walnut / Natural Heartwood',
    image:
      'https://images.pexels.com/photos/30767888/pexels-photo-30767888.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Solid wood king size platform bed with architectural timber headboard and neutral bedding',
    summary:
      'Low-profile architectural king platform bed crafted with solid timber joinery and a wide paneled headboard.',
    highlights: [
      'Standard King Size solid wood frame with silent slat support',
      'Deep chamfered timber apron and wide headboard rail',
      'Zero-VOC natural plant-oil protection',
    ],
  },
  {
    id: 'atelier-panel-platform-bed',
    name: 'Atelier Upholstered Platform Bed',
    category: 'Bedroom',
    material: 'Timber & Linen Blend',
    specLabel: 'Size',
    specValue: 'Queen / King',
    price: '$2,120',
    finish: 'Slate Linen & Warm Oak Base',
    image:
      'https://images.pexels.com/photos/6903157/pexels-photo-6903157.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Minimalist bedroom featuring charcoal upholstered bed beneath brass pendant sconces',
    summary:
      'Calm low-profile platform silhouette pairing tailored charcoal linen siding with seasoned timber slat rails.',
    highlights: [
      'Breathable hardwood orthoslat mattress deck',
      'Zero-squeak steel corner bracket locks',
      'Warm matte slate textile trim',
    ],
  },
  {
    id: 'almeria-tufted-wingback-bed',
    name: 'Almeria Quilted Wingback Bed',
    category: 'Bedroom',
    material: 'Sandstone Suede & Oak',
    specLabel: 'Size',
    specValue: 'King Size',
    price: '$2,680',
    finish: 'Warm Sand Upholstery & Light Oak',
    image:
      'https://images.pexels.com/photos/7546276/pexels-photo-7546276.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Luxury sandstone quilted wingback headboard king bed with coordinated bedside chest',
    summary:
      'Oversized acoustic quilted headboard wrapped in plush sandstone suede over a durable solid oak perimeter frame.',
    highlights: [
      'Plush grid-tufted headboard suited for evening reading',
      'Elevated perimeter rail prevents mattress shifting',
      'Matched warm ivory stain option for side chests',
    ],
  },
  {
    id: 'havelock-timber-suite-bed',
    name: 'Havelock Carved Timber Master Bed',
    category: 'Bedroom',
    material: 'Solid Alder Wood',
    specLabel: 'Size',
    specValue: 'California King',
    price: '$2,950',
    finish: 'Aged Umber Alder',
    image:
      'https://images.pexels.com/photos/7535063/pexels-photo-7535063.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Classic carved solid timber master bed frame with coordinating bedside pedestals',
    summary:
      'Heirloom solid alder bedstead defined by paneled bevel moldings, chamfered posts, and enduring timber weight.',
    highlights: [
      'Full mortise-and-tenon solid hardwood posts',
      'Carved architectural footboard return',
      'Reinforced center support beam',
    ],
  },
  {
    id: 'nordic-birch-six-drawer-dresser',
    name: 'Nordic Birch 6-Drawer Dresser',
    category: 'Bedroom',
    material: 'Whitewashed Birch',
    specLabel: 'Dimensions',
    specValue: '150 × 48 cm',
    price: '$1,380',
    finish: 'Raw Matte White Oak Veneer',
    image:
      'https://images.pexels.com/photos/5825577/pexels-photo-5825577.jpeg?auto=compress&cs=tinysrgb&w=960',
    objectPosition: 'object-[50%_70%]',
    alt: 'Scandinavian light birch six-drawer bedroom dresser standing beside a full-length floor mirror',
    summary:
      'Handle-less architectural six-drawer chest crafted in muted pale birch with soft-close concealed steel runners.',
    highlights: [
      'Under-bevel finger pulls preserve clean facade geometry',
      'Full-extension soft-closing drawer glides',
      'Anti-tip wall anchor hardware included',
    ],
  },
  {
    id: 'savile-wide-eight-drawer-dresser',
    name: 'Savile 8-Drawer Bedroom Chest',
    category: 'Bedroom',
    material: 'Ebonized Hardwood',
    specLabel: 'Dimensions',
    specValue: '175 × 50 cm',
    price: '$1,540',
    finish: 'Satin Espresso & Brushed Nickel',
    image:
      'https://images.pexels.com/photos/271739/pexels-photo-271739.jpeg?auto=compress&cs=tinysrgb&w=960',
    objectPosition: 'object-[65%_65%]',
    alt: 'Wide ebonized wood eight-drawer bedroom chest with silver pulls beside an accent chair',
    summary:
      'Spacious double-bank bedroom chest offering generous garment storage finished in satin espresso hardwood veneer.',
    highlights: [
      'Eight lined dovetail drawers across upper and deep bays',
      'Brushed nickel minimalist knob hardware',
      'Moisture-sealed tabletop surface',
    ],
  },
  {
    id: 'soren-walnut-nightstand',
    name: 'Soren Walnut Bedside Nightstand',
    category: 'Bedroom',
    material: 'Smoked Walnut',
    specLabel: 'Dimensions',
    specValue: '52 × 42 cm',
    price: '$480',
    finish: 'Oiled American Walnut',
    image:
      'https://images.pexels.com/photos/4913538/pexels-photo-4913538.jpeg?auto=compress&cs=tinysrgb&w=960',
    objectPosition: 'object-[50%_78%]',
    alt: 'Warm smoked walnut bedside nightstand illuminated by a soft cylinder bedside lamp',
    summary:
      'Refined compact bedside table calibrated at mattress height with clean square edge profiles and soft-close tray.',
    highlights: [
      'Sized cleanly for standard and king bed heights',
      'Hand-rubbed plant oil surface resists mug rings',
      'Quiet flush-mounted drawer track',
    ],
  },
  {
    id: 'lyra-round-oak-bedside-table',
    name: 'Lyra Tripod Round Bedside Table',
    category: 'Bedroom',
    material: 'Solid European Oak',
    specLabel: 'Diameter',
    specValue: '48 cm Round',
    price: '$420',
    finish: 'Natural Matte Oak',
    image:
      'https://images.pexels.com/photos/4819822/pexels-photo-4819822.jpeg?auto=compress&cs=tinysrgb&w=960',
    objectPosition: 'object-[50%_72%]',
    alt: 'Circular solid oak tripod bedside side table styled beside neutral linens and reading lamp',
    summary:
      'Lightweight turned-spindle circular nightstand with an angled recessed rim to keep bedside essentials secure.',
    highlights: [
      'Crisp lipped tabletop prevents sliding items',
      'Interlocking solid oak three-legged brace',
      'Ideal for compact guest suites',
    ],
  },
  {
    id: 'tamarind-slatted-bedside-stand',
    name: 'Sander Open-Shelf Nightstand',
    category: 'Bedroom',
    material: 'Solid Teak & Steel',
    specLabel: 'Dimensions',
    specValue: '45 × 38 cm',
    price: '$390',
    finish: 'Clear Teak & Powder-Coated Base',
    image:
      'https://images.pexels.com/photos/12814945/pexels-photo-12814945.jpeg?auto=compress&cs=tinysrgb&w=960',
    objectPosition: 'object-[50%_58%]',
    alt: 'Minimalist cantilevered solid teak bedside stand set against vertical slatted wood headboard',
    summary:
      'Two-tier open bedside stand featuring a solid teak plank top above an accessible lower storage tray.',
    highlights: [
      'Space-saving narrow profile suits twin or alcove layouts',
      'Matte black powder-coated upright frame',
      'Lower book cradle keeps tabletop uncluttered',
    ],
  },
  {
    id: 'reclaimed-cubby-bedside-table',
    name: 'Kanso Raw-Grain Bedside Table',
    category: 'Bedroom',
    material: 'Reclaimed Timber',
    specLabel: 'Dimensions',
    specValue: '55 × 40 cm',
    price: '$460',
    finish: 'Natural Unbleached Hardwood',
    image:
      'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=960&q=80',
    objectPosition: 'object-[50%_72%]',
    alt: 'Handcrafted curved-corner raw timber bedside open cubby nightstand on splayed legs',
    summary:
      'Organic radiused solid wood cubby nightstand showcasing expressive timber grain and splayed architectural legs.',
    highlights: [
      'Rounded solid timber box joinery with divided shelving',
      'Each piece displays unique natural timber grain variation',
      'Zero-gloss matte beeswax protective seal',
    ],
  },

  // =========================================================================
  // 3. OFFICE FURNITURE (10 Unique Products)
  // =========================================================================
  {
    id: 'executive-office-table',
    name: 'Executive Office Table',
    category: 'Office Furniture',
    material: 'Solid Wood',
    specLabel: 'Dimensions',
    specValue: '180 × 80 cm',
    price: '$1,890',
    finish: 'Natural Walnut / Smoked Oak Oil',
    image:
      'https://images.unsplash.com/photo-1623177623442-979c1e42c255?auto=format&fit=crop&w=960&q=80',
    objectPosition: 'object-[50%_58%]',
    alt: 'Executive solid wood office table with chamfered hardwood top in a studio workspace',
    summary:
      'Commanding architectural work surface milled from kiln-dried solid hardwood with concealed cable routing.',
    highlights: [
      'Hand-rubbed matte hardwax oil finish for daily resilience',
      'Chamfered 180 × 80 cm solid timber desktop',
      'Integrated under-desk cable management tray',
    ],
  },
  {
    id: 'office-ergonomic-chair',
    name: 'Office Ergonomic Chair',
    category: 'Office Furniture',
    material: 'Mesh Back',
    specLabel: 'Features',
    specValue: 'Adjustable',
    price: '$680',
    finish: 'Graphite Frame & Charcoal Breathable Mesh',
    image:
      'https://images.pexels.com/photos/31726674/pexels-photo-31726674/free-photo-of-modern-home-office-with-ergonomic-chair.jpeg?auto=compress&cs=tinysrgb&w=960',
    objectPosition: 'object-[50%_56%]',
    alt: 'Adjustable breathable mesh-back ergonomic office chair positioned beside a timber desk',
    summary:
      'Dynamic task seating pairing responsive lumbar geometry with breathable mesh tension for extended work hours.',
    highlights: [
      'Multi-axis adjustable headrest, armrests, and seat height',
      'High-tensile breathable mesh back for thermal comfort',
      'Synchronized tilt lock with quiet caster glide on timber floors',
    ],
  },
  {
    id: 'veridian-conference-table',
    name: 'Veridian Boardroom Conference Table',
    category: 'Office Furniture',
    material: 'Smoked Ash Veneer',
    specLabel: 'Dimensions',
    specValue: '320 × 120 cm',
    price: '$3,450',
    finish: 'Graphite Ash & Brushed Aluminum',
    image:
      'https://images.pexels.com/photos/17739892/pexels-photo-17739892.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Architectural conference table with recessed central cable grommets and mesh boardroom chairs',
    summary:
      'Architectural ten-person boardroom table engineered with flush media raceways and thick beveled slab legs.',
    highlights: [
      'Integrated central brushed-metal power and HDMI trough',
      'Seats 8 to 10 executives with generous leg clearance',
      'Scratch-resistant commercial polyurethane topcoat',
    ],
  },
  {
    id: 'collaborative-timber-workstation',
    name: 'Studio Timber Dual Workstation',
    category: 'Office Furniture',
    material: 'Solid Acacia & Steel',
    specLabel: 'Dimensions',
    specValue: '280 × 110 cm',
    price: '$2,420',
    finish: 'Warm Honey Acacia & Matte Black',
    image:
      'https://images.pexels.com/photos/7658310/pexels-photo-7658310.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Wide natural solid wood studio co-working desk paired with ergonomic task chairs',
    summary:
      'Open-studio multi-seat timber worktable built for architecture studios, team rooms, and creative workshops.',
    highlights: [
      'Accommodates four monitors cleanly with central spine gap',
      'Heavy-duty welded steel understructure prevents wobble',
      'Warm natural plank seam aesthetic',
    ],
  },
  {
    id: 'heritage-writing-desk',
    name: 'Heritage Paneled Writing Desk',
    category: 'Office Furniture',
    material: 'Lacquered Hardwood',
    specLabel: 'Dimensions',
    specValue: '155 × 72 cm',
    price: '$1,620',
    finish: 'Warm Chalk Lacquer & Solid Ash',
    image:
      'https://images.pexels.com/photos/6265942/pexels-photo-6265942.jpeg?auto=compress&cs=tinysrgb&w=960',
    objectPosition: 'object-[50%_62%]',
    alt: 'Tailored ivory architectural writing desk styled beside a black bookcase and tufted chair',
    summary:
      'Refined home-study executive desk balancing inset front cabinetry moldings with concealed stationery drawers.',
    highlights: [
      'Dual velvet-lined document drawers on brass glides',
      'Satin low-glare matte top finish',
      'Solid hardwood apron and turned pedestal corners',
    ],
  },
  {
    id: 'ascend-sit-stand-desk',
    name: 'Ascend Electric Sit-Stand Desk',
    category: 'Office Furniture',
    material: 'Natural Oak Veneer',
    specLabel: 'Height Range',
    specValue: '65 – 125 cm',
    price: '$1,140',
    finish: 'White Oak & Matte Carbon Control',
    image:
      'https://images.pexels.com/photos/31726660/pexels-photo-31726660.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Motorized height-adjustable light oak office desk showing digital memory handset',
    summary:
      'Whisper-quiet dual-motor sit-stand desk with programmable 4-height memory presets and chamfered hardwood top.',
    highlights: [
      '4-preset illuminated digital control keypad',
      'Anti-collision sensor and whisper lift (< 45 dB)',
      '120 kg uniform dynamic load rating',
    ],
  },
  {
    id: 'pro-form-task-chair',
    name: 'Pro-Form High-Back Task Chair',
    category: 'Office Furniture',
    material: 'Engineered Mesh & Nylon',
    specLabel: 'Adjustability',
    specValue: '4D Armrests & Headrest',
    price: '$740',
    finish: 'Matte Onyx Spine & Alloy Base',
    image:
      'https://images.pexels.com/photos/31236091/pexels-photo-31236091.jpeg?auto=compress&cs=tinysrgb&w=960',
    objectPosition: 'object-[50%_52%]',
    alt: 'Sculpted matte black high-back ergonomic task chair next to a bright workstation desk',
    summary:
      'Sculpted S-curve back support engineered for prolonged technical and creative studio sessions.',
    highlights: [
      'Contoured articulated lumbar cradle',
      'Lockable multi-angle recline mechanism',
      '5-star high-load die-cast star base',
    ],
  },
  {
    id: 'sienna-leather-client-chair',
    name: 'Sienna Cognac Conference Chair',
    category: 'Office Furniture',
    material: 'Leather & Steel',
    specLabel: 'Style',
    specValue: 'Executive Meeting Chair',
    price: '$820',
    finish: 'Terracotta Hide & Chrome Loop Arms',
    image:
      'https://images.pexels.com/photos/295480/pexels-photo-295480.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Row of warm cognac leather architectural office conference chairs with padded steel armrests',
    summary:
      'Ribbed architectural conference armchair uniting padded saddle-tan upholstery with continuous loop chrome arms.',
    highlights: [
      'Contoured single-piece flex shell reduces lower back strain',
      'Leather-wrapped arm pads for executive comfort',
      'Designed for boardrooms and private suites',
    ],
  },
  {
    id: 'nordic-architect-trestle-desk',
    name: 'Nordic Architect Studio Desk',
    category: 'Office Furniture',
    material: 'Solid Ash & Laminate',
    specLabel: 'Dimensions',
    specValue: '140 × 70 cm',
    price: '$890',
    finish: 'Matte Fog Top & Bleached Pine Frame',
    image:
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=960&q=80',
    objectPosition: 'object-[50%_65%]',
    alt: 'Clean Nordic study desk featuring sloped wooden trestle legs and compact workstation monitor',
    summary:
      'Minimalist creative studio desk built on solid A-frame timber trestle legs with an anti-fingerprint surface.',
    highlights: [
      'Integrated horizontal brace shelf on right trestle',
      'Feather-light assembly with rigid metal dowels',
      'Compact depth ideal for residential study corners',
    ],
  },
  {
    id: 'library-illuminated-bookcase',
    name: 'Atelier Full-Wall Library Bookcase',
    category: 'Office Furniture',
    material: 'Solid Teak & LED',
    specLabel: 'Dimensions',
    specValue: '240 × 210 cm',
    price: '$2,890',
    finish: 'Warm Oiled Teak & Brass Strip',
    image:
      'https://images.pexels.com/photos/38323235/pexels-photo-38323235.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Tall architectural wooden office library bookcase featuring warm integrated shelf lighting',
    summary:
      'Floor-to-ceiling study shelving bay crafted from solid teak vertical uprights with recessed warm architectural lighting.',
    highlights: [
      'Recessed 2700K warm LED under-shelf strips',
      '32 mm thick reinforced book shelves resist bowing',
      'Adjustable concealed leveling plinth',
    ],
  },

  // =========================================================================
  // 4. DINING ROOM (10 Unique Products)
  // =========================================================================
  {
    id: 'dining-table',
    name: 'Dining Table',
    category: 'Dining Room',
    material: 'Solid Wood',
    specLabel: 'Configuration',
    specValue: '6-Seater',
    price: '$2,190',
    finish: 'Warm Teak / European Ash',
    image:
      'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=960&q=80',
    objectPosition: 'object-[50%_68%]',
    alt: 'Six-seater solid wood rectangular dining table surrounded by minimalist upholstered dining chairs',
    summary:
      'Crafted from full-length solid timber planks with architectural sled legs, engineered to seat six comfortably.',
    highlights: [
      'Generous 6-seater proportions with ample leg clearance',
      'Matched solid hardwood grain across full tabletop length',
      'Low-sheen moisture-sealed surface for everyday dining',
    ],
  },
  {
    id: 'aalto-sculpted-dining-chairs',
    name: 'Aalto Curved Solid Oak Chairs',
    category: 'Dining Room',
    material: 'Steam-Bent Oak',
    specLabel: 'Pack Quantity',
    specValue: 'Set of 2 Chairs',
    price: '$780',
    finish: 'Warm Clear Beeswax Oak',
    image:
      'https://images.pexels.com/photos/29917912/pexels-photo-29917912.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Pair of sculptural steam-bent solid oak dining chairs bathed in warm sunlight',
    summary:
      'Heirloom dining chairs featuring steam-bent enveloping timber backrests and contoured solid wood seats.',
    highlights: [
      'Continuous steam-bent rail doubles as arm rest',
      'Traditional wedge-and-tenon joinery',
      'Tucks cleanly under standard 75 cm dining aprons',
    ],
  },
  {
    id: 'solstice-eight-seater-table',
    name: 'Solstice 8-Seater Heritage Table',
    category: 'Dining Room',
    material: 'European White Oak',
    specLabel: 'Configuration',
    specValue: '8-Seater • 240 × 100 cm',
    price: '$2,640',
    finish: 'Natural Matte White Oak',
    image:
      'https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=960',
    objectPosition: 'object-[50%_72%]',
    alt: 'Bright eight-seater natural white oak dining table styled with modern minimalist chairs',
    summary:
      'Architectural gathering table featuring thick continuous oak staves and wide trestle stability for family hosting.',
    highlights: [
      'Full 240 cm span hosts 8 diners effortlessly',
      'Matte polyurethane heat-and-spill coat',
      'Solid kiln-seasoned timber core',
    ],
  },
  {
    id: 'cotswold-round-pedestal-set',
    name: 'Cotswold Round Pedestal Dining Set',
    category: 'Dining Room',
    material: 'Solid Ash & Oak',
    specLabel: 'Dimensions',
    specValue: '130 cm Round • 4-Seater',
    price: '$1,850',
    finish: 'Natural Honey Oak & Chalk White',
    image:
      'https://images.pexels.com/photos/7180275/pexels-photo-7180275.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Round solid oak dining table paired with four white slatted spindle dining chairs',
    summary:
      'Intimate circular solid oak tabletop anchored by a central pedestal and accompanied by four slatted country chairs.',
    highlights: [
      'Encourages open circular dining conversation',
      'Includes matching cream slatted backrest chairs with tie pads',
      'Protective scratch-resistant top seal',
    ],
  },
  {
    id: 'bistro-compact-dining-set',
    name: 'Bistro Compact 4-Seater Table Set',
    category: 'Dining Room',
    material: 'Solid Mango Wood',
    specLabel: 'Dimensions',
    specValue: '110 × 110 cm • 4-Seater',
    price: '$1,280',
    finish: 'Toasted Mango & Matte Iron',
    image:
      'https://images.pexels.com/photos/24549022/pexels-photo-24549022.jpeg?auto=compress&cs=tinysrgb&w=960',
    objectPosition: 'object-[50%_58%]',
    alt: 'Compact warm solid timber square dining tables surrounded by slender industrial wood-and-iron chairs',
    summary:
      'Space-conscious urban dining ensemble pairing warm oiled mango timber tops with contoured steel-and-oak seating.',
    highlights: [
      'Proportioned neatly for apartments and breakfast nooks',
      'Powder-coated steel spider base resists scuffs',
      'Stackable ergonomic café dining chairs included',
    ],
  },
  {
    id: 'butcher-block-square-table',
    name: 'Terra Square End-Grain Dining Table',
    category: 'Dining Room',
    material: 'Solid Reclaimed Teak',
    specLabel: 'Dimensions',
    specValue: '120 × 120 cm',
    price: '$1,490',
    finish: 'Multi-Tone Natural Teak Oil',
    image:
      'https://images.pexels.com/photos/5865162/pexels-photo-5865162.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Overhead architectural view of square solid butcher-block teak dining table and chairs',
    summary:
      'Crafted from finger-jointed aged teak strips highlighting tonal amber-to-umber grain variations on a sleek plinth.',
    highlights: [
      'Thick 40 mm solid butcher-block tabletop',
      'Balanced square geometry for 4 diners',
      'Commercial-grade satin polyurethane seal',
    ],
  },
  {
    id: 'sovereign-bentwood-counter-stool',
    name: 'Sovereign Walnut Counter Stool',
    category: 'Dining Room',
    material: 'Bent Walnut & Linen',
    specLabel: 'Seat Height',
    specValue: '66 cm Counter Swivel',
    price: '$490',
    finish: 'Sculpted Walnut Shell & Cream Cushion',
    image:
      'https://images.pexels.com/photos/14334050/pexels-photo-14334050.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Bentwood walnut dining counter stool with open lumbar cutout resting against a live-edge timber counter',
    summary:
      'Molded walnut veneer shell stool with architectural lumbar cutouts, 360-degree swivel, and cream leather cushion.',
    highlights: [
      'Ergonomic wrap-around molded walnut backrest',
      'Weighted brushed steel pedestal base with footrest',
      'Sized for 90 cm kitchen dining counters',
    ],
  },
  {
    id: 'timberline-high-bar-stools',
    name: 'Timberline Solid Teak Bar Stools',
    category: 'Dining Room',
    material: 'Hand-Joined Teak',
    specLabel: 'Seat Height',
    specValue: '75 cm Bar Height',
    price: '$440',
    finish: 'Warm Aged Teak',
    image:
      'https://images.pexels.com/photos/38777661/pexels-photo-38777661.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Row of handcrafted solid teak high bar stools featuring tapered stretcher footrests',
    summary:
      'Tall architectural dining stools joined from kiln-dried teak with comfortable dished seats and angled footrest rails.',
    highlights: [
      'Flush mortise-and-tenon stretcher braces on all four sides',
      'Sculpted ergonomic waterfall front seat edge',
      'Suited for tall dining islands and hospitality counters',
    ],
  },
  {
    id: 'skagen-saddle-counter-stools',
    name: 'Skagen Oak Saddle Stools (Pair)',
    category: 'Dining Room',
    material: 'Solid Honey Oak',
    specLabel: 'Pack Quantity',
    specValue: 'Set of 2 Stools',
    price: '$580',
    finish: 'Satin Clear Honey Oak',
    image:
      'https://images.pexels.com/photos/34244678/pexels-photo-34244678.jpeg?auto=compress&cs=tinysrgb&w=960',
    objectPosition: 'object-[50%_62%]',
    alt: 'Matched pair of solid honey oak backless sculpted saddle counter stools at timber kitchen counter',
    summary:
      'Backless carved-seat oak stools that tuck completely beneath dining islands to keep open-plan sightlines clean.',
    highlights: [
      'CNC-sculpted saddle seat distributes weight evenly',
      'Splayed timber legs prevent tipping',
      'Compact under-counter storage profile',
    ],
  },
  {
    id: 'artisan-teak-buffet-sideboard',
    name: 'Artisan Solid Teak Buffet Sideboard',
    category: 'Dining Room',
    material: 'Solid Teak Wood',
    specLabel: 'Dimensions',
    specValue: '165 × 46 cm',
    price: '$1,760',
    finish: 'Hand-Waxed Amber Teak & Brass',
    image:
      'https://images.pexels.com/photos/34984437/pexels-photo-34984437.jpeg?auto=compress&cs=tinysrgb&w=960',
    objectPosition: 'object-[50%_60%]',
    alt: 'Handcrafted solid amber teak three-drawer and cabinet dining sideboard credenza',
    summary:
      'Spacious dining credenza housing three cutlery drawers beside framed solid wood cabinets for servingware and glassware.',
    highlights: [
      'Dovetail upper utility drawers plus adjustable inner shelves',
      'Solid brass hardware pulls',
      'Thick chamfered overhanging plank top',
    ],
  },

  // =========================================================================
  // 5. CUSTOM FURNITURE (10 Unique Products)
  // =========================================================================
  {
    id: 'modular-wardrobe',
    name: 'Modular Wardrobe',
    category: 'Custom Furniture',
    material: 'Engineered Wood',
    specLabel: 'Configuration',
    specValue: '3-Door',
    price: '$2,290',
    finish: 'Natural Oak Veneer & Matte Taupe',
    image:
      'https://images.pexels.com/photos/19878531/pexels-photo-19878531.jpeg?auto=compress&cs=tinysrgb&w=960',
    objectPosition: 'object-[50%_42%]',
    alt: 'Modular oak-finish wardrobe system with integrated shelving and full-height storage compartments',
    summary:
      'Precision-engineered 3-door storage architecture combining soft-close hardware, adjustable bays, and grain-matched panels.',
    highlights: [
      'High-density engineered wood core resistant to seasonal warping',
      '3-door modular layout with customizable hanging and shelf zones',
      'Soft-close concealed European hinges and integrated pulls',
    ],
  },
  {
    id: 'atelier-glass-walk-in-closet',
    name: 'Atelier Glass Walk-In Closet',
    category: 'Custom Furniture',
    material: 'Oak & Tinted Glass',
    specLabel: 'Configuration',
    specValue: 'Bespoke Room-Fit',
    price: '$6,400',
    finish: 'Smoked Oak & Bronze Aluminium Trim',
    image:
      'https://images.pexels.com/photos/39733041/pexels-photo-39733041.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Custom floor-to-ceiling illuminated smoked oak walk-in closet with glass display vitrines',
    summary:
      'Custom-milled architectural dressing room combining bronze-framed glass doors, integrated strip lighting, and accessory islands.',
    highlights: [
      'Automatic door-triggered 2700K closet lighting',
      'Velvet-lined jewelry and watch compartmentalized drawers',
      'Built to millimeter room laser measurements',
    ],
  },
  {
    id: 'full-wall-wardrobe-media-suite',
    name: 'Full-Wall Wardrobe & Media Suite',
    category: 'Custom Furniture',
    material: 'Walnut & Fluted Glass',
    specLabel: 'Configuration',
    specValue: 'Integrated Wall System',
    price: '$5,850',
    finish: 'Natural Walnut & Fluted Charcoal Glass',
    image:
      'https://images.pexels.com/photos/39829559/pexels-photo-39829559.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Bespoke bedroom wall featuring symmetrical glass-door custom wardrobes around a centered timber media niche',
    summary:
      'Made-to-measure master suite elevation uniting backlit glass garment bays with a centered cantilevered media recess.',
    highlights: [
      'Seamless ceiling-height fascia eliminates top dust gaps',
      'Integrated lower drawer bank under TV recess',
      'Hidden acoustic wiring channels',
    ],
  },
  {
    id: 'fitted-ash-bedroom-wall',
    name: 'Klara Fitted Ash Wardrobe Wall',
    category: 'Custom Furniture',
    material: 'White Ash Laminate',
    specLabel: 'Configuration',
    specValue: '4-Door + Niche Desk',
    price: '$3,920',
    finish: 'Silky Bleached Ash & Noir Pulls',
    image:
      'https://images.pexels.com/photos/7587809/pexels-photo-7587809.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Custom built-in light ash floor-to-ceiling wardrobe flanking a window seat and drawer credenza',
    summary:
      'Tailored corner cabinetry combining double full-height hanging closets with an adjoining low drawer desk.',
    highlights: [
      'Scratch-resistant German matte thermal-fused panels',
      'Heavy-duty matte black edge pulls',
      'Configurable interior hanging rod heights',
    ],
  },
  {
    id: 'bespoke-fluted-kitchen-island',
    name: 'Bespoke Fluted Island & Cabinetry',
    category: 'Custom Furniture',
    material: 'Hardwood & Marble',
    specLabel: 'Scope',
    specValue: 'Turnkey Kitchen Millwork',
    price: '$7,200',
    finish: 'Olive Lacquer, Honey Oak & Quartzite',
    image:
      'https://images.pexels.com/photos/37153440/pexels-photo-37153440.jpeg?auto=compress&cs=tinysrgb&w=960',
    objectPosition: 'object-[50%_62%]',
    alt: 'Custom fitted honey wood upper kitchen cabinets paired with a dark olive island and marble countertop',
    summary:
      'Turnkey culinary cabinetry solution uniting warm grain-matched upper timber cabinets with a custom marble-topped prep island.',
    highlights: [
      'Marine-grade BWP plywood carcasses behind wood fronts',
      'Honed stone overhang accommodates island dining stools',
      'Internal pull-out pantry spice and corner units',
    ],
  },
  {
    id: 'fitted-twin-library-credenza',
    name: 'Dual Tower Study & Chest Built-In',
    category: 'Custom Furniture',
    material: 'Fumed Oak Veneer',
    specLabel: 'Configuration',
    specValue: '2 Bookcases + Wide Chest',
    price: '$3,150',
    finish: 'Quarter-Sawn Fumed Oak',
    image:
      'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Symmetrical custom fumed oak twin library bookcases flanking a centered matching six-drawer chest',
    summary:
      'Symmetrical architectural storage grouping milled to match timber tones across dual tall shelving towers and central chest.',
    highlights: [
      'Sequential book-matched oak grain across doors',
      'Adjustable 5-level pin bookshelf spacing',
      'Delivered as interlocking modular units',
    ],
  },
  {
    id: 'floating-architectural-vanity',
    name: 'Aura Floating Double Basin Vanity',
    category: 'Custom Furniture',
    material: 'Waterproof Engineered Board',
    specLabel: 'Dimensions',
    specValue: '180 × 52 cm',
    price: '$1,940',
    finish: 'Silk Chalk Polyurethane & Stone Top',
    image:
      'https://images.pexels.com/photos/6238612/pexels-photo-6238612.jpeg?auto=compress&cs=tinysrgb&w=960',
    alt: 'Custom wall-mounted minimalist double basin floating vanity cabinet in matte silk chalk finish',
    summary:
      'Wall-hung bespoke bathroom vanity engineered with U-cut plumbing drawers and moisture-impervious seamless lacquer.',
    highlights: [
      'Humid-zone sealed polyurethane finish',
      'Heavy-duty steel concealed wall cleats hold 180 kg',
      'Push-to-open soft drawers leave floor unobstructed',
    ],
  },
  {
    id: 'floating-oak-display-cabinet',
    name: 'Veda Floating Tall Storage Cabinet',
    category: 'Custom Furniture',
    material: 'Brushed Light Oak',
    specLabel: 'Dimensions',
    specValue: '75 × 195 cm',
    price: '$860',
    finish: 'Natural Matte Light Oak',
    image:
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=960&q=80',
    objectPosition: 'object-[50%_45%]',
    alt: 'Custom floating tall compartment oak storage shelf unit mounted cleanly on wall',
    summary:
      'Elevated tall open-cubby organizer tailored for dressing rooms, foyers, and minimalist linen storage.',
    highlights: [
      '12 equal-proportioned display compartments',
      'French-cleat flush wall mounting hardware',
      'Custom width and bay count configurable on order',
    ],
  },
  {
    id: 'geometric-mitered-wall-shelves',
    name: 'Tessera Geometric Wall Shelving',
    category: 'Custom Furniture',
    material: 'Mitered Solid Walnut',
    specLabel: 'Mounting',
    specValue: 'Concealed Bracket Set',
    price: '$520',
    finish: 'Clear Matte Walnut Oil',
    image:
      'https://images.pexels.com/photos/18967479/pexels-photo-18967479.jpeg?auto=compress&cs=tinysrgb&w=960',
    objectPosition: 'object-[50%_45%]',
    alt: 'Handcrafted interlocking geometric solid wood floating wall shelves displaying planters',
    summary:
      'Custom-joined cantilevered box shelves featuring continuous mitered corners and invisible heavy-duty rod anchors.',
    highlights: [
      'Continuous grain wrap across mitered 45-degree corners',
      'Supports 18 kg per shelf tier',
      'Available in custom single or interlocking corner layouts',
    ],
  },
  {
    id: 'bespoke-sculpted-z-stools',
    name: 'Sculpted Walnut Studio Z-Stools',
    category: 'Custom Furniture',
    material: 'Solid Dark Walnut',
    specLabel: 'Dimensions',
    specValue: '42 × 46 cm (Pair)',
    price: '$640',
    finish: 'Hand-Rubbed Smoked Walnut',
    image:
      'https://images.pexels.com/photos/18580988/pexels-photo-18580988.jpeg?auto=compress&cs=tinysrgb&w=960',
    objectPosition: 'object-[50%_78%]',
    alt: 'Pair of bespoke dark walnut architectural Z-profile wooden stools against charred timber wall',
    summary:
      'Collector-edition cantilevered Z-form solid wood occasional stools crafted with hidden brass-pinned bridle joints.',
    highlights: [
      'Dramatic architectural zig-zag silhouette',
      'Functions as occasional seating or sculptural bedside pedestal',
      'Custom timber species and height tailoring available',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Material Selection',
    iconKey: 'material',
    description:
      'We inspect and season sustainably sourced solid hardwoods, architectural engineered boards, and durable woven textiles for moisture stability and grain harmony.',
    standard: 'Seasoned Timber & Textiles',
  },
  {
    number: '02',
    title: 'Design & Planning',
    iconKey: 'design',
    description:
      'Our interior specialists translate ergonomic metrics and room proportions into precise CAD elevations, joinery blueprints, and finish samples.',
    standard: 'Architectural CAD Detailing',
  },
  {
    number: '03',
    title: 'Craftsmanship',
    iconKey: 'craft',
    description:
      'Master woodworkers execute precision milling, mortise-and-tenon joinery, hand sanding, and multi-coat natural finishes inside our dedicated workshop.',
    standard: 'Atelier Joinery & Finishing',
  },
  {
    number: '04',
    title: 'Quality Inspection',
    iconKey: 'inspection',
    description:
      'Every finished piece undergoes load testing, hardware calibration, surface smoothness checks, and protective crating prior to dispatch.',
    standard: 'Multi-Point Structural Audit',
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'premium-materials',
    title: 'Premium Materials',
    iconKey: 'materials',
    description:
      'Kiln-seasoned solid hardwoods, high-density engineered cores, precision hardware, and curated performance upholstery selected for decades of daily use.',
  },
  {
    id: 'custom-designs',
    title: 'Custom Designs',
    iconKey: 'custom',
    description:
      'Every dimension, wood stain, fabric tone, and modular bay configuration can be tailored to suit your residential or commercial floor plan.',
  },
  {
    id: 'quality-craftsmanship',
    title: 'Quality Craftsmanship',
    iconKey: 'craftsmanship',
    description:
      'Executed by seasoned joiners combining CNC accuracy with hand-finished edges, flush alignments, and clean interior detailing.',
  },
  {
    id: 'affordable-pricing',
    title: 'Affordable Pricing',
    iconKey: 'pricing',
    description:
      'Direct-from-manufacturer execution eliminates showroom intermediaries—delivering architectural furniture value transparently.',
  },
];

export const ABOUT_DATA = {
  heading: 'Architectural Timber Craft for Modern Living & Workspaces.',
  image:
    'https://images.unsplash.com/photo-1497218770144-3fea6dbc33fe?auto=format&fit=crop&w=960&q=80',
  imageAlt:
    'Traditional woodworking chisels and precision layout pencil markings on a solid timber workbench',
  badgeTitle: 'Made to Endure Generations',
  paragraphs: [
    'WOODCRAFT LIVING is a dedicated furniture manufacturing studio and interior solutions partner rooted in warm minimalism, structural honesty, and tactile comfort. We design and fabricate premium wooden furniture that elevates both private homes and contemporary commercial interiors.',
    'From heirloom solid wood dining tables and serene bedroom suites to precision modular wardrobes, ergonomic office furniture, and complete customized interior solutions, every piece is built directly in our atelier—bridging architectural intent with everyday livability.',
  ],
  pillars: [
    {
      title: 'Solid & Modular',
      detail: 'Seamless blend of heirloom timber pieces and adaptive modular cabinetry.',
    },
    {
      title: 'Workplace Ergonomics',
      detail: 'Executive desks and task seating proportioned for poised productivity.',
    },
    {
      title: 'Interior Turnkey',
      detail: 'Cohesive material palettes tailored for villas, apartments, and studios.',
    },
  ],
};

export const CONTACT_HIGHLIGHTS = {
  custom: {
    title: 'Custom Furniture Enquiry',
    description:
      'Share architectural drawings or room dimensions for made-to-measure wardrobes, dining tables, or bespoke solid wood cabinetry.',
  },
  bulk: {
    title: 'Bulk Orders',
    description:
      'Dedicated manufacturing capacity and uniform finish calibration for corporate offices, hospitality suites, and residential developments.',
  },
  showroom: {
    label: 'Flagship Experience Studio — Frontend Demonstration',
    note: 'Sample showcase appointment hub (no live physical address published in demo mode).',
  },
  contact: {
    emailLabel: 'enquiries@woodcraftliving.example',
    phoneLabel: 'Demo Consultation Desk (Illustrative Frontend Form)',
    hoursLabel: 'Monday – Saturday • 10:00 AM – 7:00 PM (Showcase Hours)',
  },
};
