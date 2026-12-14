import { asset } from '../utils/asset.js';

/**
 * Central business configuration.
 * Update these values in ONE place — every component reads from here.
 */
export const siteConfig = {
  brandName: 'threadcuddlesbyhs',
  displayName: 'Thread Cuddles by HS',
  tagline: 'Handmade silk thread bangles & accessories',

  // WhatsApp number in international format, digits only (country code + number).
  // TODO: replace this placeholder with the real business number, e.g. "919812345678".
  whatsappNumber: '910000000000',

  // Full Instagram profile URL. Leave empty to hide Instagram links.
  instagramUrl: '',

  // Public website URL, without a trailing slash. When set, product enquiry
  // messages include a direct link to the product page.
  // Update this if you move to a custom domain.
  siteUrl: 'https://indujakumar11.github.io/threadcuddlesbyhs',

  currency: 'INR',
  locale: 'en-IN',

  // Dark strip at the very top; the messages scroll past continuously.
  announcements: ['Handmade to order', 'Custom colours & sizes', 'Enquire on WhatsApp'],

  // The framed panel at the top of the home page. Retitle it for each season
  // (wedding season, Diwali…) and point the tiles at any shop link.
  showcase: {
    eyebrow: 'Celebrate',
    title: 'Bridal & Festive Collection',
    text: 'Handmade bangles, brooches and hair accessories for every celebration.',
    tiles: [
      { label: 'Silk Thread Bangles', to: '/shop?category=bangles&style=silk-thread', image: asset('images/bangles/img_6606.webp') },
      { label: 'Kundan Bangles', to: '/shop?category=bangles&style=kundan', image: asset('images/bangles/img_6566.webp') },
      { label: 'Brooches & Saree Pins', to: '/shop?category=saree-pins', image: asset('images/saree-pins/img_6586.webp') },
      { label: 'Hair Accessories', to: '/shop?category=hair-accessories', image: asset('images/hair-accessories/img_6614.webp') },
      { label: 'New Arrivals', to: '/shop?list=new', image: asset('images/bangles/img_6575.webp') },
    ],
  },

  // Small boxes on every product page. Keep these true for the business.
  trust: [
    { title: 'Handmade', text: 'Finished by hand', icon: 'hand' },
    { title: 'Custom colours & sizes', text: 'On request', icon: 'palette' },
    { title: 'Easy ordering', text: 'Enquire on WhatsApp', icon: 'chat' },
  ],

  // Ready-made WhatsApp messages offered from the header icon and tab bar.
  quickMessages: [
    { label: 'General enquiry', text: 'Hi! I came across Thread Cuddles by HS and would love to know more about your handmade collection.' },
    { label: 'Custom order', text: 'Hi! I would like to place a custom order. Here is what I have in mind:' },
    { label: 'Bulk / return gifts', text: 'Hi! I would like to enquire about a bulk order or return gifts.' },
    { label: 'Track my order', text: 'Hi! I would like to know the status of my order. My name / order details:' },
  ],

  about: {
    title: 'Every Detail, Handcrafted with Love',
    text: [
      'At Thread Cuddles by HS, we bring creativity and craftsmanship together to create beautiful handmade accessories that make your special moments even more memorable.',
      'Each piece is wrapped, stitched and finished by hand — thread by thread, stone by stone — so no two are ever quite the same. Colours and sizes can be customised to match your outfit and occasion.',
    ],
    image: asset('images/bangles/img_6606.webp'),
  },
};
