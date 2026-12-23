import { WhatsAppIcon } from "@/components/ui/icons";
import { HELLO_LINK, WHATSAPP } from "@/content/site";

/** Always in the corner, because it's how people here expect to reach a business. */
export function WhatsAppButton() {
  return (
    <a className="whatsapp-button" href={HELLO_LINK} target="_blank" rel="noreferrer" aria-label={`Message us on WhatsApp, ${WHATSAPP.display}`}>
      <WhatsAppIcon />
    </a>
  );
}
