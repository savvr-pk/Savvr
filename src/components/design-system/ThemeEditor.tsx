"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { COLOUR_ROLES, editsSnapshot, onTokenEdit, parseEdits, saveEdits } from "@/lib/theme";
import { Contrast, useTokens } from "./live";

const TOKENS = COLOUR_ROLES.map((r) => r.token);

export function ThemeEditor() {
  const edits = parseEdits(useSyncExternalStore(onTokenEdit, editsSnapshot, () => ""));
  const values = useTokens(TOKENS);
  const [curve] = useTokens(["--curve-depth"]);
  const [copied, setCopied] = useState(false);

  const set = (token: string, value: string) => {
    setCopied(false);
    saveEdits({ ...edits, [token]: value });
  };
  const edited = Object.keys(edits).length > 0;

  const copy = async () => {
    const lines = [...TOKENS.map((t, i) => [t, values[i]]), ["--curve-depth", curve]].map(([t, v]) => `  ${t}: ${v};`);
    await navigator.clipboard.writeText(`${lines.join("\n")}\n`);
    setCopied(true);
  };

  return (
    <aside aria-label="Theme editor" className="rounded-2xl bg-paper p-5 text-brand-ink">
      <h2 className="font-heading text-3xl font-extrabold uppercase leading-none tracking-tight">Change it</h2>
      <p className="mt-2 text-sm font-medium">Starts from the brand colours. Edits show here and on the home page, in this browser only.</p>

      <div className="mt-4 divide-y divide-dotted divide-brand-ink/40 border-y border-dotted border-brand-ink/40">
        {COLOUR_ROLES.map(({ token, label }, i) => (
          <label key={token} className="flex cursor-pointer items-center gap-3 py-2 text-sm font-semibold">
            <input
              type="color"
              value={/^#[0-9a-f]{6}$/i.test(values[i]) ? values[i] : "#000000"}
              onChange={(e) => set(token, e.target.value)}
              className="size-8 shrink-0 cursor-pointer rounded-full border-2 border-surface p-0 ring-1 ring-brand-ink/25 [&::-moz-color-swatch]:rounded-full [&::-moz-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-0"
            />
            <span className="flex-1">{label}</span>
            <code className="text-xs">{values[i]}</code>
          </label>
        ))}
        <label className="block py-3 text-sm font-semibold">
          <span className="flex justify-between">
            Edge curve <code className="text-xs">{curve}</code>
          </span>
          <input
            type="range"
            min={0}
            max={14}
            step={0.5}
            value={parseFloat(curve) || 0}
            onChange={(e) => set("--curve-depth", `${e.target.value}vw`)}
            className="mt-2 w-full accent-brand-ink"
          />
        </label>
      </div>

      <dl className="mt-3 space-y-1 text-xs font-medium [&>div]:flex [&>div]:justify-between [&>div]:gap-3">
        <div><dt>Headline on Brand</dt><dd><Contrast ink="--brand-ink" on="--brand" /></dd></div>
        <div><dt>Brand on Canvas</dt><dd><Contrast ink="--brand" on="--canvas" /></dd></div>
        <div><dt>Menu type on Paper</dt><dd><Contrast ink="--brand-ink" on="--paper" /></dd></div>
      </dl>

      <div className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
        <button type="button" onClick={copy} className="flex-1 whitespace-nowrap rounded-full bg-brand px-4 py-2.5 focus-visible:outline-2 focus-visible:outline-brand-ink">
          {copied ? "Copied" : "Copy CSS"}
        </button>
        <button
          type="button"
          disabled={!edited}
          onClick={() => {
            setCopied(false);
            saveEdits({});
          }}
          className="rounded-full px-4 py-2.5 ring-1 ring-inset ring-brand-ink/40 focus-visible:outline-2 focus-visible:outline-brand-ink disabled:cursor-default disabled:opacity-40"
        >
          Back to brand
        </button>
      </div>
      <Link href="/" className="mt-3 block text-center text-sm font-semibold underline underline-offset-4">
        See it on the home page
      </Link>
    </aside>
  );
}
