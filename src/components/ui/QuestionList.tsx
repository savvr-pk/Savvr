import type { Question } from "@/types/content";

/** Questions that open one at a time. Works without JavaScript. */
export function QuestionList({ items, name }: { items: Question[]; name: string }) {
  return (
    <div className="question-list">
      {items.map(({ q, a }, i) => (
        <details key={q} name={name} open={i === 0}>
          <summary>
            <h3>{q}</h3>
            <span className="question-sign" aria-hidden="true" />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
