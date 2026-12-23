import type { Vars } from "@/types/content";

/** Splits text into clipped letters so a headline can rise into place. Hide it from
    screen readers and give the heading an aria-label instead. */
export function Letters({ text }: { text: string }) {
  return Array.from(text, (c, i) => (
    <span key={i} className="clip" style={{ "--i": i } as Vars}>
      <span className="char">{c === " " ? "\u00a0" : c}</span>
    </span>
  ));
}

/** One line of arched display type. */
export function ArchedLine({ text }: { text: string }) {
  return (
    <span className="line" aria-hidden="true" style={{ "--letters": text.length } as Vars}>
      <Letters text={text} />
    </span>
  );
}

/** Copy split into words that rise line by line. */
export function RisingCopy({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <span key={i}>
      {i > 0 && " "}
      <span className="body-clip">
        <span className="body-rise">{word}</span>
      </span>
    </span>
  ));
}
