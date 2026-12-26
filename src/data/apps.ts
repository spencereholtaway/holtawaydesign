// Every app on the site, in one list. The footers, /links, /apps.json and the
// App Store buttons all read from here. How to add or feature an app: CLAUDE.md.
//
// `null` means "not known yet": fill it in, don't guess. Images are paths
// under src/assets/apps without the extension, as <Shot> takes them.

/** The filters on /links, in the order they're shown (after "All"). */
export const CATEGORIES = ['Mindfulness', 'Music', 'Games', 'Utilities', 'Local'] as const;
export type Category = (typeof CATEGORIES)[number];

export interface AppImage {
  /** e.g. "breathebody/01". */
  name: string;
  alt: string;
}

export interface App {
  /** The page's path without the slash: /<slug>. */
  slug: string;
  name: string;
  /** One line, from the app page's hero. */
  tagline: string;
  /** The app icon, e.g. "drumthumb/icon". */
  icon: string | null;
  hero: AppImage;
  screenshots: AppImage[];
  /** e.g. "iPhone" or "Mac". */
  platform: string;
  /** The filters on /links the app shows under. One or more. */
  categories: Category[];
  /** "live" once it can be downloaded; /links then goes straight to the App Store. */
  status: 'live' | 'coming-soon' | null;
  appStoreUrl: string | null;
  /** The Instagram post about the app. */
  instagramUrl: string | null;
  /** YYYY-MM-DD. /links and /apps.json list the newest first; apps without a date follow, in the order written here. */
  dateFeatured: string | null;
  /** As the site shows it, e.g. "$0.99" or "Free". */
  price: string | null;
  /** Files the app under another name in the footers' A to Z list. */
  sortAs?: string;
}

/** The apps on the App Store: the ones with a themed App Store button (AppStoreButton.astro). */
export type AppSlug = 'breathebody' | 'fishingforcompliments' | 'mybussf' | 'olivers-train' | 'pingpongcowboy' | 'simplelatlon' | 'simpleoutage';

const shots = (slug: string, list: [file: string, alt: string][]): AppImage[] =>
  list.map(([file, alt]) => ({ name: `${slug}/${file}`, alt }));

export const APP_LIST: App[] = [
  {
    slug: 'strumthumb',
    name: 'StrumThumb',
    tagline: 'Strum chords for your touchscreen MacBook Pro',
    icon: 'strumthumb/icon',
    hero: { name: 'strumthumb/01', alt: 'Strum chords for your touchscreen MacBook Pro. Chords and strings positioned ergonomically for MacBook Pro. The chord wheel sits in the bottom-left corner of the screen and the strings in the bottom-right, over a music app, with A minor playing.' },
    screenshots: shots('strumthumb', [
      ['01', 'Strum chords for your touchscreen MacBook Pro. Chords and strings positioned ergonomically for MacBook Pro. The chord wheel sits in the bottom-left corner of the screen and the strings in the bottom-right, over a music app, with A minor playing.'],
      ['02', 'Strum with your thumb. Ergonomically placed for playing on your touchscreen MacBook Pro. A close view of the chord wheel with F minor touched, and the strings showing its notes.'],
      ['03', 'Every chord in one tap. 24 chords, five flavours. The chord wheel with the Dorian key on, beside a list of each flavour and its feel, from happy, bright and poppy to dramatic.'],
      ['04', 'Make the strings yours. Chord, pentatonic or blues, on 8 or 16 strings. The strings with their menu open to choose what they play.'],
      ['05', 'Works with your DAW. Pick StrumThumb as the MIDI input and hit record. A track’s MIDI input menu with StrumThumb selected.'],
    ]),
    platform: 'Mac',
    categories: ['Music'],
    status: 'coming-soon',
    appStoreUrl: null,
    instagramUrl: null,
    dateFeatured: null,
    price: null,
    sortAs: 'DrumThumb 2', // right after DrumThumb, its companion
  },
  {
    slug: 'drumthumb',
    name: 'DrumThumb',
    tagline: 'Drum pads for your touchscreen MacBook Pro',
    icon: 'drumthumb/icon',
    hero: { name: 'drumthumb/01', alt: 'Drum pads for your touchscreen MacBook Pro. Leave your hardware controller at home. Two clusters of four drum pads sit in the bottom corners of the screen, over a music app.' },
    screenshots: shots('drumthumb', [
      ['01', 'Drum pads for your touchscreen MacBook Pro. Leave your hardware controller at home. Two clusters of four drum pads sit in the bottom corners of the screen, over a music app.'],
      ['02', 'Play with your thumbs. Ergonomically positioned for playing on your touchscreen MacBook Pro. A close view of both pad clusters, with the Kick and Lo Tom pads lit up as they are hit.'],
      ['03', 'Gone in one tap, back in another. The pads have slid away, leaving a small tab in each bottom corner of the screen.'],
      ['04', 'Make the kit yours. Any note, any colour, up to nine pads a side. The editor for one pad, with its label, MIDI note, colour and velocity settings.'],
      ['05', 'Works with your DAW. Pick DrumThumb as the MIDI input and hit record. A track’s MIDI input menu with DrumThumb selected.'],
    ]),
    platform: 'Mac',
    categories: ['Music'],
    status: 'coming-soon',
    appStoreUrl: null,
    instagramUrl: null,
    dateFeatured: null,
    price: null,
  },
  {
    slug: 'simpleoutage',
    name: 'Simple Outages',
    tagline: 'A super simple iPhone app for checking PG&E power outages, designed to save your battery while the power is out.',
    icon: 'simpleoutage/icon',
    hero: { name: 'simpleoutage/01', alt: 'Lightweight, at-a-glance outage information. Simple Outages shows an unplanned outage at an address in Redwood City, with an estimated fix in 2 hours 32 minutes, when it started and how many customers are affected.' },
    screenshots: shots('simpleoutage', [
      ['01', 'Lightweight, at-a-glance outage information. Simple Outages shows an unplanned outage at an address in Redwood City, with an estimated fix in 2 hours 32 minutes, when it started and how many customers are affected.'],
      ['02', 'Dark mode for when your power goes dark. The same outage screen in dark colours.'],
      ['03', "Nearby outages to see what's happening around you. A list of three unplanned outages 1.5, 4.0 and 5.2 miles away, with a Report an Outage button."],
      ['04', 'Designed for battery saving during a power outage. Asks PG&E for updates every 15 minutes. No maps, they like power too much. Dark mode saves battery on OLED screens. Not an official PG&E app.'],
    ]),
    platform: 'iPhone',
    categories: ['Utilities', 'Local'],
    status: 'live',
    appStoreUrl: 'https://apps.apple.com/us/app/simple-outages-california/id6833879513',
    instagramUrl: null,
    dateFeatured: null,
    price: 'Free',
  },
  {
    slug: 'simplelatlon',
    name: 'Simple LatLon',
    tagline: 'A super simple Mac app that shows the latitude and longitude of any place as decimals, each with its own copy button.',
    icon: 'simplelatlon/icon',
    hero: { name: 'simplelatlon/window', alt: 'Simple LatLon showing a map of Apple Park, with its latitude and longitude at the bottom of the window' },
    screenshots: shots('simplelatlon', [
      ['01', 'The simplest way to copy decimal coordinates to Xcode. The Simple LatLon window shows a map of San Francisco, a sidebar of saved locations, and the latitude and longitude at the bottom, next to the app icon.'],
      ['02', 'Copy individual latitude and longitude decimal coordinates to paste into the simulator custom location dialog. From Simple LatLon to Device Hub: the latitude shows as copied, above the Custom Coordinates dialog with its Latitude and Longitude fields.'],
      ['03', 'The right format. The right number of clicks. Lightweight and easy to use. No ads. No subscriptions. No bells and whistles. Just the coordinates you need for your project. Simple LatLon in satellite view.'],
    ]),
    platform: 'Mac',
    categories: ['Utilities'],
    status: 'live',
    appStoreUrl: 'https://apps.apple.com/us/app/simple-latlon/id6833101798?mt=12',
    instagramUrl: null,
    dateFeatured: null,
    price: null,
  },
  {
    slug: 'fishingforcompliments',
    name: 'Fishing for Compliments',
    tagline: 'A game with no finish line.',
    icon: 'fishingforcompliments/icon',
    hero: { name: 'fishingforcompliments/isles', alt: 'Fishing for Compliments: Isles gameplay' },
    screenshots: shots('fishingforcompliments', [
      ['isles', 'Fishing for Compliments: Isles gameplay'],
      ['day', 'Fishing for Compliments: sailing in daylight'],
    ]),
    platform: 'iPhone, iPad, Mac, Apple TV',
    categories: ['Mindfulness', 'Games'],
    status: 'live',
    appStoreUrl: 'https://apps.apple.com/us/app/fishing-for-compliments-isles/id6817132678',
    instagramUrl: null,
    dateFeatured: null,
    price: '$5.99',
  },
  {
    slug: 'breathebody',
    name: 'Breath Body',
    tagline: 'Because breathwork apps should cost less than a cup of coffee, forever.',
    icon: 'breathebody/icon',
    hero: { name: 'breathebody/01', alt: 'Breath Body guided breathing: the words “Breathe in” bend through glowing liquid shapes' },
    screenshots: shots('breathebody', [
      ['01', 'Breath Body guided breathing: the words “Breathe in” bend through glowing liquid shapes'],
      ['02', 'Breath Body Lying Down mode: lie down and breathe, with session length, a pace of 6 breaths a minute, and haptic, sound and light switches'],
      ['03', 'Breath Body Handheld mode: get comfortable and hold the phone loosely, with session length, pace, haptics and sound'],
      ['04', 'A breathing exercise in progress: one large glassy bubble with “Breathe in” inside'],
      ['05', 'The end of a breathing session: “One slow minute. Enjoy your morning.”'],
      ['06', 'Breath Body asks you to place your phone on your chest, facing up, before the breathing exercise begins'],
      ['07', 'Two soft coloured shapes drifting apart on the out-breath, eyes-open breathing'],
      ['08', 'A paused breathing session with time remaining, and Resume and End buttons'],
    ]),
    platform: 'iPhone',
    categories: ['Mindfulness'],
    status: 'live',
    appStoreUrl: 'https://apps.apple.com/us/app/breath-body/id6819162493',
    instagramUrl: null,
    dateFeatured: null,
    price: '$0.99',
  },
  {
    slug: 'mybussf',
    name: 'My Bus SF',
    tagline: 'The bus app for San Franciscans who know where they’re going and how to get there.',
    icon: 'mybussf/icon',
    hero: { name: 'mybussf/map', alt: 'My Bus SF — map' },
    screenshots: shots('mybussf', [
      ['saved-stops', 'My Bus SF Home Screen widgets showing arrival times at saved stops'],
      ['stops', 'My Bus SF nearest stops'],
      ['bus-details', 'My Bus SF stop details with the route map and the next three arrivals'],
    ]),
    platform: 'iPhone',
    categories: ['Utilities', 'Local'],
    status: 'live',
    appStoreUrl: 'https://apps.apple.com/us/app/mybussf-2026/id6814334469',
    instagramUrl: null,
    dateFeatured: null,
    price: '$0.99',
  },
  {
    slug: 'olivers-train',
    name: 'Oliver’s Train',
    tagline: 'A game you can’t win, lose, or cheat.',
    icon: 'olivers-train/icon',
    hero: { name: 'olivers-train/01', alt: 'Oliver’s Train — the view from the window' },
    screenshots: shots('olivers-train', [['01', 'Oliver’s Train — the view from the window']]),
    platform: 'iPhone',
    categories: ['Mindfulness', 'Games'],
    status: 'live',
    appStoreUrl: 'https://apps.apple.com/us/app/olivers-train/id6818586303',
    instagramUrl: null,
    dateFeatured: null,
    price: '$0.99',
  },
  {
    slug: 'pingpongcowboy',
    name: 'Ping Pong Cowboy',
    tagline: 'Remember when phones were toys?',
    icon: 'pingpongcowboy/icon',
    hero: { name: 'pingpongcowboy/01', alt: 'Your floor has always wanted to be a bowling alley: AR bowling pins set up on a real floor through the iPhone camera, with a garden gnome' },
    screenshots: shots('pingpongcowboy', [
      ['01', 'Your floor has always wanted to be a bowling alley: AR bowling pins set up on a real floor through the iPhone camera, with a garden gnome'],
      ['02', 'Throw ping pong balls. The pins will get over it: a ball knocks down three pins in one throw'],
      ['03', 'Knock down all ten and a sign says nice things about you: a Yee-haw! score card with throws and aim'],
    ]),
    platform: 'iPhone',
    categories: ['Games'],
    status: 'live',
    appStoreUrl: 'https://apps.apple.com/us/app/ping-pong-cowboy/id6816285942',
    instagramUrl: null,
    dateFeatured: null,
    price: '$0.99',
  },
];

/** Name and price by slug, e.g. APPS.mybussf.name. */
export const APPS = Object.fromEntries(APP_LIST.map((a) => [a.slug, a])) as Record<AppSlug, App>;

/** App Store link by slug; null until the app is live. */
export const APP_STORE = Object.fromEntries(APP_LIST.map((a) => [a.slug, a.appStoreUrl])) as Record<AppSlug, string | null>;

/** Price for a meta line, or "Price TBC" until it's set. */
export const priceOf = (app: AppSlug) => APPS[app].price ?? 'Price TBC';

/** Newest featured first. Apps without a date follow, in the order of APP_LIST. */
export const APPS_BY_FEATURED: App[] = [...APP_LIST].sort((a, b) =>
  a.dateFeatured && b.dateFeatured ? b.dateFeatured.localeCompare(a.dateFeatured) : Number(!!b.dateFeatured) - Number(!!a.dateFeatured),
);

/** Where a link to the app goes: the App Store once it's live, its page here until then. */
export const appLink = (a: App) => (a.status === 'live' && a.appStoreUrl ? a.appStoreUrl : `/${a.slug}`);

/** Every app page, A to Z, for the footers. `platform` is set where it isn't iPhone. */
export const APP_PAGES: { href: string; name: string; platform?: string }[] = [...APP_LIST]
  .sort((a, b) => (a.sortAs ?? a.name).localeCompare(b.sortAs ?? b.name))
  .map((a) => ({ href: `/${a.slug}`, name: a.name, ...(!a.platform.includes('iPhone') && { platform: a.platform }) }));
