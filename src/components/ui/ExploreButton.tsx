import { ArrowIcon } from "./icons";

/** Round sticker call to action. Hover turns the dotted ring and floods the face. */
export function ExploreButton({ href, label }: { href: string; label: string }) {
  return (
    <a className="explore-button" href={href}>
      <span className="explore-clip">
        <span className="button-text">{label}</span>
      </span>
      <span className="arrow">
        <ArrowIcon />
      </span>
    </a>
  );
}
