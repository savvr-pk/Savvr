import { Peel } from "@/components/ui/Peel";
import { COMMISSION, MONEY } from "@/content/business";
import { LIME_TAPE, MARK } from "@/content/site";
import { rupees } from "@/lib/lettering";
import { Reveal } from "./Reveal";

export function Money() {
  const { item, price, small, title } = MONEY.receipt;
  const fee = Math.round((price * COMMISSION) / 100);
  return (
    <Reveal className="money arc-bite" id="cost" data-bag="flaky">
      <div className="money-row">
        <div>
          <h2 className="money-title">
            {MONEY.title.map((line) => <span key={line}>{line} </span>)}
          </h2>
          <dl className="money-terms">
            {MONEY.terms.map(({ figure, text }) => (
              <div key={figure} data-rise>
                <dt>{figure}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="receipt">
          <Peel className="receipt-tape" src={LIME_TAPE} back="lime" width="var(--receipt-tape)" height="calc(var(--receipt-tape) * .2589)" />
          <div className="receipt-paper">
            <img src={MARK} alt="" />
            <h3>{title}</h3>
            <dl>
              <div><dt>{item}</dt><dd>{rupees(price)}</dd></div>
              <div><dt>Savvr’s {COMMISSION}%</dt><dd>− {rupees(fee)}</dd></div>
              <div className="receipt-total"><dt>You keep</dt><dd>{rupees(price - fee)}</dd></div>
            </dl>
            <p>{small}</p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
