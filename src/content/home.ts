import type { Beat, Place, Question, Step } from "@/types/content";

/* Everything written on the home page. */

const S = "/savvr";
const food = (name: string) => `${S}/food/${name}.webp`;

export const HERO = {
  kicker: ["LAUNCHING", "IN LAHORE"],
  /** Broken into lines twice, for wide and for tall screens. */
  title: { wide: ["GOOD FOOD FOR A", "THIRD OF THE PRICE"], tall: ["GOOD FOOD", "FOR A THIRD", "OF THE PRICE"] },
  tagline: "SAVE IT. SAVVR IT.",
  lede: "Cafés, bakeries and restaurants put the food they didn’t sell today into a Surprise Bag. You pick it up before they close.",
  image: `${S}/bags/mixed.webp`,
  alt: "An open Savvr paper bag filled with a croissant, a panini, a club sandwich, a strawberry danish, a cookie and naan.",
};

/** The main button, in the hero and in the corner while scrolling. */
export const FIND_BAGS = "Find bags near you";

export const STORY = {
  title: "WHAT IS SAVVR?",
  beats: [
    {
      lines: [{ words: ["MADE", "FRESH"], photoAt: 1 }, { words: ["EVERY DAY"] }],
      inline: `${S}/photos/flaky-1.webp`,
      text: "Cafés, bakeries and restaurants make fresh food every day. Some of it doesn’t sell, and it’s still good. So they pack it into Surprise Bags.",
      photo: { src: `${S}/story/find-2.webp`, alt: "A bakery counter full of pastries, with someone setting out more." },
    },
    {
      lines: [{ words: ["A THIRD"], photoAt: 1 }, { words: ["OF", "THE", "PRICE"] }],
      inline: `${S}/photos/savoury-1.webp`,
      text: "You get a whole bag of that food for about a third of what it normally costs.",
      photo: { src: `${S}/story/save-2.webp`, alt: "Three taped Savvr bags on a yellow counter." },
    },
    {
      lines: [{ words: ["TRY", "NEW"], photoAt: 1 }, { words: ["PLACES"] }],
      inline: `${S}/photos/crusty-2.webp`,
      text: "Every bag is a surprise. It’s an easy way to try a café, bakery or restaurant you haven’t been to yet.",
      photo: { src: `${S}/story/savvr-2.webp`, alt: "Friends around a red table sharing croissants, samosas and sandwiches from a Savvr bag." },
    },
    {
      lines: [{ words: ["LESS FOOD"] }, { words: ["WASTED"], photoAt: 0 }],
      inline: `${S}/photos/flaky-2.webp`,
      text: "Every bag you pick up is good food that gets eaten instead of thrown away.",
      photo: { src: `${S}/photos/sweet-2.webp`, alt: "Two people sharing sweets from a plate beside a Savvr bag." },
    },
  ] satisfies Beat[],
};

export const KITCHENS = {
  title: ["WE CHECK", "EVERY KITCHEN"],
  text: "Before a café, bakery or restaurant can sell on Savvr, we go and look at its kitchen.",
  items: ["It’s clean", "Its food licence is valid", "The food was made that day"],
  photo: { src: `${S}/business/kitchen.webp`, alt: "Someone with a clipboard checking a bakery kitchen while a cook in a hairnet works." },
  places: [
    { name: "CAFÉS", examples: "Paninis, sandwiches, salads", tone: "yellow", bag: `${S}/bags/savoury.webp` },
    { name: "BAKERIES", examples: "Croissants, patties, fresh bread", tone: "orange", bag: `${S}/bags/flaky.webp` },
    { name: "RESTAURANTS", examples: "Biryani, burgers, paratha rolls", tone: "coral", bag: `${S}/bags/restaurant.webp` },
  ] satisfies Place[],
  small: "Example bags. What’s inside changes every day.",
  sell: {
    title: "RUN ONE OF THESE?",
    text: "If you have good food left at closing, you can sell it on Savvr.",
    cta: "Sell on Savvr",
  },
};

export const BAND = { text: "GOOD FOOD THAT DIDN’T SELL TODAY", food: [food("croissant"), food("burger"), food("danish")] };

export const STEPS = {
  tag: "HOW IT WORKS",
  title: ["GOOD FOOD IS", "THREE STEPS AWAY"],
  items: [
    {
      tone: "sky",
      title: "FIND IT",
      text: "See which cafés, bakeries and restaurants near you have a Surprise Bag today.",
      photo: { src: `${S}/story/find-1.webp`, alt: "A hand holding up a phone with the Savvr app open." },
      food: [{ src: food("croissant"), x: 93, y: 12, d: 17, turn: 18 }, { src: food("cookie"), x: 4, y: 90, d: 14, turn: -12 }],
    },
    {
      tone: "orange",
      title: "SAVE IT",
      text: "Reserve your bag and pay in the app, by card, JazzCash, Easypaisa or Raast.",
      photo: { src: `${S}/story/save-1.webp`, alt: "Hands taping a Savvr bag shut on a floured counter." },
      food: [{ src: food("panini"), x: 5, y: 11, d: 19, turn: -14 }, { src: food("danish"), x: 96, y: 91, d: 15, turn: 10 }],
    },
    {
      tone: "blue",
      title: "SAVVR IT",
      text: "Show your code at the counter, take your bag home, and enjoy the surprise.",
      photo: { src: `${S}/story/savvr-1.webp`, alt: "Someone biting into a flaky pastry with their eyes closed." },
      food: [{ src: food("samosa"), x: 95, y: 12, d: 14, turn: 14 }, { src: food("sandwich"), x: 5, y: 97, d: 16, turn: -8 }],
    },
  ] satisfies Step[],
};

export const JOIN = {
  title: ["LET’S", "GET YOU", "A BAG!"],
  sub: "We post each day’s bags in our WhatsApp group. Join to see what’s near you.",
  cta: "Join us",
  /** Shown instead of the button until GROUP_LINK is filled in. */
  soon: "Group opens soon",
  image: `${S}/story/join.webp`,
  alt: "Someone in a rainbow striped sweater vest hugging three Savvr bags filled with paninis, club sandwiches, fruit tarts and an éclair.",
};

/* These answer what the sections above leave open. Paying and collecting are explained in the steps. */
export const QUESTIONS = {
  title: ["GOOD", "QUESTIONS"],
  items: [
    {
      q: "Is the food safe?",
      a: "Yes. It was made that day, it was never served to anyone, and it simply didn’t sell in time. We check every kitchen before it joins, and every shop needs a valid Punjab Food Authority licence.",
    },
    {
      q: "Do I know what’s in the bag?",
      a: "You pick the place, so you know the kind of food it makes. You’ll also see what the bag is worth and the common allergens before you pay. The exact mix is the surprise.",
    },
    {
      q: "Why does it cost so much less?",
      a: "Because the shop is about to close. It would rather sell good food for less than not sell it at all.",
    },
    {
      q: "Do you deliver?",
      a: "Not yet. Every bag has a pickup time, and we’ll remind you 30 minutes before it starts.",
    },
    {
      q: "What if I’m running late?",
      a: "Message us on WhatsApp. Your bag is already paid for, so tell us as early as you can.",
    },
    {
      q: "When can I get one?",
      a: "The app isn’t out yet. We’re starting in Gulberg, then DHA and Johar Town. Join our WhatsApp group and you’ll see when bags open near you.",
    },
  ] satisfies Question[],
};
