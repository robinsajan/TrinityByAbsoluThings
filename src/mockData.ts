import { TrinityProduct, MaterialOption } from './types';

export const MATERIALS: MaterialOption[] = [
  { id: 'silk-gold', name: 'Silk Radiant Gold', colorHex: '#D4AF37', badge: 'Signature', priceModifier: 0 },
  { id: 'marble-pla', name: 'Alabaster Marble PLA', colorHex: '#F0ECE1', badge: 'Popular', priceModifier: 15000 },
  { id: 'wood-pla', name: 'Gethsemane Wood PLA', colorHex: '#8B5A2B', badge: 'Hand-Crafted Feel', priceModifier: 20000 },
  { id: 'matte-slate', name: 'Obsidian Slate Matte', colorHex: '#1E293B', badge: 'Modern', priceModifier: 0 },
];

export const INITIAL_PRODUCTS: TrinityProduct[] = [
  {
    id: 'trinity-001',
    name: 'Sanctuary Illuminated Cross',
    tagline: 'Warm Ambient Backlit Archival Wall & Desk Cross',
    description: 'Precision 3D printed with micro-diffusing lattice geometry. Integrated warm LED backlighting projects a soft golden radiance, creating a contemplative sanctuary atmosphere in any home or prayer nook.',
    price: 189900, // ₹1,899
    image_url: 'https://images.unsplash.com/photo-1544860707-c352cc5a92e3?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1544860707-c352cc5a92e3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80',
    ],
    categories: ['Illuminated Decor', 'Desk & Shelf', 'Baptism & Gifts'],
    is_available: true,
    size_details: '22 cm (H) x 14 cm (W) x 3.5 cm (D)',
    rating: 4.9,
    reviewCount: 42,
    customization_schema: {
      supportsEngraving: true,
      maxVerseChars: 90,
      supportsLed: true,
      ledColorOptions: ['Warm Golden Amber (2700K)', 'Celestial Candlelight (2200K)', 'Pure Pearl White (4000K)'],
      materials: ['silk-gold', 'marble-pla', 'wood-pla', 'matte-slate'],
    }
  },
  {
    id: 'trinity-002',
    name: 'Bethlehem Nativity Shadow Lightbox',
    tagline: 'Multi-layer Architectural Silhouette with Soft Luminance',
    description: 'Seven precisely sliced optical depth layers depicting the holy nativity. Custom engraved backplate holds your family Scripture or blessing.',
    price: 249900, // ₹2,499
    image_url: 'https://images.unsplash.com/photo-1512474932049-78ac69ede12c?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1512474932049-78ac69ede12c?auto=format&fit=crop&w=800&q=80',
    ],
    categories: ['Nativity & Seasonal', 'Illuminated Decor', 'Housewarming'],
    is_available: true,
    size_details: '18 cm (H) x 18 cm (W) x 6 cm (D)',
    rating: 5.0,
    reviewCount: 29,
    customization_schema: {
      supportsEngraving: true,
      maxVerseChars: 80,
      supportsLed: true,
      ledColorOptions: ['Warm Golden Amber (2700K)', 'Star of Bethlehem White'],
      materials: ['silk-gold', 'marble-pla', 'wood-pla'],
    }
  },
  {
    id: 'trinity-003',
    name: 'The Armor of God Scripture Plaque',
    tagline: 'Deep Relief 3D Lettering on Marble Matrix Stand',
    description: 'Ephesians 6:10-18 rendered in tactile 3D relief typography. Engineered with an inclined pedestal for work desks, bedside tables, or study spaces.',
    price: 129900, // ₹1,299
    image_url: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=800&q=80',
    ],
    categories: ['Desk & Shelf', 'Scripture Plaques', 'Baptism & Gifts'],
    is_available: true,
    size_details: '16 cm (W) x 12 cm (H) x 4 cm (Stand D)',
    rating: 4.8,
    reviewCount: 38,
    customization_schema: {
      supportsEngraving: true,
      maxVerseChars: 120,
      supportsLed: false,
      materials: ['silk-gold', 'marble-pla', 'wood-pla', 'matte-slate'],
    }
  },
  {
    id: 'trinity-004',
    name: 'Serenity Desk Rosary & Ring Well',
    tagline: 'Sculpted Sacred Vessel with Inscribed Beatitudes',
    description: 'A dedicated tactile keepsake vessel for rosaries, rings, and devotional tokens. Smooth sculpted contours inspired by classical Romanesque architecture.',
    price: 99900, // ₹999
    image_url: 'https://images.unsplash.com/photo-1543165796-5426273eaab3?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1543165796-5426273eaab3?auto=format&fit=crop&w=800&q=80',
    ],
    categories: ['Desk & Shelf', 'Housewarming', 'Baptism & Gifts'],
    is_available: true,
    size_details: '12 cm Diameter x 5 cm Height',
    rating: 4.9,
    reviewCount: 19,
    customization_schema: {
      supportsEngraving: true,
      maxVerseChars: 50,
      supportsLed: false,
      materials: ['silk-gold', 'marble-pla', 'matte-slate'],
    }
  }
];

export const SCRIPTURE_PRESETS = [
  { ref: "Joshua 24:15", text: "As for me and my house, we will serve the Lord." },
  { ref: "Philippians 4:13", text: "I can do all things through Christ who strengthens me." },
  { ref: "Numbers 6:24-25", text: "The Lord bless you and keep you; make His face shine upon you." },
  { ref: "Jeremiah 29:11", text: "For I know the plans I have for you, plans to prosper you and give you hope." },
  { ref: "Psalm 23:1", text: "The Lord is my shepherd; I shall not want." },
  { ref: "Proverbs 3:5-6", text: "Trust in the Lord with all your heart, and lean not on your own understanding." },
];
