export const faqCategories = [
  {
    id: 'basics',
    title: 'About ChannelMoa',
    items: [
      { q: 'What exactly is ChannelMoa?', a: 'ChannelMoa is an IPTV subscription. Television arrives over your internet line and plays inside a player app on a Smart TV, a streaming stick, a phone or a computer, so no dish or cable box is involved. One login unlocks 50,000+ live channels and 200,000+ VOD movies and series, and every device has its own [setup guide](/installation/).' },
      { q: 'Is it ChannelMoa, Channel Moa or ChannelMOA?', a: 'All three lead to us. The brand is written ChannelMoa, but plenty of people search for Channel Moa, ChannelMOA or ChannelMoa IPTV, and they all land on this website. The name, the plans and the team stay the same whichever way you type it.' },
      { q: 'What does a plan include?', a: 'Each plan opens the whole line-up: 50,000+ live channels, 200,000+ VOD movies and series, 4K and Full HD streams and an EPG programme guide. Plans only differ in length and in how many screens can play together. The [channels page](/channels/) shows how the line-up is arranged.' },
      { q: 'Do I need a dish, an aerial or a cable box?', a: 'None of them. You need an internet connection, a [compatible device](/devices/), a player app and the login the team sends you.' },
      { q: 'Is there a free trial?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge picture quality on your own TV and your own connection before paying.' },
      { q: 'Where is the service meant to be used?', a: 'It is built for homes in the USA, Canada and Europe, while the channel list gathers stations from around the world. Living somewhere else? [Ask the team](/contact/) first and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'What plan lengths exist?', a: 'You can choose 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) lists the full price of every combination together with its cost per month.' },
      { q: 'What is a screen?', a: 'A screen is one device that is playing right now. The app can sit on as many devices as you want, and the plan decides how many of them stream together.' },
      { q: 'Is a 2-screen plan cheaper than two single plans?', a: 'Yes. Two screens cost 10% less than buying two 1-screen plans of the same length.' },
      { q: 'Can I add a screen or extend later?', a: 'Usually yes. [Message the team](/contact/) with your current plan and they explain how to add a screen or extend the length.' },
      { q: 'Does the plan renew on its own?', a: 'No. The website keeps no card details, so nothing renews automatically. You choose when to renew, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can I use?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) has the details.' },
      { q: 'Which player app is the right one?', a: 'That depends on the device. When you order, the team names a player that currently runs well on your model, and the [login types article](/support/getting-started/#login-types) explains what each kind of app needs.' },
      { q: 'Does it work when I travel?', a: 'Yes. The login works on any internet connection, at home or abroad, as long as you stay within the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How is the login delivered?', a: 'Once the order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address in the WhatsApp chat.' },
      { q: 'Is setup hard?', a: 'No. You install a player, type in the login and wait for the first load. Each [setup guide](/installation/) takes only minutes, and the team can talk you through it live.' },
      { q: 'Is there a TV guide?', a: 'Yes. The EPG is included and appears in apps that read guide data, showing what is on now and next. The [EPG article](/support/getting-started/#epg-guide) explains how it works.' },
      { q: 'Can I use the login on several devices?', a: 'You can install the app on several devices and sign in on each. The screen count of your plan only limits how many play at the same moment.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and switches your line on inside WhatsApp. This website never takes payment itself.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and the team cannot solve it within 5 days of purchase, you can request a refund. The [refund policy](/refund-policy/) has the details.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How fast must my internet be?', a: 'Plan on roughly 10 Mbps for each Full HD stream and 25 Mbps or more for each 4K stream. A network cable is steadier than Wi-Fi. The article on [what 4K IPTV needs](/blog/what-4k-iptv-needs/) goes through each check.' },
      { q: 'A single channel will not open. What now?', a: 'Open two other channels to rule out your connection, restart the app, then [send the channel name](/contact/). More fixes sit on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'At any hour. Someone answers WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial truly free?', a: 'Yes. No card details are asked for and nothing is charged. The team sends your test access over WhatsApp.' },
  { q: 'What should I check during it?', a: 'Open live channels, the TV guide and a film on your own device and connection. List the channels you care about in the form, and read the [free trial testing guide](/blog/test-iptv-free-trial/) for a full checklist.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is charged. If you liked what you saw, pick a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Choose “MAG portal” in the form and send the MAC address printed under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit pays for one month of service on one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who sets my client prices?', a: 'You do. Charge what your market accepts, and try the [margin calculator](/reseller/#calculator) for a quick estimate.' },
  { q: 'How do I get the panel?', a: 'Choose a credit bundle and send the request on WhatsApp. When payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who helps my customers?', a: 'You are their first contact. ChannelMoa supports you, the reseller, on WhatsApp around the clock, and your clients can read the public [setup guides](/installation/).' },
];
