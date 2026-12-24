import type { Question } from "@/types/content";

/* Everything written on /business. */

const S = "/savvr/business";

export const PITCH = {
  corner: ["FOR CAFÉS, BAKERIES AND RESTAURANTS", "IN LAHORE"],
  title: ["SELL THE", "LAST TRAY."],
  lede: "Some of today’s food hasn’t sold by closing, and it’s still good. We sell it as Surprise Bags to people nearby, who pay before they arrive.",
  cta: "Get in touch",
  chat: "Ask us on WhatsApp",
  image: `${S}/owner.webp`,
  alt: "A bakery owner in a green apron holding out a Savvr bag over a counter of fresh buns.",
  note: ["your menu prices", "stay exactly", "as they are."],
};

export const STEPS = {
  tag: "HOW IT WORKS",
  title: "FOUR STEPS, THEN IT’S JUST A FEW MINUTES AT CLOSING.",
  items: [
    { title: "TELL US ABOUT YOUR SHOP", text: "Fill in the short form on this page. We’ll reply on WhatsApp." },
    { title: "WE CHECK YOUR KITCHEN", text: "We look at how clean it is and ask to see your Punjab Food Authority licence. It’s the first thing customers want to know." },
    { title: "PACK A BAG AT CLOSING", text: "Put in what you made today and didn’t sell. You decide the mix, so there’s no menu to keep up to date." },
    { title: "HAND IT OVER", text: "You get a WhatsApp message for every order. The customer shows a four-digit code, already paid, and you hand over the bag." },
  ],
  shots: [
    { src: `${S}/kitchen.webp`, alt: "Someone filling in a checklist beside a baker in a clean kitchen." },
    { src: `${S}/handover.webp`, alt: "A shop worker handing a taped Savvr bag to a customer." },
  ],
};

/** Commission after the free period, as a percentage. The receipt works its sums out from this. */
export const COMMISSION = 18;

export const MONEY = {
  title: ["YOU PAY WHEN", "A BAG SELLS."],
  terms: [
    { figure: "RS 0", text: "to join. There’s no setup fee." },
    { figure: "0%", text: "commission for your first 60 days." },
    { figure: `${COMMISSION}%`, text: "after that, only on bags that sell." },
    { figure: "WEEKLY", text: "payouts, by bank transfer." },
  ],
  receipt: { title: "ONE BAG SOLD", item: "Surprise Bag", price: 750, small: "An example, after your first 60 days." },
};

export const WHO = {
  title: "WHO CAN JOIN",
  groups: [
    { bag: "savoury", title: "CAFÉS", text: "Coffee shops, cafeterias and dessert bars." },
    { bag: "crusty", title: "BAKERIES", text: "Naan shops, mithai shops and patisseries." },
    { bag: "restaurant", title: "RESTAURANTS", text: "If you cook it fresh and it’s good to sell, it can go in a bag." },
  ],
} as const;

export const BUSINESS_QUESTIONS = {
  title: ["BEFORE", "YOU ASK"],
  items: [
    {
      q: "Will it make my shop look cheap?",
      a: "Your prices don’t change. You’re putting a surprise bag on the counter at the end of the day, and it’s an easy way for new people to try you.",
    },
    {
      q: "Will my regulars stop paying full price?",
      a: "Nobody can choose what goes in the bag. Anyone who wants their usual order will still come in and buy it.",
    },
    {
      q: "Is it extra work?",
      a: "A few minutes at closing. You pack the bag, tape it shut and hand it over when the customer shows the code.",
    },
    {
      q: "Why do you check my kitchen?",
      a: "People will ask us if the food is safe, and we want to say yes and mean it. It helps you too, because not every shop gets in.",
    },
    {
      q: "What if a bag doesn’t sell?",
      a: "You pay nothing. Commission only applies to bags that sell.",
    },
  ] satisfies Question[],
};

export const FORM = {
  title: ["TELL US ABOUT", "YOUR SHOP"],
  text: "It takes a minute. WhatsApp opens with your answers typed in, you press send, and we reply there.",
  submit: "Send on WhatsApp",
  types: ["Café", "Bakery", "Restaurant", "Naan shop", "Mithai shop", "Something else"],
  areas: ["Gulberg", "DHA", "Johar Town", "Somewhere else in Lahore"],
};
