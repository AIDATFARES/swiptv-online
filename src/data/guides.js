import { devices } from './devices';

/**
 * Install guides, one per supported device.
 * Steps stay app-neutral: the SWIPTV team tells each customer which login
 * type applies (Xtream Codes, M3U playlist or MAG portal) and which player
 * currently runs best on their hardware.
 */

const loginStep = {
  title: 'Type in your SWIPTV login',
  body: 'Enter the [login type](/support/getting-started/#login-types) we sent: Xtream Codes (server address, username, password) or an M3U link. Logins are case-sensitive, so go slowly. A stray space after the password is the number one cause of a “login failed” message.',
};

const firstLoadStep = {
  title: 'Wait for the first sync, then save favourites',
  body: 'On first sign-in the app downloads the channel list and the TV guide, which can take a minute or two. Once it finishes, open any group, start a channel and star the ones you watch most.',
};

const sharedRequirements = [
  'A live SWIPTV plan or free trial, and the login the team sent you on WhatsApp',
  'A stable internet connection (on a TV, a network cable beats Wi-Fi)',
  'A little free storage for a single player app',
];

const sharedFixes = [
  {
    q: 'The app rejects my login',
    a: 'Type the details by hand instead of pasting. Look for capital letters and for a zero typed as the letter O, and check that the server address begins with “http://” and ends with its port number. Still stuck? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or stutter',
    a: 'Restart the device and the router, plug in a cable if possible and pause large downloads on the same network. Also confirm that you stay within the screen count of [your plan](/pricing/). The [buffering guide](/blog/fix-iptv-buffering/) lists each step.',
  },
  {
    q: 'The TV guide is blank',
    a: 'Guide data can take a few minutes to arrive after the first sign-in. If it stays empty, look for “Refresh EPG” or “Update guide” in the app settings, or open the [troubleshooting page](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick makes nearly any TV with an HDMI socket a SWIPTV screen. You download one player from the Amazon Appstore, enter your [login](/support/getting-started/#login-types) a single time, and the channel list is waiting every time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition television signed in to an Amazon account'],
    steps: [
      { title: 'Open Find, then Search', body: 'On the Fire TV home screen, move to Find and pick Search. You can also hold the microphone button on the remote and say the name of the player.' },
      { title: 'Get the player', body: 'Open the app page, press Get or Download and wait for the button to turn into Open. Not sure which player to choose? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or shuts itself', a: 'Open Settings → Applications → Manage Installed Applications, select the player, then Clear cache and Force stop. Restart the stick under Settings → My Fire TV → Restart. A nearly full stick is the usual culprit, so remove apps you no longer use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and the NVIDIA Shield install players directly from Google Play. Once you are logged in, SWIPTV behaves like a built-in TV app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Launch Google Play', body: 'On Google TV, open the Apps tab and pick Search for apps. On older Android TV versions, start the Google Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team suggested (see [getting started](/support/getting-started/#choosing-a-player)), press Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs on its splash screen', a: 'Open Settings → Apps, choose the player and clear its cache and data. Restart from Settings → System → Restart, then log in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and offer a store with many IPTV players. Some apps take your SWIPTV login on the TV itself, while others show a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow a very similar path.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Go to Apps in Smart Hub', body: 'Press Home on the remote, move to Apps and use the magnifier to search for the player our team named.' },
      { title: 'Install, then open', body: 'Choose Install, then Open. If the app displays a device ID or MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or PC, enter the code and add your SWIPTV M3U link or Xtream details. Other apps let you log in on the TV. You can also send the code to the [SWIPTV team](/contact/) for a check.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'Store catalogues vary by country and model year. Ask us for another app that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG televisions run webOS and use the LG Content Store. Install a player from there and SWIPTV plays on the TV with no extra box. The steps are close to the ones for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which some models label simply Apps.' },
      { title: 'Install the player', body: 'Search for the player we recommended, choose Install and launch it from the home bar when it is ready.' },
      { title: 'Register the TV or log in', body: 'If the app shows a MAC address or device key, register it on the player’s website along with your SWIPTV playlist. Otherwise just type the login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks jerky', a: 'Turn off TruMotion (motion smoothing) in the picture settings and use a network cable if you can. The [buffering guide](/blog/fix-iptv-buffering/) explains why a wire is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'SWIPTV plays on Apple TV inside an App Store player that you control with the Siri Remote, which makes for a clean living-room setup. Guides for other devices live in the [install hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K running a current tvOS version'],
    steps: [
      { title: 'Open the App Store', body: 'From the home screen, open the App Store and select Search.' },
      { title: 'Download the player', body: 'Look for the player we suggested, press Get and open it once it has downloaded.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not launch after a tvOS update', a: 'Hold the TV button and pick Restart, or go to Settings → System → Restart. If that does not help, delete the app and install it again, and [tell us](/contact/) if the problem comes back.' },
    ],
  },
  mag: {
    intro:
      'A MAG box needs no app. It loads SWIPTV from a portal that knows the box by its MAC address. We link the box to your plan and send you a [portal address](/support/getting-started/#login-types) to enter in the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the sticker under the box (it normally starts with 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Message the MAC address from the sticker to SWIPTV [on WhatsApp](/contact/). We attach it to your plan and reply with your portal URL.' },
      { title: 'Open the portal settings', body: 'On the box, go to Settings → System settings → Servers → Portals.' },
      { title: 'Add the portal', body: 'Call Portal 1 “SWIPTV”, type the portal URL exactly as we sent it and press OK to save.' },
      { title: 'Restart the box', body: 'Select Restart portal, or unplug the box for ten seconds. The SWIPTV channel list loads as it boots.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” shows on start-up', a: 'Compare the MAC address you sent with the sticker one character at a time, look for typos in the portal URL and restart. The [login types article](/support/getting-started/#login-types) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With a player from the App Store, SWIPTV goes everywhere on your iPhone or iPad: the kitchen, the garden or a hotel abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Centre and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings → Mobile Data (Cellular) and let the player use data. Live TV consumes a lot of it, and the [buffering guide](/blog/fix-iptv-buffering/) has ideas for cutting usage.' },
    ],
  },
  android: {
    intro: 'Google Play offers many IPTV players for Android phones and tablets, so SWIPTV can follow you anywhere with a [steady connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Get a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon during a channel to send the picture to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen goes dark', a: 'Open Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can use a dedicated IPTV player from the Microsoft Store, or load the playlist into a media player such as VLC. The [Mac guide](/installation/mac/) follows nearly the same steps.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, pick Media → Open Network Stream, paste your [M3U link](/support/getting-started/#login-types) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays only one channel', a: 'Open View → Playlist (Ctrl + L) to list every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac you can watch SWIPTV in a native player from the Mac App Store, or open the playlist in VLC, exactly as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS version'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your SWIPTV login. In VLC, choose File → Open Network, paste your [M3U link](/support/getting-started/#login-types) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window → Playlist to list every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval under System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you are unsure.' },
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
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player works best on ${d.short}?`,
          a: 'Apps change often, so the [SWIPTV team](/contact/) names one that runs well on your exact model today. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Is one plan enough for ${d.short} and my other devices?`,
          a: 'Yes. Install the player on every device you own. The number that may stream together depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
