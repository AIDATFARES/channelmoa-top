/**
 * ChannelMoa: central business configuration.
 *
 * Every claim the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * instead of guessing. Only enter facts that are true for ChannelMoa.
 */

export const site = {
  name: 'ChannelMoa',
  shortName: 'ChannelMoa',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Channel Moa', 'ChannelMOA', 'Channel MOA', 'ChannelMoa IPTV', 'Channel Moa IPTV', 'Moa TV', 'channelmoa.top'],
  /** Date of the last meaningful content update, used as the sitemap lastmod. */
  contentUpdated: '2026-12-14',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.channelmoa.top',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'An IPTV subscription for live sport, films and series in up to 4K.',
  description:
    'ChannelMoa is an IPTV subscription for viewers in the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD movies and series, EPG, 1 to 3 screens and WhatsApp support 24/7.',
  ogImage: '/og/channelmoa-share.png',
  themeColor: '#1b1222',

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
  general: 'Hi ChannelMoa, can you tell me more about your IPTV plans?',
  header: 'Hello ChannelMoa, I have a quick question before I order.',
  support: 'Hello ChannelMoa, I am stuck during setup and need help.',
  help: (topic) => `Hello ChannelMoa, I read "${topic}" in the help centre but the problem is still there.`,
  installation: (device) => `Hello ChannelMoa, can you walk me through the setup on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hi ChannelMoa, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What should I do next?`,
  planPrice: (planLabel, devices, price) =>
    `Hi ChannelMoa, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What should I do next?`,
  channels: 'Hello ChannelMoa, can you check if the channels I watch are on your line-up?',
  category: (name) => `Hello ChannelMoa, tell me more about the ${name} part of your line-up.`,
  freeTrial: 'Hello ChannelMoa, I want to test the service with a free trial.',
  reseller: (credits, price) =>
    credits
      ? `Hello ChannelMoa, I am looking at the ${credits}-credit reseller bundle (${price}).`
      : 'Hello ChannelMoa, I want to know how reselling works.',
  resellerDemo: 'Hello ChannelMoa, can I see the reseller panel before buying credits?',
  footer: 'Hello ChannelMoa, I have a question for the team.',
};
