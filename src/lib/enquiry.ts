import { whatsappLink } from "@/content/site";

export interface Enquiry {
  name: string;
  business: string;
  type: string;
  area: string;
  phone: string;
  unsold: string;
}
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

/** Pakistani mobile numbers, however they are typed: 0313 4876997, +92 313 4876997, 0092313…
    Returns the local form, or null if it isn't one. */
export function mobileNumber(typed: string) {
  const digits = typed.replace(/[\s().-]/g, "").replace(/^(\+92|0092|92)/, "0");
  const local = /^3\d{9}$/.test(digits) ? `0${digits}` : digits;
  return /^03\d{9}$/.test(local) ? `${local.slice(0, 4)} ${local.slice(4)}` : null;
}

export function checkEnquiry(e: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!e.name) errors.name = "Tell us your name, so we know who to ask for.";
  if (!e.business) errors.business = "What’s your shop called?";
  if (!e.type) errors.type = "Pick the one that’s closest.";
  if (!e.area) errors.area = "Pick your area.";
  if (!e.phone) errors.phone = "We need a number to reply to.";
  else if (!mobileNumber(e.phone)) errors.phone = "That doesn’t look like a mobile number. Try it like 0300 1234567.";
  return errors;
}

export function enquiryLink(e: Enquiry) {
  return whatsappLink([
    "Hi Savvr, I'd like to sell Surprise Bags.",
    "",
    `Name: ${e.name}`,
    `Shop: ${e.business}`,
    `Type: ${e.type}`,
    `Area: ${e.area}`,
    `WhatsApp: ${mobileNumber(e.phone) ?? e.phone}`,
    ...(e.unsold ? [`Usually unsold: ${e.unsold}`] : []),
  ].join("\n"));
}
