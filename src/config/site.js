/**
 * SWIPTV — central business configuration.
 *
 * Every claim the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * instead of guessing. Only enter facts that are true for SWIPTV.
 */

export const site = {
  name: 'SWIPTV',
  shortName: 'SWIPTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['SW IPTV', 'Swiptv', 'SW TV', 'SWIPTV IPTV', 'SW IPTV subscription', 'swiptv.online'],
  /** Date of the last meaningful content update — used as the sitemap lastmod. */
  contentUpdated: '2026-12-07',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.swiptv.online',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'IPTV for live sport, films and series in up to 4K, with a free trial first.',
  description:
    'SWIPTV (also typed SW IPTV or Swiptv) is an IPTV subscription for viewers in the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD movies and series, an EPG guide, 1 to 3 screens and WhatsApp support 24/7.',
  ogImage: '/og/swiptv-share.png',
  themeColor: '#15100f',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hello SWIPTV, could you tell me more about your IPTV plans?',
  header: 'Hello SWIPTV, I have a question before I order.',
  support: 'Hello SWIPTV, I need a hand with the setup.',
  help: (topic) => `Hello SWIPTV, I read "${topic}" in your help centre but I still need help.`,
  installation: (device) => `Hello SWIPTV, can you guide me through the setup on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hello SWIPTV, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What do I do next?`,
  planPrice: (planLabel, devices, price) =>
    `Hello SWIPTV, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What do I do next?`,
  channels: 'Hello SWIPTV, can you tell me whether the channels I watch are in your line-up?',
  category: (name) => `Hello SWIPTV, I would like to know more about your ${name} section.`,
  freeTrial: 'Hello SWIPTV, I would like a free trial of the service.',
  reseller: (credits, price) =>
    credits
      ? `Hello SWIPTV, I want to buy the ${credits}-credit reseller pack (${price}).`
      : 'Hello SWIPTV, I would like to know how to become a reseller.',
  resellerDemo: 'Hello SWIPTV, could you show me the reseller panel before I buy credits?',
  footer: 'Hello SWIPTV, I would like to ask your team something.',
};
