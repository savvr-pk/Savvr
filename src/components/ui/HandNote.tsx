import type { Vars } from "@/types/content";

/** A margin note that writes itself. Set --hand-w for width and --hand-ink for colour. */
export function HandNote({ lines, className = "", style }: { lines: string[]; className?: string; style?: Vars }) {
  return (
    <div className={`hand-note ${className}`} style={style}>
      <span className="sr-only">{lines.join(" ")}</span>
      <div className="hand-ink" aria-hidden="true">
        <svg className="hand-rule hand-rule--x" viewBox="0 0 100 10" preserveAspectRatio="none">
          <path d="M 0 3 C 30 8 65 8 100 1" />
        </svg>
        <svg className="hand-rule hand-rule--y" viewBox="0 0 10 100" preserveAspectRatio="none">
          <path d="M 6 0 C 2 33 3 70 6 100" />
        </svg>
        {lines.map((line) => (
          <span key={line} className="hand-line">
            {Array.from(line, (c, i) => (
              <span key={i}>{c}</span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
