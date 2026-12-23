import type { ReactNode } from "react";

/** Small perforated chip. Colours come from --tag-bg and --tag-ink on any ancestor. */
export function Tag({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`subhead ${className}`}>{children}</p>;
}
