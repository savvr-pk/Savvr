import type { PeelBack, Vars } from "@/types/content";

interface PeelProps {
  src: string;
  width: string;
  height: string;
  back?: PeelBack;
  /** How far the strip starts peeled, 0 to 1. */
  from?: number;
  /** Direction the peel travels. */
  dir?: string;
  /** "scroll" presses down as it enters; "manual" is driven by its section. */
  mode?: "scroll" | "manual";
  /** Viewport fraction at which a scroll peel starts. */
  peelIn?: number;
  id?: string;
  className?: string;
}

/** A strip of tape that can peel away. Progress is the --peel property, 0 peeled to 1 stuck. */
export function Peel({ src, width, height, back = "cream", from = 0.55, dir = "90deg", mode = "scroll", peelIn, id, className }: PeelProps) {
  const vars: Vars = {
    "--peel-w": width,
    "--peel-h": height,
    "--peel-from": `calc(var(--peel-edge) + ${from} * var(--peel-span))`,
    "--peel-to": "var(--peel-edge)",
    "--peel-dir": dir,
    "--peel-back": `url(#peel-back-${back})`,
  };
  const layer = (
    <span className="peel-turn">
      <img src={src} alt="" draggable={false} />
    </span>
  );
  return (
    <span id={id} className={`peel ${className ?? ""}`} style={vars} data-peel={mode} data-peel-in={peelIn} aria-hidden="true">
      <span className="peel-face">{layer}</span>
      <span className="peel-flap">{layer}</span>
    </span>
  );
}

/* The colour of each tape's sticky side. */
const BACKS: Record<PeelBack, string> = {
  lime: "#dcf79a",
  cream: "#d9d2bd",
};

/** Render once per page. Peel strips look these filters up by id. */
export function PeelFilters() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        {Object.entries(BACKS).map(([id, colour]) => (
          <filter key={id} id={`peel-back-${id}`} x="0%" y="0%" width="100%" height="100%">
            <feFlood floodColor={colour} result="flood" />
            <feComposite operator="in" in="flood" in2="SourceAlpha" />
          </filter>
        ))}
      </defs>
    </svg>
  );
}
