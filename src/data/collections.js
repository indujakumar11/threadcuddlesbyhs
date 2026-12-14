/**
 * Ways to browse the catalogue besides category: by style and by colour.
 * A product lists the styles / colours it belongs to in products.js
 * (`styles: ['kundan']`, `colours: ['green']`). The menus, the home page tiles
 * and the shop filters are all built from these lists.
 *
 * `slug` is used in URLs (/shop?style=kundan) — keep it stable.
 */
import { asset } from '../utils/asset.js';

export const styles = [
  { slug: 'silk-thread', name: 'Silk Thread', image: asset('images/bangles/img_6584.webp') },
  { slug: 'kundan', name: 'Kundan', image: asset('images/bangles/img_6553.webp') },
  { slug: 'stone-studded', name: 'Stone-Studded', image: asset('images/bangles/img_6588.webp') },
  { slug: 'glass', name: 'Glass', image: asset('images/bangles/img_6577.webp') },
  { slug: 'pearl', name: 'Pearl', image: asset('images/hair-accessories/img_6614.webp') },
];

/** `swatch` is the dot colour shown next to the name. */
export const colours = [
  { slug: 'blue', name: 'Teal & Blue', swatch: '#2a9d9f' },
  { slug: 'green', name: 'Green', swatch: '#5b9a3c' },
  { slug: 'yellow', name: 'Gold & Yellow', swatch: '#d9a62e' },
  { slug: 'pink', name: 'Pink & Magenta', swatch: '#c2357d' },
  { slug: 'red', name: 'Red & Orange', swatch: '#d4502a' },
  { slug: 'purple', name: 'Purple', swatch: '#7b4bb0' },
  { slug: 'white', name: 'Pearl & White', swatch: '#efe6d8' },
  { slug: 'multi', name: 'Multicolour', swatch: 'conic-gradient(#c2357d, #d9a62e, #5b9a3c, #2a9d9f, #c2357d)' },
];

export const getStyleBySlug = (slug) => styles.find((s) => s.slug === slug);
export const getColourBySlug = (slug) => colours.find((c) => c.slug === slug);

/** Special lists reachable from the menu and tab bar (/shop?list=new). */
export const lists = {
  new: { name: 'New Arrivals', emoji: '✨' },
  bestsellers: { name: 'Best Sellers', emoji: '🔥' },
};
