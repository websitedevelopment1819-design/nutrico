
import digestEaseImage from '../assets/digestease.jpg';
import fibreFitImage from '../assets/fibrefit.jpg';
import ironRichImage from '../assets/ironrich.jpg';
import boneBoostImage from '../assets/boneboost.jpg';
import comboPackImage from '../assets/nutrico-combo-pack.jpg';

// ============================================================
// NUTRICO – Brand & Product Data
// ============================================================

export const BRAND = {
  name: 'NUTRICO',
  tagline: 'Desi Ingredients. Modern Nutrition.',
  description:
    'NUTRICO combines traditional Indian ingredients and modern nutritional convenience. Our goal is to make everyday wellness easier through thoughtfully formulated nutrition powders.',
};

// ── PACKAGING OPTIONS ──────────────────────────────────────

export const PACKAGING_TYPES = {
  sachet: {
    id: 'sachet',
    label: 'Trial Sachet',
    weight: '~8g',
    servings: '1 serving',
    note: 'Try before you commit',
  },
  pouch10: {
    id: 'pouch10',
    label: 'Pack of 10 Sachets',
    weight: '10 × ~8g',
    servings: '10 servings',
    note: 'Best for gifting',
  },
  pouch100: {
    id: 'pouch100',
    label: '100g Zip Pouch',
    weight: '100g',
    servings: '~12 servings',
    note: 'Most popular',
  },
};

// ── PRODUCTS ───────────────────────────────────────────────

export const PRODUCTS = [
  {
    id: 'digestease',
    name: 'DigestEase',
    subtitle: 'Digestive Wellness Powder',
    shortDesc:
      'A gentle blend of traditional Indian botanicals to support everyday digestive comfort.',
    description:
      'DigestEase is a carefully crafted digestive wellness powder combining time-honoured Indian herbs. Formulated to gently support your digestive system as part of a balanced diet and healthy lifestyle.',
    prices: {
      sachet: 15,
      pouch10: 99,
      pouch100: 129,
    },
    color: '#2D5A3D',
    bgColor: '#EAF2EC',
    emoji: '🌿',
    image: digestEaseImage,
    ingredients: [
      {
        name: 'Ajwain (Carom Seeds)',
        benefit: 'Traditionally used to support digestive comfort',
      },
      {
        name: 'Saunf (Fennel Seeds)',
        benefit: 'Known for its soothing digestive properties',
      },
      {
        name: 'Jeera (Cumin)',
        benefit: 'A classical ingredient in Indian digestive wellness',
      },
      {
        name: 'Ginger Extract',
        benefit: 'Widely used in traditional Indian wellness practices',
      },
      {
        name: 'Triphala Blend',
        benefit: 'A classic Ayurvedic combination of three fruits',
      },
      {
        name: 'Pudina (Mint) Extract',
        benefit: 'Known for its cooling and refreshing qualities',
      },
    ],
    benefits: [
      'Supports everyday digestive comfort',
      'Made with traditional Indian botanicals',
      'Easy to mix – dissolves in water or warm milk',
      'No artificial colours or flavours',
      'Suitable for daily use as part of a balanced diet',
    ],
    usage:
      'Mix 1 sachet (or 1 scoop ≈ 8g) in a glass of warm water or warm milk. Best consumed after meals. Consult a healthcare professional before use if you have a medical condition.',
    tags: ['Digestive', 'Herbal', 'Traditional'],
  },

  {
    id: 'fibrefit',
    name: 'FibreFit',
    subtitle: 'Daily Fiber Mix',
    shortDesc:
      'A wholesome mix of dietary fibres to support your daily gut health goals.',
    description:
      'FibreFit is a daily dietary fibre mix blended from whole food sources. Designed to help you meet your daily fibre intake conveniently, as part of a balanced diet.',
    prices: {
      sachet: 15,
      pouch10: 99,
      pouch100: 119,
    },
    color: '#8B6914',
    bgColor: '#FDF6E3',
    emoji: '🌾',
    image: fibreFitImage,
    ingredients: [
      {
        name: 'Psyllium Husk (Isabgol)',
        benefit: 'A well-known source of soluble dietary fibre',
      },
      {
        name: 'Oat Fibre',
        benefit: 'Contributes to daily fibre intake',
      },
      {
        name: 'Flaxseed (Alsi)',
        benefit: 'A source of dietary fibre and omega-3 fatty acids',
      },
      {
        name: 'Chia Seeds',
        benefit: 'Rich in dietary fibre',
      },
      {
        name: 'Apple Fibre',
        benefit: 'A natural source of dietary fibre',
      },
      {
        name: 'Inulin (Chicory Root)',
        benefit: 'A prebiotic fibre source',
      },
    ],
    benefits: [
      'Contributes to your daily dietary fibre intake',
      'Blend of soluble and insoluble fibre sources',
      'Mixes easily into water, juice or smoothies',
      'Free from artificial additives',
      'Suitable for daily use as part of a balanced diet',
    ],
    usage:
      'Mix 1 sachet (or 1 scoop ≈ 8g) in 200ml of water or juice. Stir well and drink immediately. Increase water intake throughout the day.',
    tags: ['Fibre', 'Gut Health', 'Daily Wellness'],
  },

  {
    id: 'ironrich',
    name: 'IronRich',
    subtitle: 'Iron-Rich Nutrition Mix',
    shortDesc:
      'A thoughtfully formulated nutrition mix with iron-rich whole food ingredients.',
    description:
      'IronRich is a nutrition mix crafted with ingredients traditionally known for their iron content. Designed to complement your diet, not replace it.',
    prices: {
      sachet: 15,
      pouch10: 109,
      pouch100: 149,
    },
    color: '#8B3A3A',
    bgColor: '#FBEAEA',
    emoji: '🫘',
    image: ironRichImage,
    ingredients: [
      {
        name: 'Moringa (Drumstick Leaf) Powder',
        benefit: 'Moringa leaves are known to contain iron',
      },
      {
        name: 'Spinach (Palak) Powder',
        benefit: 'Spinach is a well-known dietary source of iron',
      },
      {
        name: 'Beetroot Powder',
        benefit: 'A traditionally valued root vegetable',
      },
      {
        name: 'Sesame Seeds (Til)',
        benefit: 'Known to contain iron and other minerals',
      },
      {
        name: 'Amaranth (Rajgira) Powder',
        benefit: 'A traditional Indian grain with mineral content',
      },
      {
        name: 'Vitamin C (from Amla Extract)',
        benefit: 'Vitamin C contributes to normal iron absorption',
      },
    ],
    benefits: [
      'Made with ingredients known for their iron content',
      'Includes Vitamin C to support iron absorption',
      'Whole food ingredient blend',
      'No synthetic colours or artificial flavours',
      'Best used as a dietary supplement alongside a balanced diet',
    ],
    usage:
      'Mix 1 sachet (or 1 scoop ≈ 8g) in 200ml water, juice or a smoothie. Consume once daily. This product is a food supplement and does not replace a varied and balanced diet.',
    tags: ['Iron', 'Nutrition', 'Whole Food'],
  },

  {
    id: 'boneboost',
    name: 'BoneBoost',
    subtitle: 'Calcium-Rich Nutrition Mix',
    shortDesc:
      'A calcium-rich blend to support your bone health goals naturally.',
    description:
      'BoneBoost is a nutrition mix crafted with calcium-rich whole food ingredients. Formulated to help you conveniently include more calcium-containing foods in your diet.',
    prices: {
      sachet: 15,
      pouch10: 109,
      pouch100: 139,
    },
    color: '#5A4A7C',
    bgColor: '#F0EEF8',
    emoji: '🦴',
    image: boneBoostImage,
    ingredients: [
      {
        name: 'Ragi (Finger Millet) Powder',
        benefit: 'Ragi is one of the richest plant sources of calcium',
      },
      {
        name: 'Sesame Seed (Til) Powder',
        benefit: 'Sesame is known for its calcium content',
      },
      {
        name: 'Moringa Leaf Powder',
        benefit: 'Moringa leaves contain calcium among other minerals',
      },
      {
        name: 'Ashwagandha Extract',
        benefit: 'A traditional Indian adaptogen',
      },
      {
        name: 'Vitamin D3 (from Lichen)',
        benefit: 'Vitamin D contributes to normal calcium absorption',
      },
      {
        name: 'Magnesium (from Natural Source)',
        benefit: 'Magnesium contributes to normal bone health',
      },
    ],
    benefits: [
      'Rich in calcium from whole food sources',
      'Includes Vitamin D3 to support calcium absorption',
      'Naturally formulated without synthetic calcium powders',
      'Ragi-based for an authentic Indian nutrition approach',
      'Suitable as a daily dietary supplement',
    ],
    usage:
      'Mix 1 sachet (or 1 scoop ≈ 8g) in warm milk or water. Best consumed in the morning. This product is a food supplement and does not replace a varied and balanced diet.',
    tags: ['Calcium', 'Bone Health', 'Ragi'],
  },
];

// ── COMBO PACK ─────────────────────────────────────────────

export const COMBO_PACK = {
  id: 'combo-all-four',
  name: 'Complete Wellness Pack',
  subtitle: 'All Four Products',
  description:
    'One of each: DigestEase + FibreFit + IronRich + BoneBoost. Try the full NUTRICO range.',
  price: 399,
  productIds: ['digestease', 'fibrefit', 'ironrich', 'boneboost'],
  packagingType: 'sachet',
  image: comboPackImage,
  savings: null,
  color: '#2D5A3D',
  bgColor: '#EAF2EC',
  emoji: '🎁',
  tags: ['Best Value', 'All Products', 'Gift Pack'],
};

// ── INGREDIENTS GALLERY ────────────────────────────────────

export const INGREDIENTS_GALLERY = [
  {
    name: 'Moringa',
    hindi: 'Sahjan',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80',
    description:
      'Known as the "miracle tree", moringa leaves have been used in traditional Indian wellness for centuries. Rich in minerals and plant compounds.',
    products: ['IronRich', 'BoneBoost'],
  },
  {
    name: 'Ragi',
    hindi: 'Finger Millet',
    image:
      'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=700&q=80',
    description:
      'A staple grain in South India, Ragi is celebrated for its calcium content. It has been a cornerstone of traditional Indian nutrition for generations.',
    products: ['BoneBoost'],
  },
  {
    name: 'Psyllium Husk',
    hindi: 'Isabgol',
    image:
      'https://images.unsplash.com/photo-1579113800032-c38bd7635818?w=500&q=80',
    description:
      'Isabgol has been used in traditional Indian wellness practices for generations. One of the best-known natural sources of soluble dietary fibre.',
    products: ['FibreFit'],
  },
  {
    name: 'Amla',
    hindi: 'Indian Gooseberry',
    image:
      'https://images.unsplash.com/photo-1547514701-42782101795e?w=500&q=80',
    description:
      'Amla, or Indian gooseberry, is one of the richest natural sources of Vitamin C. Treasured in Ayurveda as a rejuvenating ingredient.',
    products: ['IronRich'],
  },
  {
    name: 'Ajwain',
    hindi: 'Carom Seeds',
    image:
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&q=80',
    description:
      'A beloved spice in every Indian kitchen, Ajwain has been used for centuries as a digestive aid. Its essential oils give it a distinct, warm aroma.',
    products: ['DigestEase'],
  },
  {
    name: 'Triphala',
    hindi: 'Three Fruits Blend',
    image:
      'https://images.unsplash.com/photo-1547592180-85f173990554?w=500&q=80',
    description:
      'One of the most revered classical combinations in Ayurveda – a blend of three dried fruits: Amalaki, Bibhitaki and Haritaki.',
    products: ['DigestEase'],
  },
  {
    name: 'Flaxseed',
    hindi: 'Alsi',
    image:
      'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=500&q=80',
    description:
      'Flaxseeds, known as Alsi in India, are a rich plant source of dietary fibre and omega-3 fatty acids. A small seed with impressive nutritional properties.',
    products: ['FibreFit'],
  },
  {
    name: 'Beetroot',
    hindi: 'Chukandar',
    image:
      'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500&q=80',
    description:
      'A vibrant root vegetable known for its deep red colour and earthy flavour. A wonderful whole-food ingredient in wellness formulations.',
    products: ['IronRich'],
  },
];

// ── BRAND VALUES ───────────────────────────────────────────

export const VALUES = [
  {
    icon: '🌿',
    title: 'Rooted in Tradition',
    description:
      'We draw inspiration from centuries of Indian botanical wisdom.',
  },
  {
    icon: '🔬',
    title: 'Thoughtfully Formulated',
    description:
      'Every product combines traditional ingredients with contemporary nutritional thinking.',
  },
  {
    icon: '✨',
    title: 'Clean & Transparent',
    description:
      'No artificial colours, flavours or unnecessary additives. You deserve to know what you consume.',
  },
  {
    icon: '🇮🇳',
    title: 'Proudly Indian',
    description:
      'From the ingredients we source to the brand we are building – NUTRICO is inspired by and made for India.',
  },
  {
    icon: '♻️',
    title: 'Conscious Packaging',
    description:
      'We are working towards more sustainable packaging choices, because wellness extends to our planet too.',
  },
  {
    icon: '💚',
    title: 'Wellness for Everyone',
    description:
      'Everyday wellness should be accessible, not complicated. Simple ingredients, honest products.',
  },
];

// ── RAZORPAY CONFIG ────────────────────────────────────────

export const RAZORPAY_CONFIG = {
  key_id: 'rzp_test_XXXXXXXXXXXXXXXX',
  currency: 'INR',
  name: 'NUTRICO',
  description: 'Wellness Nutrition Order',
  image: 'https://nutrico.in/logo.png',
  theme: { color: '#2D5A3D' },
};
