"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { PillButton } from "@/components/ui/PillButton";
import { FIND_BAGS } from "@/content/home";
import { HELLO_LINK, JOIN_LINK } from "@/content/site";

/** The main action, kept across from the menu. It steps aside whenever a section shows its own
    button (anything marked data-cta), so there is only ever one on screen. */
export function FloatingCta() {
  const business = usePathname() === "/business";
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScreen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) onScreen.add(e.target);
        else onScreen.delete(e.target);
      }
      setShown(!onScreen.size);
    });
    document.querySelectorAll("[data-cta]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [business]);

  return (
    <div className="floating-cta" data-shown={shown} inert={!shown}>
      {business
        ? <PillButton href={HELLO_LINK} icon={WhatsAppIcon}>Ask us</PillButton>
        : <PillButton href={JOIN_LINK} icon={WhatsAppIcon}>{FIND_BAGS}</PillButton>}
    </div>
  );
}
