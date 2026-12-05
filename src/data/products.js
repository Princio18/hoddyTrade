// ---------------------------------------------------------------------------
// Product data
// Every product currently points to the same three placeholder photos.
// When you have real photos, drop them in /public/assets and change the paths
// below (one set of side / front / back per product).
//
// Optional: if you have a real photo per colour, add `colorImages`, e.g.
//   colorImages: { blue: { side: '/assets/p1-blue-side.png', front: ..., back: ... } }
// A colour listed there is shown as-is; the other colours fall back to a tint
// applied on top of the default photo.
// ---------------------------------------------------------------------------

const defaultImages = {
  side: '/assets/pull-side.png',
  front: '/assets/pull-front.png',
  back: '/assets/pull-back.png',
}

export const products = [
  {
    id: 'harmattan',
    name: 'Harmattan Hoodie',
    price: 24500,
    description: {
      en: 'Heavyweight 480gsm brushed fleece. Dropped shoulder, oversized fit, ribbed cuffs and hem.',
      fr: 'Polaire brossée épaisse de 480 g/m². Épaules tombantes, coupe oversize, poignets et bas côtelés.',
    },
    images: defaultImages,
  },
  {
    id: 'lome',
    name: 'Lomé Heavyweight',
    price: 27000,
    description: {
      en: 'Dense cotton-rich fleece with a soft brushed inside. Boxy cut, double-layered hood.',
      fr: 'Molleton dense riche en coton, intérieur brossé doux. Coupe carrée, capuche doublée.',
    },
    images: defaultImages,
  },
  {
    id: 'kara',
    name: 'Kara Classic',
    price: 22500,
    description: {
      en: 'Everyday midweight fleece. Relaxed fit, kangaroo pocket, flat drawcords.',
      fr: 'Molleton mi-lourd du quotidien. Coupe ample, poche kangourou, cordons plats.',
    },
    images: defaultImages,
  },
  {
    id: 'atakpame',
    name: 'Atakpamé Fleece',
    price: 29500,
    description: {
      en: 'Garment-washed heavyweight fleece. Dropped shoulder, tight ribbed cuffs, built to last.',
      fr: 'Polaire épaisse lavée en pièce. Épaules tombantes, poignets côtelés serrés, faite pour durer.',
    },
    images: defaultImages,
  },
  {
    id: 'savane',
    name: 'Savane Hoodie',
    price: 26000,
    description: {
      en: 'Thick, warm and quiet. Oversized body, reinforced seams and a deep roomy hood.',
      fr: 'Épaisse, chaude et silencieuse. Corps oversize, coutures renforcées, capuche profonde et ample.',
    },
    images: defaultImages,
  },
  {
    id: 'oasis',
    name: 'Oasis Oversized',
    price: 31000,
    description: {
      en: 'Our heaviest fleece yet. Extra-long body, wide sleeves, ribbed hem that keeps its shape.',
      fr: 'Notre molleton le plus lourd. Corps allongé, manches larges, bas côtelé qui garde sa forme.',
    },
    images: defaultImages,
  },
]

// Colours: the tint is applied on top of the default (yellow) photo.
// All entries use the same filter functions in the same order so the
// change between colours is animated smoothly.
export const COLORS = [
  { id: 'yellow', label: 'Yellow', swatch: '#f2c230', tint: 'hue-rotate(0deg) saturate(1) brightness(1)' },
  { id: 'blue', label: 'Blue', swatch: '#2f5fd0', tint: 'hue-rotate(172deg) saturate(1.1) brightness(0.9)' },
  { id: 'green', label: 'Green', swatch: '#2f7a4a', tint: 'hue-rotate(85deg) saturate(0.9) brightness(0.72)' },
  { id: 'charcoal', label: 'Charcoal', swatch: '#2a2a2a', tint: 'hue-rotate(0deg) saturate(0) brightness(0.32)' },
]

// Zoom factor applied to the hoodie for each size (S is the default).
export const SIZES = [
  { id: 'S', scale: 1, chest: 54, length: 68 },
  { id: 'M', scale: 1.07, chest: 57, length: 70 },
  { id: 'L', scale: 1.14, chest: 60, length: 72 },
  { id: 'XL', scale: 1.21, chest: 63, length: 74 },
]

// Kept for backwards compatibility; the UI reads formatPrice from useI18n().
export { formatPrice } from '../i18n/format.js'
