import type { FoodItem, NavItem, Social } from "@/types/content";

/* Used on every page: logo, contact, menu and footer. */

const S = "/savvr";

/** The bag on its own, for the receipt. */
export const MARK = `${S}/mark.svg`;
/** Wordmark sticker, 600 by 281. Its shape is repeated as --logo-ratio in tokens.css. */
export const LOGO = `${S}/sticker.svg`;

export const WHATSAPP = { number: "923134876997", display: "0313 4876997" };

/** A WhatsApp link that opens a chat with the message already typed. */
export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(message)}`;

/** The WhatsApp group where each day's bags are posted.
    TODO: paste its invite link, "https://chat.whatsapp.com/<code>". Until then the buttons lead to
    the join section, which says the group opens soon. They never open a private chat. */
export const GROUP_LINK = "";
/** Where every "find bags" button goes. */
export const JOIN_LINK = GROUP_LINK || "/#join";
export const HELLO_LINK = whatsappLink("Hi Savvr, I have a question.");

export const NAV: NavItem[] = [
  { label: "WHAT IS SAVVR", href: "/#about", thumb: `${S}/photos/flaky-1.webp` },
  { label: "HOW IT WORKS", href: "/#story", thumb: `${S}/story/find-1.webp` },
  { label: "QUESTIONS", href: "/#questions", thumb: `${S}/business/kitchen.webp` },
  { label: "FOR BUSINESS", href: "/business", thumb: `${S}/business/owner.webp` },
];

/** The three circles in the footer. TODO: add the Instagram and email addresses.
    Instagram is "https://instagram.com/<name>", email is "mailto:<address>". */
export const SOCIALS: Social[] = [
  { id: "instagram", label: "Instagram", href: "" },
  { id: "whatsapp", label: `WhatsApp, ${WHATSAPP.display}`, href: HELLO_LINK },
  { id: "email", label: "Email", href: "" },
];

export const FOOTER = {
  title: ["SAVE IT", "SAVVR IT"],
  legal: "© 2026 Savvr · Lahore, Pakistan",
};

/** Food that falls into the footer. Outlines were traced from the pictures. */
export const FOOTER_FOOD: FoodItem[] = [
  { src: `${S}/food/croissant.webp`, w: 17, x: 11, y: 38, turn: -8, ratio: 1.394, hull: [[0.008, 0.743], [0.087, 0.445], [0.242, 0.139], [0.396, 0.021], [0.487, 0.003], [0.754, 0.105], [0.95, 0.29], [1, 0.488], [0.946, 0.592], [0.629, 0.81], [0.138, 0.992], [0.015, 0.928]] },
  { src: `${S}/food/cookie.webp`, w: 11, x: 89, y: 39, turn: 12, ratio: 1.014, hull: [[0.01, 0.396], [0.113, 0.193], [0.312, 0.037], [0.54, 0.002], [0.735, 0.06], [0.91, 0.211], [1, 0.517], [0.938, 0.733], [0.706, 0.951], [0.485, 0.998], [0.133, 0.828], [0.04, 0.684]] },
  { src: `${S}/food/burger.webp`, w: 13, x: 25, y: 38, turn: 4, ratio: 1.25, hull: [[0.017, 0.358], [0.217, 0.089], [0.406, 0.012], [0.596, 0.005], [0.813, 0.091], [0.987, 0.38], [0.998, 0.666], [0.904, 0.904], [0.698, 0.986], [0.254, 0.976], [0.108, 0.901], [0.004, 0.7]] },
  { src: `${S}/food/panini.webp`, w: 18, x: 74, y: 39, turn: -5, ratio: 1.595, hull: [[0.021, 0.445], [0.162, 0.255], [0.421, 0.052], [0.583, 0], [0.794, 0.025], [0.948, 0.153], [1, 0.365], [0.967, 0.571], [0.656, 0.939], [0.588, 0.994], [0.092, 0.822], [0, 0.706]] },
  { src: `${S}/food/danish.webp`, w: 12, x: 9, y: 25, turn: 10, ratio: 1.004, hull: [[0.006, 0.411], [0.083, 0.222], [0.252, 0.062], [0.521, 0], [0.827, 0.12], [0.95, 0.278], [1, 0.537], [0.958, 0.716], [0.796, 0.913], [0.465, 0.998], [0.235, 0.927], [0.023, 0.662]] },
  { src: `${S}/food/samosa.webp`, w: 12, x: 91, y: 26, turn: 6, ratio: 1.032, hull: [[0.004, 0.847], [0.215, 0.442], [0.379, 0.188], [0.481, 0.054], [0.546, 0], [0.615, 0.056], [0.842, 0.486], [0.992, 0.895], [0.996, 0.962], [0.921, 0.998], [0.123, 0.929], [0.048, 0.917]] },
  { src: `${S}/food/sandwich.webp`, w: 15, x: 40, y: 39, turn: -3, ratio: 1.368, hull: [[0, 0.587], [0.033, 0.374], [0.127, 0.15], [0.487, 0.008], [0.612, 0.008], [0.833, 0.111], [0.977, 0.197], [1, 0.413], [0.988, 0.684], [0.737, 0.961], [0.677, 0.997], [0.046, 0.826]] },
  { src: `${S}/food/biscuit.webp`, w: 9, x: 58, y: 40, turn: 0, ratio: 1.002, hull: [[0, 0.451], [0.137, 0.16], [0.315, 0.037], [0.519, 0], [0.844, 0.139], [0.996, 0.439], [0.971, 0.671], [0.831, 0.877], [0.685, 0.965], [0.363, 0.979], [0.169, 0.875], [0.021, 0.644]] },
];

/* Tape used across the site. */
export const LIME_TAPE = `${S}/props/tape-lime.webp`;
export const CREAM_TAPE = `${S}/props/tape-cream.webp`;
