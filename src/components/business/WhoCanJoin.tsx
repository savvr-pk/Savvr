import { WHO } from "@/content/business";

export function WhoCanJoin() {
  return (
    <div className="who">
      <h2 className="who-title">{WHO.title}</h2>
      <ul>
        {WHO.groups.map(({ bag, title, text }) => (
          <li key={bag}>
            <img src={`/savvr/bags/${bag}.webp`} alt="" loading="lazy" />
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
