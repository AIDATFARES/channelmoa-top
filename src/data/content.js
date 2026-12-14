/** Marketing content blocks. Every claim in this file must stay accurate for ChannelMoa. */

/**
 * Content sections (homepage grid + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from many leagues', text: 'Domestic leagues, European cup nights and international breaks. Kick-off times appear in the guide well before the whistle.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, MLB and NHL', text: 'Sports networks and single-game channels side by side, so one fixture is easy to find on an evening with a dozen games.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sport', text: 'Grand prix weekends, boxing cards and MMA events have their own groups, which makes them quick to open when they air.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A deep film library', text: 'New releases, classics and genre shelves inside a 200,000+ title VOD library, each with a poster and a short summary.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series, season by season', text: 'Choose a show, choose a season, press play. Begin at episode one or carry on from last night.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A shelf just for 4K', text: 'Ultra HD channels and titles are collected in one place, with Full HD versions nearby for slower lines or older TVs.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'National and international news channels that run day and night, from the morning bulletin to breaking coverage.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Big networks and their regional stations, listed city by city with the current show and the one that follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentary, cooking and music', text: 'Travel, food, nature, reality and music channels for the evenings when no big match is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children’s channels', text: 'Cartoon and kids’ channels sit in their own group, and most player apps let you hide the adult groups.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for the whole family', text: 'Animated features and family-friendly titles in the on-demand library for a lazy Sunday on the sofa.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'TV from back home', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful for households that watch in two languages.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Select 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Would you rather test first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare the plans' },
  { n: 2, title: 'Send the order on WhatsApp', text: 'The button opens a message that is already written. After payment is agreed, your [Xtream, M3U or MAG login](/support/getting-started/#login-types) arrives in that same chat.', href: '/order/', cta: 'Use the order form' },
  { n: 3, title: 'Install and press play', text: 'Follow the [guide for your device](/installation/), type in the login and the channel list loads. If you get stuck, the team is online.', href: '/installation/', cta: 'Open the setup guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots (D:/iptv img/player), upscaled to 1920px wide and
 * served without re-compression. Captions describe only what is visible; the
 * channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: 'Films & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'cm-posters': [1920, 1023], 'cm-news-live': [1920, 1027], 'cm-soccer': [1920, 1021], 'cm-network': [1920, 1025],
  'cm-gridiron': [1920, 1029], 'cm-baseball': [1920, 1018], 'cm-news-desk': [1920, 1021], 'cm-movie-mercy': [1920, 1021],
  'cm-movie-spider': [1920, 1017], 'cm-movie-outcome': [1920, 1016],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 1020];

export const screens = [
  { id: 'soccer', cat: 'sport', tag: 'Football', image: S('cm-soccer'), title: 'A league match with the sports list beside it', text: 'A football match in the player window, a column of sports channels on the left and the match clock in the corner of the picture.' },
  { id: 'posters', cat: 'vod', tag: 'Films', image: S('cm-posters'), title: 'A VOD shelf made of poster tiles', text: 'A movie category with rows of poster tiles showing year and rating, beside a long list of other film groups.' },
  { id: 'news-live', cat: 'live', tag: 'News', image: S('cm-news-live'), title: 'A live news channel inside its group', text: 'A news channel playing in the window while the list on the left shows the other stations of the same group.' },
  { id: 'gridiron', cat: 'sport', tag: 'American football', image: S('cm-gridiron'), title: 'An NFL game on a replay channel', text: 'A gridiron game with the score bug in the corner and a package of numbered replay channels to the left.' },
  { id: 'network', cat: 'live', tag: 'Networks', image: S('cm-network'), title: 'A network’s local stations, city by city', text: 'Regional stations from one big network listed by city, with a scenic clip playing and the guide timeline underneath.' },
  { id: 'baseball', cat: 'sport', tag: 'Baseball', image: S('cm-baseball'), title: 'Baseball channels grouped by team', text: 'A pitcher in the live window next to a list of baseball channels, each named after the teams and the first pitch.' },
  { id: 'news-desk', cat: 'live', tag: 'Entertainment', image: S('cm-news-desk'), title: 'An entertainment channel with its schedule', text: 'A drama scene playing from a general-entertainment group, with the programme details shown under the picture.' },
  { id: 'mercy', cat: 'vod', tag: 'Film', image: S('cm-movie-mercy'), title: 'A feature film in the full player', text: 'A film playing in the full player, with the category list on the left and the playback bar along the bottom.' },
  { id: 'spider', cat: 'vod', tag: 'Film', image: S('cm-movie-spider'), title: 'A superhero film, opened from the VOD list', text: 'A VOD movie opened from the 4K movies category, showing the title, the progress bar and the playback buttons.' },
  { id: 'outcome', cat: 'vod', tag: 'Film', image: S('cm-movie-outcome'), title: 'A recent drama from an Apple-style movie group', text: 'A drama film paused on a close-up, with the movie group list still visible on the left side of the app.' },
];

/** Posters for the two drifting rows (files in /images/posters). */
const P = (n) => `/images/posters/poster-${String(n).padStart(2, '0')}.webp`;
export const posterRows = [
  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(P),
  [11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map(P),
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Up to 4K picture', text: 'Many channels and titles stream in 4K Ultra HD and the rest in Full HD. What you actually see also depends on your device and [your internet line](/blog/what-4k-iptv-needs/).' },
  { icon: 'epg', title: 'A real programme guide', text: 'The [EPG guide](/support/getting-started/#epg-guide) loads in supported apps, so you can read tonight’s schedule instead of zapping blindly.' },
  { icon: 'devices', title: 'Runs on what you own', text: 'Add a player app to a [device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login types', text: 'Xtream Codes, an M3U link or a MAG portal. The [login types article](/support/getting-started/#login-types) shows which fits which app.' },
  { icon: 'grid', title: 'Channels in tidy groups', text: 'Sport, news, films, kids and world TV are sorted by type and country, so the [channel line-up](/channels/) stays easy to browse.' },
  { icon: 'screens', title: '1, 2 or 3 screens', text: 'Put the app on as many devices as you wish. The [screen count of your plan](/pricing/) is how many play at the same moment.' },
  { icon: 'chat', title: 'Humans on WhatsApp', text: 'Write to the [support team](/support/) at any hour. A real person looks at your setup and replies with a fix.' },
  { icon: 'gift', title: 'Test before you pay', text: 'Ask for a [free trial](/free-trial/) and see how the picture holds up on your own TV and connection first.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial first', text: 'A [free trial](/free-trial/) lets you test ChannelMoa on your own screen before paying anything.' },
  { icon: 'plans', title: 'Prices you can read', text: '[Each plan](/pricing/) states its length, its screens and its monthly cost. No contract and no surprise extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot solve it, the [refund policy](/refund-policy/) covers the first 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Built for viewers in the USA, Canada and Europe, with channels collected from every part of the world.' },
];
