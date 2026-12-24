import { FloatingCta } from "@/components/sections/FloatingCta";
import { SiteEffects } from "@/components/sections/SiteEffects";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteMenu } from "@/components/sections/SiteMenu";
import { PeelFilters } from "@/components/ui/Peel";

/** Menu, footer, scrolling and the corner button, shared by the home and business pages. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteEffects />
      <SiteMenu />
      <PeelFilters />
      <main id="main" tabIndex={-1}>{children}</main>
      <SiteFooter />
      <FloatingCta />
    </>
  );
}
