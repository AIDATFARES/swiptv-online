/** Marketing content blocks. Every claim in this file must stay accurate for SWIPTV. */

/**
 * Content sections (homepage grid + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from every major league', text: 'League weekends, cup ties and international breaks. Each fixture is named in the guide, so you see the kick-off time before you open the channel.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, NHL and MLB', text: 'Network feeds and one-game-per-channel lists, which helps on an evening when a dozen fixtures start together.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sports', text: 'Race weekends, boxing nights and MMA cards are collected in separate groups so they are quick to find on the day.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A deep film catalogue', text: 'Recent releases and older favourites, arranged by genre inside a 200,000+ title VOD library. Every entry has a poster and a short synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Full series, one season at a time', text: 'Choose a show, then a season, then an episode. Begin at the pilot or carry on from where you paused yesterday.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A dedicated 4K section', text: 'Ultra HD channels and titles share one group, with Full HD versions beside them for older TVs or a weaker connection.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News at any hour', text: 'Domestic and foreign news channels on air day and night, from the early bulletin to live breaking coverage.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Big networks and local stations', text: 'The major networks and their regional affiliates, listed by city with the current programme and the one after it.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, cooking and music', text: 'Travel, nature, food, reality and music channels for the nights when nothing big is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children’s channels', text: 'Cartoons and kids’ programming sit in their own group, and most player apps let you lock the adult categories.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for the whole family', text: 'Animated features and all-ages movies on demand, ready for a lazy weekend afternoon.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from back home', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful when the household watches in more than one language.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Select 1, 2 or 3 screens and a 3, 6 or 12 month term on the [pricing page](/pricing/). Want to see it first? Request a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare plans' },
  { n: 2, title: 'Send your order on WhatsApp', text: 'The button opens a message that is already written. After payment is agreed, your [Xtream, M3U or MAG login](/support/getting-started/) is sent to you in that chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Set up and press play', text: 'Open the [guide for your device](/installation/), type in the login and the channel list fills in. If anything stops you, someone is online to help.', href: '/installation/', cta: 'Browse setup guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots (D:/iptv img/tv): app title bar cropped, upscaled
 * to 1920px wide and served without re-compression. Captions describe only
 * what is visible; the channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: '4K movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'sw-netflix-4k-series': [1920, 952], 'sw-anime-library': [1920, 951], 'sw-disney-series': [1920, 951],
  'sw-college-football-live': [1920, 951], 'sw-nba-summer-league': [1920, 946], 'sw-mlb-at-bat': [1920, 946],
  'sw-general-news-hour': [1920, 947], 'sw-world-news-live': [1920, 950], 'sw-sports-studio-talk': [1920, 946],
  'sw-f1-paddock': [1920, 946], 'sw-ucl-replay-night': [1920, 952], 'sw-ucl-replay-day': [1920, 950],
  'sw-hbo-drama': [1920, 918], 'sw-abc-morning-show': [1920, 980], 'sw-cbs-saturday-feature': [1920, 971],
  'sw-tsn-hockey': [1920, 968],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'studio', cat: 'sport', tag: 'Sports TV', image: S('sw-sports-studio-talk'), title: 'Premium sports packages, numbered', text: 'Sports channels listed one after another, with a studio analysis programme playing in the preview window.' },
  { id: 'hoops', cat: 'sport', tag: 'Basketball', image: S('sw-nba-summer-league'), title: 'Basketball with a channel per game', text: 'Each game has its own entry, and the preview shows the final moments of a summer-league match.' },
  { id: 'drama', cat: 'live', tag: 'Premium', image: S('sw-hbo-drama'), title: 'Premium drama channel', text: 'A period drama playing in the window, with the rest of the premium group listed on the left.' },
  { id: 'baseball', cat: 'sport', tag: 'Baseball', image: S('sw-mlb-at-bat'), title: 'Baseball, game by game', text: 'Channels named after the teams and first pitch times, with a batter at the plate in the live picture.' },
  { id: 'series-4k', cat: 'vod', tag: '4K series', image: S('sw-netflix-4k-series'), title: 'A shelf of Ultra HD series', text: 'Poster tiles showing year and rating for a 4K series category, next to a long list of other series groups.' },
  { id: 'hockey', cat: 'sport', tag: 'Hockey', image: S('sw-tsn-hockey'), title: 'Live hockey and the evening timeline', text: 'An NHL game on air, a sports channel list beside it and the programme strip underneath.' },
  { id: 'replay-night', cat: 'sport', tag: 'Soccer', image: S('sw-ucl-replay-night'), title: 'Club football replays', text: 'A replay channel with the match clock and the score shown in the corner of the picture.' },
  { id: 'morning', cat: 'live', tag: 'Networks', image: S('sw-abc-morning-show'), title: 'Regional stations of a national network', text: 'Local stations grouped by city, a breakfast show on air and a timeline of what follows.' },
  { id: 'anime', cat: 'vod', tag: 'Anime', image: S('sw-anime-library'), title: 'Anime shelf with poster tiles', text: 'Long-running series and fresh seasons side by side, every tile carrying a rating and a release year.' },
  { id: 'gridiron', cat: 'sport', tag: 'Football', image: S('sw-college-football-live'), title: 'College football on Saturday', text: 'One live game on a sports network, while the group lists other matchups with their start times.' },
  { id: 'world-news', cat: 'live', tag: 'World news', image: S('sw-world-news-live'), title: 'World news around the clock', text: 'A news category where each channel shows its current programme beside the live picture.' },
  { id: 'paddock', cat: 'sport', tag: 'Motorsport', image: S('sw-f1-paddock'), title: 'Race weekend from the paddock', text: 'A motorsport group with channels in several languages, showing a paddock interview before the start.' },
  { id: 'family-series', cat: 'vod', tag: 'Family', image: S('sw-disney-series'), title: 'Cartoons and family series', text: 'A family category ordered by date added, with animated and live-action artwork across the grid.' },
  { id: 'bulletin', cat: 'live', tag: 'News', image: S('sw-general-news-hour'), title: 'General entertainment at news time', text: 'A group of general channels, each naming its current programme, while an evening bulletin plays.' },
  { id: 'replay-day', cat: 'sport', tag: 'Soccer', image: S('sw-ucl-replay-day'), title: 'A full match replayed by day', text: 'Another club-football replay channel, caught mid-match with the scoreline along the top.' },
  { id: 'feature', cat: 'live', tag: 'Local TV', image: S('sw-cbs-saturday-feature'), title: 'A Saturday story on a local channel', text: 'A regional station running a weekend feature about a country store, with the next shows queued in the guide.' },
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
  { icon: 'spark', title: 'Up to 4K picture', text: 'A large share of channels and titles play in 4K Ultra HD, the rest in Full HD. What you actually see also depends on your device and on [your internet line](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'Built-in TV guide', text: 'The [EPG](/support/getting-started/#epg-guide) loads inside supported apps, so you can read the evening schedule instead of zapping blindly.' },
  { icon: 'devices', title: 'No new hardware needed', text: 'Install a player app on [a device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or PC.' },
  { icon: 'doc', title: 'Xtream, M3U or MAG', text: 'Pick the login style your app likes best. The [login types article](/support/getting-started/#login-types) explains which one goes with which app.' },
  { icon: 'grid', title: 'Sorted channel groups', text: 'Sport, news, films, kids and world TV are split by type and country, so the [line-up](/channels/) is simple to browse.' },
  { icon: 'screens', title: '1, 2 or 3 screens', text: 'Put the app on as many devices as you want. The [screens in your plan](/pricing/) limit only how many stream at the same time.' },
  { icon: 'chat', title: 'Real people on WhatsApp', text: 'Write to the [support team](/support/) any time of day. A person checks your setup and replies with a fix, not a template.' },
  { icon: 'gift', title: 'A free trial first', text: 'Ask for a [free trial](/free-trial/) and watch how the picture behaves on your own TV and connection before you pay.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Test before paying', text: 'A [free trial](/free-trial/) lets you try SWIPTV on your own screen with no payment up front.' },
  { icon: 'plans', title: 'Prices you can read', text: '[Every plan](/pricing/) states its term, its screens and its cost per month. No contract and no hidden add-ons.' },
  { icon: 'shield', title: '5-day refund window', text: 'When a technical fault blocks playback and support cannot solve it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Made for 3 regions', text: 'Designed for viewers in the USA, Canada and Europe, with channels gathered from all over the world.' },
];
