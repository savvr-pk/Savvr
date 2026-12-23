import type { ComponentType, ReactNode, SVGProps } from "react";
import { SiteLink } from "./SiteLink";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;
interface Look {
  children: ReactNode;
  /** Filled for the main action, dotted outline for the second one. */
  look?: "solid" | "outline";
  icon?: Icon;
}

const Face = ({ children, icon: Mark }: Look) => (
  <>
    {Mark && <Mark className="pill-icon" />}
    <span>{children}</span>
  </>
);

/** A call to action. Colours come from --pill-bg and --pill-ink on any ancestor. */
export function PillButton({ href, look = "solid", ...face }: Look & { href: string }) {
  return (
    <SiteLink className={`pill pill--${look}`} href={href}>
      <Face {...face} />
    </SiteLink>
  );
}

export function PillSubmit({ look = "solid", ...face }: Look) {
  return (
    <button type="submit" className={`pill pill--${look}`}>
      <Face {...face} />
    </button>
  );
}
