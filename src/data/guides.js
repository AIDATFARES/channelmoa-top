import { devices } from './devices';

/**
 * Setup guides, one per supported device.
 * Steps stay app-neutral: the ChannelMoa team tells each customer which login
 * type applies (Xtream Codes, M3U playlist or MAG portal) and which player
 * currently works best on their hardware.
 */

const loginStep = {
  title: 'Type in your ChannelMoa login',
  body: 'Use the [login type](/support/getting-started/#login-types) the team sent you: Xtream Codes (server address, username, password) or an M3U link. Enter every value slowly, because logins are case-sensitive and a single space after the password is the top cause of a “login failed” message.',
};

const firstLoadStep = {
  title: 'Wait for the first sync, then set favourites',
  body: 'The first login pulls in the channel list and the TV guide, which may take a minute or two. Once it ends, open a group, play a channel and star the ones you watch most.',
};

const sharedRequirements = [
  'A running ChannelMoa plan or free trial and the login the team sent on WhatsApp',
  'A steady internet line (on a TV a network cable is better than Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app claims my login is wrong',
    a: 'Type the details by hand rather than pasting them. Watch for capital letters and a zero that looks like the letter O, and check that the server address begins with “http://” and ends with its port. Still failing? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels stutter or pause',
    a: 'Restart the device and the router, use a cable if possible and stop big downloads on the same network. Make sure you stay within the screen count of [your plan](/pricing/). The article on [what 4K IPTV needs](/blog/what-4k-iptv-needs/) lists every step.',
  },
  {
    q: 'The TV guide is blank',
    a: 'Guide data can take a few minutes to arrive after the first login. If it stays empty, find “Refresh EPG” or “Update guide” in the app settings, or open the [troubleshooting page](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick turns nearly any TV with an HDMI port into a ChannelMoa screen. You download one player from the Amazon Appstore, enter your [login](/support/getting-started/#login-types) once, and the channel list is waiting each time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV logged in to an Amazon account'],
    steps: [
      { title: 'Go to Find, then Search', body: 'On the Fire TV home screen, move to Find and open Search. You can also hold the microphone button on the remote and say the name of the player.' },
      { title: 'Download the player', body: 'Open the app page, press Get or Download and wait until the button turns into Open. Not sure which player to choose? [Ask the team](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or shuts itself down', a: 'Go to Settings → Applications → Manage Installed Applications, pick the player and choose Clear cache, then Force stop. Restart the stick under Settings → My Fire TV → Restart. A nearly full stick is the usual reason, so remove apps you never open.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield fetch their players straight from Google Play. After the login, ChannelMoa behaves like a built-in TV app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device logged in to a Google account'],
    steps: [
      { title: 'Launch Google Play', body: 'On Google TV, open the Apps tab and pick Search for apps. Older Android TV models start the Google Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player the team recommended (see [getting started](/support/getting-started/#choosing-a-player)), press Install and then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs on its first screen', a: 'Open Settings → Apps, choose the player and clear its cache and data. Restart through Settings → System → Restart, then log in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and offer a store with many IPTV players. Some apps let you type the ChannelMoa login on the TV itself, others show a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow nearly the same path.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and logged in to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, go to Apps and use the magnifier to look for the player the team named.' },
      { title: 'Install and launch it', body: 'Choose Install, then Open. If the app shows a device ID or MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate the TV or log in', body: 'For apps with a device code, visit the player’s website on a phone or computer, enter the code and add your ChannelMoa M3U link or Xtream details. Other apps accept the login on the TV. You may also send the code to the [ChannelMoa team](/contact/) for a check.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'I cannot see the player in the store', a: 'Store catalogues vary by country and model year. Ask the team for another app that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as a simple workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs use webOS and the LG Content Store. Add a player there and ChannelMoa streams on the TV with no extra box. The steps are close to those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which some models label simply Apps.' },
      { title: 'Add the player', body: 'Search for the recommended player, choose Install and launch it from the home bar when it is ready.' },
      { title: 'Register the TV or log in', body: 'If the app displays a MAC address or device key, register it on the player’s website together with your ChannelMoa playlist. Otherwise enter the login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks jerky', a: 'Turn off TruMotion (motion smoothing) in the picture settings and use a network cable if you can. The article on [what 4K IPTV needs](/blog/what-4k-iptv-needs/) explains why a wired line holds steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, ChannelMoa plays inside an App Store player that you steer with the Siri Remote, which makes for a very tidy living-room setup. Guides for other devices live in the [setup hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current version of tvOS'],
    steps: [
      { title: 'Go to the App Store', body: 'From the home screen open the App Store and choose Search.' },
      { title: 'Get the player', body: 'Find the suggested player, select Get and open it when the download completes.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not start after a tvOS update', a: 'Hold the TV button and pick Restart, or go to Settings → System → Restart. If that fails, delete and reinstall the app, and [tell the team](/contact/) if it keeps happening.' },
    ],
  },
  mag: {
    intro:
      'A MAG box needs no app. It loads ChannelMoa from a portal that recognises the box by its MAC address. The team links the box to your plan and sends a [portal address](/support/getting-started/#login-types) to type into the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address printed on the sticker under the box (it usually starts with 00:1A:79)'],
    steps: [
      { title: 'Send the MAC address', body: 'Message the MAC address from the sticker to ChannelMoa [on WhatsApp](/contact/). The team attaches it to your plan and replies with your portal URL.' },
      { title: 'Go to the portal settings', body: 'On the box, open Settings → System settings → Servers → Portals.' },
      { title: 'Add the portal', body: 'Call Portal 1 “ChannelMoa”, type the portal URL exactly as received and press OK.' },
      { title: 'Restart the box', body: 'Choose Restart portal, or unplug the box for ten seconds. The ChannelMoa channel list loads as it boots.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” shows at start-up', a: 'Compare the MAC address you sent with the sticker, character by character, look for typos in the portal URL and restart. The [login types article](/support/getting-started/#login-types) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, ChannelMoa goes wherever you go on iPhone and iPad: the kitchen, the garden or a hotel abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the suggested player and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Centre and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings → Mobile Data (Cellular) and allow the player to use data. Live TV eats a lot of it, and the article on [what 4K IPTV needs](/blog/what-4k-iptv-needs/) has tips to cut usage.' },
    ],
  },
  android: {
    intro: 'Google Play carries plenty of IPTV players for Android phones and tablets, so ChannelMoa follows you wherever you have a [steady connection](/blog/what-4k-iptv-needs/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, search for the recommended player and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel plays to send it to the TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen turns off', a: 'Open Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can use a dedicated IPTV player from the Microsoft Store or load the playlist into a media player such as VLC. The [Mac guide](/installation/mac/) runs along almost the same lines.',
    requirements: ['A PC with Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the suggested IPTV player from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, log in as described in the next step. In VLC, choose Media → Open Network Stream, paste your [M3U link](/support/getting-started/#login-types) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays one channel and nothing else', a: 'Open View → Playlist (Ctrl + L) to list every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac you can watch ChannelMoa in a native Mac App Store player or open the playlist in VLC, much as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent version of macOS'],
    steps: [
      { title: 'Choose a player', body: 'Install the recommended player from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your ChannelMoa login. In VLC, choose File → Open Network, paste your [M3U link](/support/getting-started/#login-types) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window → Playlist to list every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS refuses to open the app', a: 'Apps from outside the App Store may need approval under System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask the team](/contact/) if unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to set up IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `What is the best player app for ${d.short}?`,
          a: 'Apps change often, so the [ChannelMoa team](/contact/) names one that works well on your exact model right now. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Is ${d.short} covered by the same plan as my other devices?`,
          a: 'Yes. Put the player on every device you own. The number that may stream together depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
