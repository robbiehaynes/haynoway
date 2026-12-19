// Everything specific to Stable Stakes lives here and in the markdown files
// next to it. To give another game its own section, copy this folder and
// app/stable-stakes/, change the facts, and put its art in public/<slug>/assets/.

const slug = "stable-stakes";
const base = `/${slug}`;
const a = (p) => `${base}/assets/${p}`;

const game = {
  slug,
  name: "Stable Stakes",
  developer: "Haynoway",
  site: "https://www.haynoway.com",
  url: `https://www.haynoway.com${base}/`,
  base,

  // Fill-ins for the placeholders in privacy-policy.md and support.md.
  placeholders: {
    SUPPORT_EMAIL: "support@haynoway.com",
    PRESS_EMAIL: "support@haynoway.com",
    LEGAL_NAME: "Robert John Haynes",
    COUNTRY: "the United Kingdom",
    EFFECTIVE_DATE: "1 January 2027",
    MIN_AGE: "9",
    ADMOB_PUBLISHER_ID: "pub-5526531533581914",
  },
  supportEmail: "support@haynoway.com",
  pressEmail: "support@haynoway.com",

  // Launch switches. At launch: set released to true, add Apple's badge to
  // public/stable-stakes/assets/, and set releaseDate. The App Store fields are
  // filled in already but stay hidden while released is false.
  released: false,
  appStoreId: "6849640323",
  appStoreUrl: "https://apps.apple.com/app/id6849640323",
  releaseDate: null,

  title: "Stable Stakes, a horse racing stable manager for iPhone | Haynoway",
  description:
    "Run your own racing yard. Buy, breed and train racehorses, book jockeys and chase Group 1 glory at 30 real racecourses around the world. Coming soon to iPhone.",
  pitch: "Build a racing yard from nothing and win the biggest races in the world.",
  tagline: "a racing yard of your own",

  // Colours from the game's UI.
  palette: {
    turf: "#5FA844",
    turfDark: "#4E9637",
    panel: "#343836",
    panelLine: "#404542",
    panelEdge: "#1B1D1C",
    ink: "#1D1A1A",
    cream: "#F3EFE2",
    orange: "#E5672A",
    orangeDark: "#9E3F16",
    orangeLight: "#F4955A",
    gold: "#F2C935",
    sky: "#8FCBEE",
    good: "#7AD65F",
    bad: "#EF6250",
  },

  art: {
    // Pixel art is drawn in blocks of `unit` source pixels, so it is shown at
    // source width / unit × a whole number to stay crisp.
    unit: 3,
    hero: { src: a("title-hero-1320x1000.png"), width: 1320, height: 1000,
      alt: "Stable Stakes logo with the tagline “a racing yard of your own” and three pixel-art racehorses galloping across green turf" },
    titleScreen: { src: a("title-screen-1320x2868.png"), width: 1320, height: 2868 },
    og: { src: a("og-image-1200x630.jpg"), width: 1200, height: 630 },
    favicon: a("favicon-32.png"),
    appleTouchIcon: a("apple-touch-icon-180.png"),
    icon1024: a("app-icon-1024.png"),
    icon512: a("app-icon-512.png"),
  },

  trailer: {
    src: a("video/trailer-540.mp4"),
    poster: a("video/trailer-poster.jpg"),
    width: 540,
    height: 1170,
    seconds: 30,
    summary: [
      "A 30-second gameplay trailer with sound, shot on an iPhone. Each scene carries a short headline at the bottom of the screen.",
      "“Race for glory”: a big field breaks from the starting stalls in a Group 1 at Ascot.",
      "“Build your stable”: the yard screen lists five horses with their ages, ratings and next races, then one horse’s stats, condition and trainer.",
      "“Spot the next star”: yearlings for sale, each with a price and a hint of how good it could become.",
      "“Breed a champion”: choosing a mare, then a stallion, on the stud and breeding screen.",
      "“Race under the lights”: a night handicap at Happy Valley in the rain.",
      "“First past the post”: a horse wins at Sha Tin and walks into the winner’s circle.",
    ],
  },

  features: [
    { title: "Build your stable", shot: "yard",
      text: "Start with a small yard and a little cash. Buy horses, upgrade the yard for more boxes, and hire local, regional or elite trainers." },
    { title: "Race around the world", shot: "races", shot2: "hero",
      text: "9 countries (UK, Ireland, France, USA, UAE, Australia, Japan, Hong Kong and South Africa) and 30 real racecourses, flat and jumps, from maidens to million-dollar Group 1s." },
    { title: "Every race, watched", shot: "night", shot2: "finish",
      text: "Pixel-art races with starting stalls, packed grandstands, weather (rain, fog and snow), floodlit night meetings and photo finishes." },
    { title: "Book the right jockey", shot: "jockey",
      text: "Champions cost more and can turn down weak horses. Pick a riding plan for every race." },
    { title: "Breed a champion", shot: "stud",
      text: "Send your mares to star stallions and raise your own foals." },
    { title: "Spot the next star", shot: "sales",
      text: "Yearlings go under the hammer at the spring and autumn sales. Scout a horse to see how good it could become." },
    { title: "Train to win", shot: "train",
      text: "Build speed, stamina and more, and keep your horses fit and happy." },
    { title: "Earn every trophy", shot: "awards",
      text: "168 achievements, with Game Center." },
  ],

  // Alt text for the clean gameplay captures.
  rawShots: {
    yard: "The yard screen: five horses in their boxes, each with age, rating and next race",
    races: "The race planner: a season of Group 1 races at home and abroad, with prize money and entry costs",
    hero: "A Group 1 race at Ascot seen from above, the field bunched on the turf",
    night: "A night handicap at Happy Valley under floodlights in the rain",
    finish: "A horse wins at Sha Tin, crossing the finish line in front of the grandstand",
    jockey: "Booking a jockey: champion, experienced and apprentice riders, each with their fee and how well they suit the plan",
    stud: "The stud screen: choosing a mare and a stallion to breed",
    sales: "The bloodstock sales: yearlings for sale with prices and scouting hints",
    train: "A horse's page with bars for speed, stamina and other stats, its condition and its trainer",
    awards: "The awards screen: achievements earned, with points for each",
  },

  // The framed App Store screenshots, in order; alt text repeats the baked-in headline.
  screenshots: [
    ["01-hero", "Race for glory. Group 1s at 30 real racecourses."],
    ["02-yard", "Build your stable. Buy, breed and train your string."],
    ["03-night", "Race under the lights. Floodlit nights, rain, fog and snow."],
    ["04-stud", "Breed a champion. Send your mares to star stallions."],
    ["05-sales", "Spot the next star. Yearlings at the spring and autumn sales."],
    ["06-races", "Chase the millions. Plan a season of $1m Group 1s."],
    ["07-train", "Train to win. Hire trainers and build every stat."],
    ["08-jockey", "Book the right jockey. Champions cost more and can say no."],
    ["09-finish", "First past the post. Big days in front of packed stands."],
    ["10-awards", "Earn every trophy. 168 achievements to chase."],
  ].map(([file, headline]) => ({ file, headline, src: a(`screenshots-framed/${file}.jpg`) })),
  shotSize: { width: 660, height: 1434 },

  facts: [
    "Single player.",
    "Plays offline: ads and purchases need a connection.",
    "Free to download, with optional in-app purchases and optional rewarded ads.",
    "Original chiptune soundtrack.",
    "iPhone, iOS 17 or later.",
  ],

  fictionNote:
    "Stable Stakes is a work of fiction: horses, people and races are invented, though the racecourses are real places.",
  affiliationNote:
    "Stable Stakes isn’t affiliated with, or endorsed by, any racecourse or racing body.",

  press: {
    short: "Stable Stakes is a horse racing stable manager for iPhone in chunky pixel art.",
    long: [
      "Stable Stakes is a horse racing stable manager for iPhone in chunky pixel art. You start with a small yard and a little cash. Buy horses, upgrade the yard and hire trainers, then build each horse’s speed and stamina and keep it fit and happy.",
      "Race in 9 countries at 30 real racecourses, flat and jumps, from maidens to million-dollar Group 1s. Book the right jockey, then watch every race unfold, with weather, floodlit night meetings and photo finishes. Breed your mares to star stallions, scout yearlings at the spring and autumn sales, and chase 168 achievements with Game Center.",
    ],
    zip: a("stable-stakes-press-kit.zip"),
    usage: "Screenshots and trailer may be used freely in coverage of the game.",
  },
};

export const assetPath = a;
export default game;
