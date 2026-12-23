import type { NavItem, TapeStrip } from "@/types/content";

/* Used on every page: logo, contact, menu and footer. */

const S = "/savvr";

export const MARK = `${S}/mark.svg`;
/** Wordmark sticker, 600 by 281. Its shape is repeated as --logo-ratio in tokens.css. */
export const LOGO = `${S}/sticker.svg`;

export const WHATSAPP = { number: "923134876997", display: "0313 4876997" };

/** A WhatsApp link that opens a chat with the message already typed. */
export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(message)}`;

export const JOIN_LINK = whatsappLink("Hi Savvr, I'd like to join the waitlist.\n\nName: \nArea: ");
export const HELLO_LINK = whatsappLink("Hi Savvr, I have a question.");

export const NAV: NavItem[] = [
  { label: "HOW IT WORKS", href: "/#story", thumb: `${S}/story/find-1.webp` },
  { label: "THE BAGS", href: "/#bags", thumb: `${S}/photos/crusty-2.webp` },
  { label: "QUESTIONS", href: "/#questions", thumb: `${S}/business/kitchen.webp` },
  { label: "FOR BUSINESS", href: "/business", thumb: `${S}/business/owner.webp` },
];

export const FOOTER = {
  title: ["SAVE IT,", "SAVVR IT."],
  legal: "© 2026 Savvr · Lahore, Pakistan",
  /* d diameter, x and y centre, all in vw */
  badges: [
    { src: `${S}/badges/crusty.svg`, d: 18.7, x: 9.6, y: 18.7 },
    { src: `${S}/badges/flaky.svg`, d: 15.4, x: 22.6, y: 35.6 },
    { src: `${S}/badges/gooey.svg`, d: 18.7, x: 65.5, y: 37.3 },
    { src: `${S}/badges/sweet.svg`, d: 18.7, x: 89.9, y: 37.5 },
    { src: `${S}/badges/cosy.svg`, d: 15.4, x: 80.6, y: 22 },
    { src: `${S}/badges/savoury.svg`, d: 15.4, x: 38.7, y: 38.6 },
  ],
  whatsapp: { d: 12.7, x: 93.6, y: 20.2 },
};

/* Tape used across the site. Widths of story strips are in em, so they follow the headline. */
export const LIME_TAPE = `${S}/props/tape-lime.webp`;
export const CREAM_TAPE = `${S}/props/tape-cream.webp`;
export const LIME: TapeStrip = { src: LIME_TAPE, back: "lime", width: "0.5em", height: "0.1294em" };
export const CREAM: TapeStrip = { src: CREAM_TAPE, back: "cream", width: "0.6em", height: "0.0993em" };
