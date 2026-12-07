export const faqCategories = [
  {
    id: 'basics',
    title: 'About SWIPTV',
    items: [
      { q: 'What is SWIPTV, in plain words?', a: 'SWIPTV is an IPTV subscription that delivers television through your internet line. There is no dish and no cable box: a player app on your Smart TV, stick, phone or computer opens the channels. One login gives you 50,000+ live channels plus 200,000+ VOD movies and series, and every device has its own [install guide](/installation/).' },
      { q: 'Is the name SWIPTV or SW IPTV?', a: 'It is written SWIPTV, one word, though plenty of people type SW IPTV, Swiptv, SW TV or SWIPTV IPTV in the search bar. Every one of those spellings brings you to this same service and this same website.' },
      { q: 'What does every plan include?', a: 'Each plan has the complete line-up: 50,000+ live channels, 200,000+ VOD movies and series, 4K and Full HD streams and an EPG TV guide. Plans differ only in length and in how many screens may play together. The [channels page](/channels/) shows how it is organised.' },
      { q: 'Do I need a satellite dish, an aerial or a cable box?', a: 'None of them. You need an internet connection, a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Is there a free trial?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can check the picture on your own TV and connection before paying.' },
      { q: 'Where can I use SWIPTV?', a: 'The service is designed for homes in the USA, Canada and Europe, while its channels come from many countries. Living somewhere else? [Ask the team](/contact/) first and you will get an honest answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long are the plans?', a: 'Choose 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) lists the full price of every option and its cost per month.' },
      { q: 'What is a screen?', a: 'A screen is one device that is streaming right now. You can install the app on as many devices as you like, and the plan sets how many may play at once.' },
      { q: 'Is a 2-screen plan cheaper than two single plans?', a: 'Yes. A 2-screen plan costs 10% less than two 1-screen plans of the same length.' },
      { q: 'Can I add a screen or extend later?', a: 'Usually yes. [Contact us](/contact/) with your current plan and the team explains how to add a screen or add more time.' },
      { q: 'Does my plan renew on its own?', a: 'No. This website stores no card details, so nothing renews automatically. You choose when to renew, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can play SWIPTV?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) has the details.' },
      { q: 'Which player app should I choose?', a: 'That depends on the device. When you order, the team names a player that currently works well on your model. The [login types article](/support/getting-started/#login-types) explains what each kind of app needs.' },
      { q: 'Does it work when I travel?', a: 'Yes. The login works on any internet connection, at home or abroad, provided you stay within the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and logging in',
    items: [
      { q: 'How does my login reach me?', a: 'Once the order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address in your WhatsApp chat.' },
      { q: 'Is the setup hard?', a: 'It is not. Install a player, type in the login and wait for the first load. Each [install guide](/installation/) takes a few minutes, and the team can guide you live if you prefer.' },
      { q: 'Is a TV guide part of SWIPTV?', a: 'Yes. The EPG is included and appears in apps that support it, showing what is on now and what comes next. The [EPG help article](/support/getting-started/#epg-guide) explains how it loads.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your selection from the [pricing page or the order form](/order/). The team confirms the payment options and switches your line on inside WhatsApp. The website itself never takes a payment.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and the team cannot solve it within 5 days of purchase, you may ask for a refund. The [refund policy](/refund-policy/) has the full wording.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'What internet speed do I need?', a: 'Allow roughly 10 Mbps for each Full HD stream and 25 Mbps or more for each 4K stream. A network cable is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) walks through each check in order.' },
      { q: 'One channel will not open. What now?', a: 'Open two other channels to rule out your line, restart the app, then [send us the channel name](/contact/). More ideas are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When is support available?', a: 'All day and night. People reply to WhatsApp messages 24/7 about setup, playback and your account.' },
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
  { q: 'Does the trial cost anything?', a: 'No. You give no card details and pay nothing. Your test access is sent to you on WhatsApp.' },
  { q: 'What should I check during the trial?', a: 'Open live channels, read the TV guide and judge the picture on your own device and internet line. List the channels you care about in the form, and read our [plan-choosing guide](/blog/choose-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial ends?', a: 'You are not charged. If you liked it, pick a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Select “MAG portal” in the form and send the MAC address from the label under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What does a credit buy?', a: 'One credit covers one month of service on one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who sets the price my clients pay?', a: 'You do. Charge what your market will bear, and use the [profit calculator](/reseller/#calculator) for a quick margin estimate.' },
  { q: 'How do I receive my panel?', a: 'Pick a credit pack and send the request on WhatsApp. When payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I look at the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows you how lines are created and renewed.' },
  { q: 'Who helps my customers?', a: 'You are the first contact for your clients. SWIPTV supports you, the reseller, on WhatsApp around the clock, and your clients can follow the public [install guides](/installation/).' },
];
