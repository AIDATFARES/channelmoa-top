/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'ChannelMoa Getting Started: Ordering, Logins and EPG',
    metaDescription: 'ChannelMoa getting started: how the best IPTV subscription works day one, from ordering and the Xtream or M3U login to the EPG guide and 50,000+ channels.',
    intro: 'What to know on day one, from choosing a plan to opening your first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How ordering works',
        body: [
          'Choose your screens and months on the [pricing page](/pricing/) or use the [order form](/order/). Both open WhatsApp with your choice already written, so you only press send.',
          'Someone from the team answers in the chat, confirms the price and the payment options, then switches your line on. The website itself never charges you.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U and MAG portal',
        body: [
          'Your login comes in one of three forms. **Xtream Codes** means a server address plus a username and a password. An **M3U link** is a playlist address that most players take. A **MAG portal** is a web address you enter on a MAG box.',
          'Xtream Codes is normally the smoothest, because the app loads channel groups, the TV guide and the VOD library in one step. An M3U link is the easy fallback for desktop players like VLC.',
        ],
      },
      {
        slug: 'epg-guide',
        title: 'What the EPG TV guide does',
        body: [
          'EPG stands for electronic programme guide: the grid that shows what is on now and next for each channel. It comes with every plan and shows up in any app that can read guide data.',
          'The grid can need a few minutes to fill after the first login. If it stays blank, use the refresh option in the player settings, or read the [empty guide fix](/support/troubleshooting/#empty-guide).',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'ChannelMoa plays inside third-party player apps. The best one depends on your device, so the team names an app that runs well on your model at the moment.',
          'Install it, then follow the [guide for your device](/installation/). The player can sit on several devices; your plan sets how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Enter the login exactly as sent. It is case-sensitive, and a stray space at the end causes an error. The first sync downloads the channel list and the guide, which can take a minute or two.',
          'When it finishes, mark the channels you watch most as favourites so they sit at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'Steps of the free trial',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and a few channels to test. It opens WhatsApp with the answers ready to send.',
          'The team replies with a trial login. It costs nothing, and you pick a plan only if you are happy. The [free trial testing guide](/blog/test-iptv-free-trial/) lists what to check.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'ChannelMoa Troubleshooting: Buffering and Login Fixes',
    metaDescription: 'ChannelMoa troubleshooting for the best IPTV subscription: fixes for buffering, login errors, an empty TV guide, a dead channel or app crashes, help 24/7.',
    intro: 'Fast fixes for the problems people report most. If none of them works, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels freeze or buffer',
        body: [
          'Restart the device and the router, then swap Wi-Fi for a network cable. Pause large downloads, game updates and other streams in the house.',
          'Check the screen count as well, because a phone or second TV left playing still counts. The article on [what 4K IPTV needs](/blog/what-4k-iptv-needs/) goes through each check in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app refuses my login',
        body: [
          'Type the details again by hand. Look out for capital letters, the digit 0 against the letter O, and a missing “http://” or port number in the server address.',
          'If the error remains, send the [team](/contact/) a photo of the screen. They can check your line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide shows nothing',
        body: [
          'Guide data often arrives a few minutes after the first login. Open the player settings, find “Refresh EPG” or “Update guide” and run it once.',
          'Some apps load the guide only with an Xtream Codes login. If you use an M3U link, ask the team whether another login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Just one channel fails',
        body: [
          'Open two or three other channels. If they play, the fault is with that one channel, so send its exact name and group to the team.',
          'If nothing plays, restart the app and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player closes by itself',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick a full stick is the usual cause.',
          'If it keeps closing, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'ChannelMoa Billing Help: Renewals, Screens and Refunds',
    metaDescription: 'ChannelMoa billing help for the best IPTV subscription: renewals, extra screens and the 5-day refund window. Plans from $35 and no automatic renewal.',
    intro: 'Renewals, upgrades, refunds and how to keep your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans never renew by themselves, because this website holds no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding one more screen',
        body: [
          'If you need an extra screen, send your current plan to the [team](/contact/) and they explain how it is added to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'When a technical fault blocks playback and support cannot fix it within 5 days of purchase, you may request a refund. The terms are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login to yourself',
        body: [
          'The login is meant for your own household. Do not post it online or pass it around: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];


export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
