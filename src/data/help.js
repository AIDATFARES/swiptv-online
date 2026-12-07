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
    seoTitle: 'SWIPTV | Getting Started: Order, Login Types & EPG',
    metaDescription: 'SWIPTV: the best IPTV subscription from first order to first channel, covering Xtream or M3U logins, the EPG guide and 50,000+ live channels.',
    intro: 'What you need on day one, from picking a plan to watching your first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Choose your screens and months on the [pricing page](/pricing/) or use the [order form](/order/). Each one opens WhatsApp with your selection already typed, so you only press send.',
          'Someone from the team answers in the chat, confirms the price and the payment method, then activates your line. The website never takes money from you.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U and MAG portal',
        body: [
          'Your login comes in one of three shapes. **Xtream Codes** is a server address plus a username and password. An **M3U link** is a playlist address accepted by most players. A **MAG portal** is a web address you type into a MAG box.',
          'Xtream Codes is normally the smoothest, because the app fetches channel groups, the TV guide and the VOD library together. An M3U link is a handy fallback for desktop players such as VLC.',
        ],
      },
      {
        slug: 'epg-guide',
        title: 'What the EPG TV guide does',
        body: [
          'EPG means electronic programme guide: the grid that lists what is playing now and next on every channel. SWIPTV includes it, and it shows up in each app that can read guide data.',
          'It can take a few minutes to fill after your first sign-in. If it stays blank, use the refresh option in the player settings or read the [empty guide fix](/support/troubleshooting/#empty-guide).',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'SWIPTV plays inside third-party player apps. The best one varies by device, so the team names a player that works well on your model right now.',
          'Install it, then follow the [guide for your device](/installation/). The same player can sit on several devices; your plan decides how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Enter the login exactly as sent. It is case-sensitive, and a trailing space triggers an error. The first sync downloads the channel list and the guide, which may take a minute or two.',
          'When it ends, star the channels you watch most so they sit at the top of the list.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial runs',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and a few channels you want to test. It opens WhatsApp with those answers ready.',
          'The team replies with a trial login. It costs nothing, and you pick a plan only if you are happy. Our [plan guide](/blog/choose-iptv-plan/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'SWIPTV | IPTV Troubleshooting: Buffering & Login Fixes',
    metaDescription: 'SWIPTV troubleshooting for the best IPTV subscription experience: fast fixes for buffering, login errors, a blank TV guide, dead channels and app crashes.',
    intro: 'Fast fixes for the problems we see most often. If they do not work, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels freeze or buffer',
        body: [
          'Restart the device and the router, then swap Wi-Fi for a network cable. Stop large downloads, game updates and other streams in the house.',
          'Also check that you are inside your plan’s screen count: a phone or a second TV left playing still counts. The [buffering guide](/blog/fix-iptv-buffering/) covers every check.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app refuses my login',
        body: [
          'Type the details again by hand. Watch for capital letters, a zero confused with the letter O, and a missing “http://” or port number in the server address.',
          'If the error persists, send the [team](/contact/) a photo of the screen. We will check your line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide is empty',
        body: [
          'Guide data often arrives a few minutes after the first sign-in. Open the player settings, look for “Refresh EPG” or “Update guide” and run it once.',
          'Some apps load the guide only with an Xtream Codes login. If you use an M3U link, ask us whether another login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Just one channel fails',
        body: [
          'Open two or three others. If they play, the fault is with that single channel, so send us its exact name and group.',
          'If nothing plays, restart the app and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a nearly full stick is the typical cause.',
          'If it still shuts down, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'SWIPTV | Billing Help: Renewals, Extra Screens & Refunds',
    metaDescription: 'SWIPTV billing help for the best IPTV subscription value: how renewals, extra screens and the 5-day refund work. Plans from $35, no auto-renewal.',
    intro: 'Renewals, upgrades, refunds and how to keep your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans never renew themselves, because this website holds no card details. Message the team before your plan ends and choose the next term in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen? Send your current plan to the [team](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault blocks playback and support cannot fix it within 5 days of purchase, you may ask for a refund. The conditions are written in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is meant for your own household. Do not post it online or pass it around: shared lines can be suspended, and extra viewers use up your screens.',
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
