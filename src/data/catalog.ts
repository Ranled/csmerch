export type ProductCategory = 'shirts' | 'accessories';

export type MascotId = 'bee' | 'frog' | 'fish' | 'panda' | 'spider' | 'apple';

export interface ProductVariant {
  id: string;
  label: string;
  colorHex: string;
  secondaryHex?: string;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  price: number;
  originalPrice: number;
  discountPercent: number;
  image: string;
  badge?: string;
  promoNote?: string;
  description: string;
  specs: string[];
  variantLabel: string;
  variants: ProductVariant[];
  mascots: MascotId[];
  featured?: boolean;
}

export interface MascotInfo {
  id: MascotId;
  name: string;
  role: string;
  quote: string;
  image: string;
  animClass: string;
  accentBg: string;
  accentBorder: string;
  accentDot: string;
}

export const SHOP_CONFIG = {
  name: "RANLED'S SHOP",
  shortName: 'RL',
  tagline: 'Computer Science Year 3 · Christmas Drop',
  org: 'IBAJAY, AKLAN',
  facebookPageUrl: 'https://www.facebook.com/ranledshop',
  messengerDmBase: 'https://m.me/ranledshop',
  currency: '₱',
  discountHighlight: '75% OFF',
  owner: {
    name: 'Raian Lee D. Vallejo',
    course: 'BS Computer Science · Year 3',
    location: 'IBAJAY, AKLAN',
    note: "Just a CS student who enjoys building systems and designing merch on the side. Ranled's Shop started as a small project—turning everyday Computer Science moods and original animal mascots into affordable pieces anyone can wear or clip to their bag.",
  },
} as const;

export const MASCOTS: MascotInfo[] = [
  {
    id: 'bee',
    name: 'Coding Bee',
    role: 'Midnight Debugger',
    quote: 'Headphones on, caffeine loaded, shipping before deadline.',
    image: './assets/mascots/bee.webp',
    animClass: 'anim-bee',
    accentBg: 'bg-amber-50/90',
    accentBorder: 'border-amber-300/70',
    accentDot: '#EAB308',
  },
  {
    id: 'frog',
    name: 'Chill Frog',
    role: 'Bug Eater',
    quote: '{ found a bug; ate it; }',
    image: './assets/mascots/frog.webp',
    animClass: 'anim-frog',
    accentBg: 'bg-emerald-50/80',
    accentBorder: 'border-emerald-300/60',
    accentDot: '#558B47',
  },
  {
    id: 'fish',
    name: 'Flow Fish',
    role: 'Unbothered Dev',
    quote: 'GO with the FLOW.',
    image: './assets/mascots/fish.webp',
    animClass: 'anim-fish',
    accentBg: 'bg-sky-50/80',
    accentBorder: 'border-sky-300/60',
    accentDot: '#38BDF8',
  },
  {
    id: 'spider',
    name: 'Queen Spider',
    role: 'Multitasker',
    quote: 'Doing it all (whether I want to or not).',
    image: './assets/mascots/spider.webp',
    animClass: 'anim-spider',
    accentBg: 'bg-violet-50/80',
    accentBorder: 'border-violet-300/60',
    accentDot: '#8B5CF6',
  },
  {
    id: 'panda',
    name: 'Sleepy Panda',
    role: 'Low-Battery Mode',
    quote: "I'd rather sleep. Zzz...",
    image: './assets/mascots/panda.webp',
    animClass: 'anim-panda',
    accentBg: 'bg-slate-100/90',
    accentBorder: 'border-slate-300/70',
    accentDot: '#475569',
  },
  {
    id: 'apple',
    name: 'Cool Worm',
    role: 'Smooth Operator',
    quote: 'Zero syntax errors, maximum shades.',
    image: './assets/mascots/apple.webp',
    animClass: 'anim-apple',
    accentBg: 'bg-rose-50/80',
    accentBorder: 'border-rose-300/60',
    accentDot: '#BE123C',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'tshirt-frog',
    code: 'CS-01',
    name: 'Bug Eater CS Tee',
    subtitle: '{ found a bug; ate it; }',
    category: 'shirts',
    price: 195,
    originalPrice: 780,
    discountPercent: 75,
    image: './assets/products/tshirt01.webp',
    badge: 'BESTSELLER',
    description:
      'Crisp white crewneck tee featuring the minimalist "{ found a bug; ate it; }" chest code snippet and a framed Chill Frog desk graphic on the back.',
    specs: ['Front & Back Print', 'Soft White Cotton Blend', 'Unisex Regular Fit'],
    variantLabel: '',
    variants: [],
    mascots: ['frog'],
    featured: true,
  },
  {
    id: 'tshirt-team',
    code: 'CS-02',
    name: 'Team CS Squad Tee',
    subtitle: 'TEAM CS · COMPUTER SCIENCE',
    category: 'shirts',
    price: 195,
    originalPrice: 780,
    discountPercent: 75,
    image: './assets/products/tshirt02.webp',
    badge: 'SQUAD EDITION',
    description:
      'All six CS animal mascots gathered together on one clean white tee—compact chest print in front, bold TEAM CS Computer Science graphic at the back.',
    specs: ['Front & Back Print', 'Full 6-Mascot Cast', 'Unisex Regular Fit'],
    variantLabel: '',
    variants: [],
    mascots: ['bee', 'frog', 'fish', 'spider', 'panda', 'apple'],
    featured: true,
  },
  {
    id: 'tshirt-fish',
    code: 'CS-03',
    name: 'Go With The Flow Tee',
    subtitle: 'FLOW FISH EDITION',
    category: 'shirts',
    price: 195,
    originalPrice: 780,
    discountPercent: 75,
    image: './assets/products/tshirt03.webp',
    description:
      'Minimalist pocket-side Flow Fish illustration in front and a big "GO with the FLOW" back print for chill lab days and finals week.',
    specs: ['Front Pocket & Large Back Print', 'Breathable White Tee', 'Unisex Regular Fit'],
    variantLabel: '',
    variants: [],
    mascots: ['fish'],
    featured: true,
  },
  {
    id: 'tshirt-spider',
    code: 'CS-04',
    name: 'Multitasking Spider Tee',
    subtitle: 'DOING IT ALL (WHETHER I WANT TO OR NOT)',
    category: 'shirts',
    price: 195,
    originalPrice: 780,
    discountPercent: 75,
    image: './assets/products/tshirt04.webp',
    description:
      'Front chest graphic reading "Multitasking is my superpower." paired with the Queen Spider juggling code, papers, broom, and duster on the back.',
    specs: ['Front & Back Print', 'Crisp White Crewneck', 'Unisex Regular Fit'],
    variantLabel: '',
    variants: [],
    mascots: ['spider'],
  },
  {
    id: 'tshirt-panda',
    code: 'CS-05',
    name: 'Sleepy Panda Long-Sleeve',
    subtitle: "I'D RATHER SLEEP.",
    category: 'shirts',
    price: 195,
    originalPrice: 780,
    discountPercent: 75,
    image: './assets/products/tshirt05.webp',
    badge: 'HOLIDAY PICK',
    description:
      'Cozy white long-sleeve tee made for chilly December evenings and late-night coding—featuring the Sleepy Panda chest icon and "I\'D RATHER SLEEP." back print.',
    specs: ['Long-Sleeve Comfort Cut', 'Front & Back Print', 'Cozy Holiday Wear'],
    variantLabel: '',
    variants: [],
    mascots: ['panda'],
    featured: true,
  },
  {
    id: 'tshirt-raglan',
    code: 'CS-06',
    name: 'Spider Navy Raglan Tee',
    subtitle: 'TWO-TONE RAGLAN · WEB PRINT',
    category: 'shirts',
    price: 125,
    originalPrice: 500,
    discountPercent: 75,
    image: './assets/products/tshirt06.webp',
    badge: 'STEAL ₱125',
    description:
      'Sporty white-and-navy contrast raglan sleeves with Queen Spider climbing across the front and back shoulder seam.',
    specs: ['White Body / Navy Raglan Sleeves', 'Shoulder Wrap Print', 'Lowest Shirt Price'],
    variantLabel: '',
    variants: [],
    mascots: ['spider'],
    featured: true,
  },
  {
    id: 'acc-pin',
    code: 'AC-01',
    name: 'CS Mascot Button Pin',
    subtitle: '2-INCH GLOSSY METAL PINBACK',
    category: 'accessories',
    price: 25,
    originalPrice: 100,
    discountPercent: 75,
    image: './assets/products/buttonpin.webp',
    badge: '2-INCHES',
    description:
      'Collectible 2-inch glossy button pins with sturdy metal pinback. Perfect for tote bags, ID slings, backpacks, and jackets.',
    specs: ['2-Inch Diameter', 'Glossy Full-Color Finish', '6 Mascot Designs'],
    variantLabel: 'Design',
    variants: [
      { id: 'Bee (Yellow)', label: 'Bee · Yellow', colorHex: '#FACC15' },
      { id: 'Spider (Purple)', label: 'Spider · Purple', colorHex: '#A78BFA' },
      { id: 'Panda (Gray)', label: 'Panda · Gray', colorHex: '#94A3B8' },
      { id: 'Fish (Blue)', label: 'Fish · Blue', colorHex: '#60A5FA' },
      { id: 'Apple Worm (Red)', label: 'Apple · Red', colorHex: '#DC2626' },
      { id: 'Frog (Sage)', label: 'Frog · Sage', colorHex: '#6B8E78' },
    ],
    mascots: ['bee', 'spider', 'panda', 'fish', 'apple', 'frog'],
  },
  {
    id: 'acc-keychain',
    code: 'AC-02',
    name: 'Glitter Acrylic Keychain',
    subtitle: 'SHIMMER CASE · SPLIT RING',
    category: 'accessories',
    price: 25,
    originalPrice: 100,
    discountPercent: 75,
    image: './assets/products/keychain.webp',
    badge: 'GLITTER FINISH',
    description:
      'Clear beveled acrylic keychain with sparkling glitter backing and durable steel split ring. Collect all six CS mascots.',
    specs: ['Glitter Shimmer Insert', 'Durable Clear Acrylic', '6 Mascot Designs'],
    variantLabel: 'Design',
    variants: [
      { id: 'Spider (Purple)', label: 'Spider · Purple', colorHex: '#7C3AED' },
      { id: 'Frog (Charcoal)', label: 'Frog · Charcoal', colorHex: '#475569' },
      { id: 'Fish (Blue)', label: 'Fish · Blue', colorHex: '#3B82F6' },
      { id: 'Panda (Burgundy)', label: 'Panda · Plum', colorHex: '#7F4F65' },
      { id: 'Apple Worm (Red)', label: 'Apple · Crimson', colorHex: '#B91C1C' },
      { id: 'Bee (Gold)', label: 'Bee · Gold', colorHex: '#EAB308' },
    ],
    mascots: ['spider', 'frog', 'fish', 'panda', 'apple', 'bee'],
  },
  {
    id: 'acc-lanyard',
    code: 'AC-03',
    name: 'CS Lanyard Keychain',
    subtitle: 'BS COMPUTER SCIENCE · WRIST STRAP',
    category: 'accessories',
    price: 25,
    originalPrice: 100,
    discountPercent: 75,
    image: './assets/products/lanyard.webp',
    badge: 'BUY 2 FOR ₱50',
    promoNote: 'Bundle Deal: Buy 2 for ₱50 — mix & match any of the 13 designs!',
    description:
      'Bachelor of Science in Computer Science printed lanyard keychain with swivel lobster clasp. Choose from 13 mascot & tech-circuit designs.',
    specs: ['Swivel Metal Clasp', '13 Unique CS Prints', 'Buy 2 for ₱50'],
    variantLabel: 'Design',
    variants: [
      { id: 'Fish (Sky Blue)', label: 'Fish · Sky Blue', colorHex: '#7DD3FC' },
      { id: 'Bee (Honey Yellow)', label: 'Bee · Yellow', colorHex: '#FACC15' },
      { id: 'Spider (Lavender)', label: 'Spider · Lavender', colorHex: '#C084FC' },
      { id: 'Binary Code (Orange)', label: 'Binary · Orange', colorHex: '#FB923C' },
      { id: 'Apple Worm (Crimson)', label: 'Apple · Crimson', colorHex: '#DC2626' },
      { id: 'Panda (Slate Gray)', label: 'Panda · Slate', colorHex: '#64748B' },
      { id: 'Frog (Sage Green)', label: 'Frog · Sage', colorHex: '#5B7A67' },
      { id: 'Cyber Circuit (Black/Cyan)', label: 'Circuit · Cyan', colorHex: '#0F172A' },
      { id: 'Geometric Shard (Ice)', label: 'Geo · Ice', colorHex: '#A5F3FC' },
      { id: 'Motherboard (Cream/Green)', label: 'PCB · Cream', colorHex: '#DCFCE7' },
      { id: 'Tech Stripe (Navy)', label: 'Stripe · Navy', colorHex: '#1D4ED8' },
      { id: 'Glitch Prism (Dark)', label: 'Glitch · Prism', colorHex: '#9333EA' },
      { id: 'Pixel Mosaic (Sand)', label: 'Pixel · Sand', colorHex: '#E7D8C0' },
    ],
    mascots: ['fish', 'bee', 'spider', 'apple', 'panda', 'frog'],
    featured: true,
  },
];

export const MAIN_PUBMAT_IMAGE = './assets/products/main-pubmat.webp';
export const LOGO_IMAGE = './assets/logo.webp';
