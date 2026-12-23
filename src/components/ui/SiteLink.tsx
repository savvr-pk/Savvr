"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/** One link for everything. Sections on this page scroll, other pages open without a reload,
    and outside addresses open in a new tab. */
export function SiteLink({ href, ...rest }: Omit<ComponentProps<"a">, "href"> & { href: string }) {
  const here = usePathname();
  if (/^https?:/.test(href)) return <a href={href} target="_blank" rel="noreferrer" {...rest} />;
  const [path, hash] = href.split("#");
  if (hash && (!path || path === here)) return <a href={`#${hash}`} {...rest} />;
  return <Link href={href} {...rest} />;
}
