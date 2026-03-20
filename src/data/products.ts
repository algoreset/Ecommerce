export type ProductBadge = {
  kind: 'new' | 'sale'
  label: string
}

export type Product = {
  id: string
  title: string
  price: number
  description: string
  category: string
  imageUrls: string[]
  badges?: ProductBadge[]
}

// Hardcoded sample catalog for the demo storefront.
export const products: Product[] = [
  {
    id: 'strata-headphones',
    title: 'Strata Wireless Headphones',
    price: 129.0,
    category: 'Audio',
    badges: [{ kind: 'new', label: 'New' }],
    description:
      'Crisp sound with active noise cancelation and all-day comfort. Designed for focus, built for everyday listening.',
    imageUrls: [
      'https://picsum.photos/seed/strata-headphones-1/1200/900',
      'https://picsum.photos/seed/strata-headphones-2/1200/900',
      'https://picsum.photos/seed/strata-headphones-3/1200/900',
    ],
  },
  {
    id: 'aero-smartwatch',
    title: 'Aero Smartwatch (42mm)',
    price: 199.0,
    category: 'Wearables',
    badges: [{ kind: 'sale', label: 'Save 20%' }],
    description:
      'Track workouts, sleep, and notifications with a sleek display. Water resistant and ready for your next sprint.',
    imageUrls: [
      'https://picsum.photos/seed/aero-smartwatch-1/1200/900',
      'https://picsum.photos/seed/aero-smartwatch-2/1200/900',
      'https://picsum.photos/seed/aero-smartwatch-3/1200/900',
    ],
  },
  {
    id: 'ember-desk-lamp',
    title: 'Ember Desk Lamp',
    price: 64.0,
    category: 'Home',
    description:
      'Warm, adjustable lighting for late nights and early starts. Minimal footprint, maximum atmosphere.',
    imageUrls: [
      'https://picsum.photos/seed/ember-desk-lamp-1/1200/900',
      'https://picsum.photos/seed/ember-desk-lamp-2/1200/900',
      'https://picsum.photos/seed/ember-desk-lamp-3/1200/900',
    ],
  },
  {
    id: 'northface-tote',
    title: 'Northfield Everyday Tote',
    price: 39.0,
    category: 'Bags',
    badges: [{ kind: 'new', label: 'New' }],
    description:
      'A structured tote with room for your essentials. Smooth zippers, reinforced handles, and a clean silhouette.',
    imageUrls: [
      'https://picsum.photos/seed/northfield-tote-1/1200/900',
      'https://picsum.photos/seed/northfield-tote-2/1200/900',
      'https://picsum.photos/seed/northfield-tote-3/1200/900',
    ],
  },
  {
    id: 'cloud-cookware-set',
    title: 'Cloud Cookware Set (5-Piece)',
    price: 159.0,
    category: 'Kitchen',
    description:
      'Nonstick performance meets elegant design. Even heating, easy cleanup, and built for daily meals.',
    imageUrls: [
      'https://picsum.photos/seed/cloud-cookware-1/1200/900',
      'https://picsum.photos/seed/cloud-cookware-2/1200/900',
      'https://picsum.photos/seed/cloud-cookware-3/1200/900',
    ],
  },
  {
    id: 'pulse-fitness-bottle',
    title: 'Pulse Insulated Bottle (24oz)',
    price: 28.0,
    category: 'Fitness',
    description:
      'Cold stays cold and hot stays hot. Leakproof lid and a comfortable grip for your daily commute.',
    imageUrls: [
      'https://picsum.photos/seed/pulse-bottle-1/1200/900',
      'https://picsum.photos/seed/pulse-bottle-2/1200/900',
      'https://picsum.photos/seed/pulse-bottle-3/1200/900',
    ],
  },
  {
    id: 'silk-sleep-pillow',
    title: 'SilkSleep Cooling Pillow',
    price: 72.0,
    category: 'Home',
    badges: [{ kind: 'sale', label: 'Limited' }],
    description:
      'Breathable comfort with a cool-touch cover. Supportive feel to help you rest deeply.',
    imageUrls: [
      'https://picsum.photos/seed/silksleep-pillow-1/1200/900',
      'https://picsum.photos/seed/silksleep-pillow-2/1200/900',
      'https://picsum.photos/seed/silksleep-pillow-3/1200/900',
    ],
  },
  {
    id: 'studio-skincare-kit',
    title: 'Studio Skincare Kit',
    price: 54.0,
    category: 'Beauty',
    description:
      'A gentle routine with a bright finish. Lightweight formulas that feel fresh and look polished.',
    imageUrls: [
      'https://picsum.photos/seed/studio-skincare-1/1200/900',
      'https://picsum.photos/seed/studio-skincare-2/1200/900',
      'https://picsum.photos/seed/studio-skincare-3/1200/900',
    ],
  },
]

