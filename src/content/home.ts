import type { Bag, Question, StoryRow } from "@/types/content";
import { CREAM, LIME } from "./site";

/* Everything written on the home page. */

const S = "/savvr";

export const HERO = {
  corner: ["STARTING IN GULBERG,", "LAHORE, PAKISTAN"],
  kicker: ["LAUNCHING", "IN LAHORE"],
  title: ["SAVE IT,", "SAVVR IT."],
  lede: "Surprise Bags of good, unsold food from Lahore’s bakeries and cafés. Pay about a third of the price.",
  join: "Join the waitlist",
  business: "For businesses",
  cardboard: "THE DRIVE HOME. LATE STUDY NIGHTS. GUESTS AT THE DOOR. GOOD FOOD’S ALREADY PACKED.",
  note: ["good food,", "made that day.", "it just didn’t", "sell in time."],
  checks: { title: "WE CHECK", items: ["the kitchen is clean", "the food licence is valid", "it was made that day"] },
};

export const BAND = { head: "BAKED FOR A BUSY DAY,", tail: "STILL GOOD AT CLOSING" };

export const SLIDER = {
  tag: "PICK YOUR SURPRISE BAG",
  hint: "SPIN IT!",
  cta: "SAVE IT",
  small: "Example bags and prices. What’s inside changes every day.",
};

export const BAGS: Bag[] = [
  {
    id: "crusty",
    label: "Naan and bread bag",
    word: "CRUSTY",
    price: 450,
    worth: 1200,
    tags: ["NAAN & KULCHA", "FRESH LOAVES", "DINNER ROLLS"],
    copy: "Naan and kulcha for tonight’s salan. A loaf for tomorrow’s breakfast.",
  },
  {
    id: "flaky",
    label: "Croissant and pastry bag",
    word: "FLAKY",
    price: 750,
    worth: 2100,
    tags: ["CROISSANTS", "CHICKEN PATTIES", "PASTRIES"],
    copy: "Croissants, a chicken patty, maybe a danish. Bring a plate, there will be crumbs.",
  },
  {
    id: "savoury",
    label: "Café savoury bag",
    word: "SAVOURY",
    price: 750,
    worth: 2100,
    tags: ["SANDWICHES", "SALADS", "QUICHE"],
    copy: "A club sandwich, a slice of quiche, a salad. Dinner from the café you already like.",
  },
  {
    id: "sweet",
    label: "Mithai and cake bag",
    word: "SWEET",
    price: 1200,
    worth: 3500,
    tags: ["MITHAI", "BARFI & LADDU", "CAKE SLICES"],
    copy: "Barfi, laddu and a few slices of cake. Nobody has to visit family empty-handed.",
  },
  {
    id: "gooey",
    label: "Brownie and dessert bag",
    word: "GOOEY",
    price: 750,
    worth: 2100,
    tags: ["BROWNIES", "COOKIES", "CHEESECAKE"],
    copy: "Brownies, cookies and cheesecake. Enough to share, if you feel like it.",
  },
  {
    id: "cosy",
    label: "Chai and bakes bag",
    word: "COSY",
    price: 450,
    worth: 1200,
    tags: ["CAKE RUSK", "TEA CAKE", "NANKHATAI"],
    copy: "Cake rusk, tea cake and a few nankhatai. You make the chai.",
  },
];

export const STORY = { tag: "HOW IT WORKS", title: ["GOOD FOOD IS", "THREE STEPS", "AWAY."] };

const badge = (id: string) => `${S}/badges/${id}.svg`;

/* --px/--py position, --pw width, --pr tilt, --pz layer, --pp drift, --pe drift ease */
export const STORY_ROWS: StoryRow[] = [
  {
    id: "find",
    placement: "down-to-horizontal",
    words: ["FIND", "IT"],
    index: `${S}/index/1.svg`,
    card: {
      src: `${S}/story/find-1.webp`,
      tape: LIME,
      peelFrom: 0.34,
      vars: { "--giant-tilt": "3.19deg", "--giant-dy": "-0.118em", "--giant-dx": "0em", "--pp": 0.012, "--pe": "sine.inOut" },
    },
    prop: {
      src: `${S}/story/find-2.webp`,
      tape: CREAM,
      peelFrom: 0.34,
      vars: { "--px": "101%", "--py": "-15%", "--pw": "19vw", "--pr": "-8deg", "--pz": 2, "--pp": -0.03, "--pe": "none" },
    },
    badges: [
      { src: badge("sweet"), vars: { "--px": "76%", "--py": "-30%", "--pw": "18vw", "--pr": "-6deg", "--pz": 1, "--pp": 0.03, "--pe": "sine.inOut" } },
      { src: badge("crusty"), vars: { "--px": "58%", "--py": "62%", "--pw": "18vw", "--pr": "5deg", "--pz": 1, "--pp": 0.03, "--pe": "power1.inOut" } },
      { src: badge("cosy"), vars: { "--px": "99%", "--py": "56%", "--pw": "18vw", "--pr": "-14deg", "--pz": 1, "--pp": -0.02, "--pe": "power2.inOut" } },
    ],
    note: { lines: ["see which bakeries", "and cafés near you", "have a bag tonight."], vars: { "--px": "20%", "--py": "86%" } },
  },
  {
    id: "save",
    placement: "diagdown-to-horizontal",
    words: ["SAVE", "IT"],
    index: `${S}/index/2.svg`,
    card: {
      src: `${S}/story/save-1.webp`,
      tape: LIME,
      peelFrom: 0.28,
      vars: { "--giant-tilt": "9.6deg", "--giant-dy": "-0.2em", "--giant-dx": "0.02em", "--pp": 0.01, "--pe": "none" },
    },
    prop: {
      src: `${S}/story/save-2.webp`,
      tape: CREAM,
      peelFrom: 0.28,
      vars: { "--px": "101%", "--py": "20%", "--pw": "20vw", "--pr": "-5deg", "--pz": 1, "--pp": -0.025, "--pe": "power1.inOut" },
    },
    badges: [
      { src: badge("gooey"), vars: { "--px": "-7%", "--py": "56%", "--pw": "18vw", "--pr": "12deg", "--pz": 1, "--pp": 0.04, "--pe": "sine.inOut" } },
    ],
    note: { lines: ["reserve it and pay", "by card, jazzcash,", "easypaisa or raast."], vars: { "--px": "22%", "--py": "86%" } },
  },
  {
    id: "savvr",
    placement: "diagup-to-horizontal",
    words: ["SAVVR", "IT"],
    index: `${S}/index/3.svg`,
    card: {
      src: `${S}/story/savvr-1.webp`,
      tape: LIME,
      peelFrom: 0.38,
      vars: { "--giant-tilt": "4.8deg", "--giant-dy": "-0.1571em", "--giant-dx": "0.0785em", "--pp": 0.014, "--pe": "sine.inOut" },
    },
    prop: {
      src: `${S}/story/savvr-2.webp`,
      tape: CREAM,
      peelFrom: 0.38,
      vars: { "--px": "101%", "--py": "12%", "--pw": "20vw", "--pr": "5deg", "--pz": 3, "--pp": 0.045, "--pe": "none" },
    },
    badges: [
      { src: badge("flaky"), vars: { "--px": "64%", "--py": "-36%", "--pw": "18vw", "--pr": "6deg", "--pz": 1, "--pp": -0.02, "--pe": "power2.inOut" } },
      { src: badge("savoury"), vars: { "--px": "50%", "--py": "60%", "--pw": "18vw", "--pr": "9deg", "--pz": 1, "--pp": 0.032, "--pe": "power1.inOut" } },
    ],
    note: { lines: ["show your code", "at the counter,", "then go and eat."], vars: { "--px": "22%", "--py": "84%" } },
  },
];

export const JOIN = {
  title: ["LET’S", "GET YOU", "A BAG!"],
  sub: "We’re opening in Gulberg first. Join the waitlist and get Rs 100 off your first bag.",
  cta: "Join on WhatsApp",
  image: `${S}/story/join.webp`,
  alt: "Someone in a striped sweater vest hugging three Savvr bags filled with croissants, naan, cookies and rusk.",
};

export const QUESTIONS = {
  title: ["GOOD", "QUESTIONS"],
  items: [
    {
      q: "Is the food safe?",
      a: "Yes. It was made that day, it was never served to anyone, and it simply didn’t sell in time. We check every kitchen before it joins, and every shop needs a valid Punjab Food Authority licence.",
    },
    {
      q: "What will I get?",
      a: "You pick the shop and the kind of bag, like naan and bread or mithai and cake. You’ll see what it’s worth and the common allergens before you pay. The exact mix is the surprise.",
    },
    {
      q: "How do I pay?",
      a: "In the app, when you reserve. Use a card, JazzCash, Easypaisa or Raast QR. Shops won’t take cash for bags to begin with.",
    },
    {
      q: "How do I collect it?",
      a: "Every bag has a pickup time, and we’ll remind you 30 minutes before it starts. Show your four-digit code at the counter and take your bag home. We don’t deliver yet.",
    },
    {
      q: "What if I’m running late?",
      a: "Message us on WhatsApp. Your bag is already paid for, so tell us as early as you can.",
    },
    {
      q: "When can I get one?",
      a: "The app isn’t out yet. We’re starting in Gulberg, then DHA and Johar Town. Join the waitlist and we’ll message you when bags open near you.",
    },
  ] satisfies Question[],
  shop: {
    title: "RUN A BAKERY OR CAFÉ?",
    text: "Sell what’s left on the shelf at closing. It’s free to join.",
    cta: "See how it works",
  },
};
