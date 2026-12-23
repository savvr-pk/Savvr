"use client";

import { useSyncExternalStore } from "react";
import { contrast, onTokenEdit } from "@/lib/theme";

/** Live token values, read from an element by id, or from the page root. */
export function useTokens(names: string[], id?: string) {
  const raw = useSyncExternalStore(
    onTokenEdit,
    () => {
      const el = id ? document.getElementById(id) : document.documentElement;
      if (!el) return "";
      const css = getComputedStyle(el);
      return names.map((n) => css.getPropertyValue(n).trim()).join("|");
    },
    () => "",
  );
  return raw ? raw.split("|") : names.map(() => "");
}

export function TokenValue({ token, id }: { token: string; id?: string }) {
  const [value] = useTokens([token], id);
  return <code>{value || "…"}</code>;
}

/** Large type needs 3:1 and body copy needs 4.5:1 to be readable by most people. */
export function Contrast({ ink, on, id }: { ink: string; on: string; id?: string }) {
  const [a, b] = useTokens([ink, on], id);
  const ratio = contrast(a, b);
  if (!ratio) return <span>…</span>;
  const verdict = ratio >= 4.5 ? "any size" : ratio >= 3 ? "large type only" : "too low";
  return (
    <span className="whitespace-nowrap tabular-nums">
      {ratio.toFixed(1)}:1, {verdict}
    </span>
  );
}
