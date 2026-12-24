"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Peel } from "@/components/ui/Peel";
import { PillSubmit } from "@/components/ui/PillButton";
import { FORM } from "@/content/business";
import { CREAM_TAPE, HELLO_LINK, WHATSAPP } from "@/content/site";
import { checkEnquiry, enquiryLink, type Enquiry, type EnquiryErrors } from "@/lib/enquiry";
import { Reveal } from "./Reveal";

const FIELDS: (keyof Enquiry)[] = ["name", "business", "type", "area", "phone", "unsold"];

function ErrorText({ id, children }: { id: string; children?: ReactNode }) {
  return <p className="field-error" id={id}>{children}</p>;
}

/** Collects the shop's details and opens WhatsApp with them typed in. Nothing is stored by the site. */
export function BusinessForm() {
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sentLink, setSentLink] = useState("");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget, data = new FormData(form);
    const enquiry = Object.fromEntries(FIELDS.map((f) => [f, String(data.get(f) ?? "").trim()])) as unknown as Enquiry;
    const found = checkEnquiry(enquiry);
    setErrors(found);
    const first = FIELDS.find((f) => found[f]);
    if (first) {
      setSentLink("");
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const link = enquiryLink(enquiry);
    setSentLink(link);
    window.open(link, "_blank", "noopener");
  };
  const clear = (field: keyof Enquiry) => () => setErrors((old) => ({ ...old, [field]: undefined }));

  const text = (name: "name" | "business" | "phone", label: string, extra: object) => (
    <div className="field">
      <label htmlFor={`f-${name}`}>{label}</label>
      <input id={`f-${name}`} name={name} aria-invalid={!!errors[name]} aria-describedby={`e-${name}`} onChange={clear(name)} {...extra} />
      <ErrorText id={`e-${name}`}>{errors[name]}</ErrorText>
    </div>
  );
  const pick = (name: "type" | "area", label: string, options: string[]) => (
    <fieldset className="field" aria-describedby={`e-${name}`}>
      <legend>{label}</legend>
      <div className="field-chips">
        {options.map((o) => (
          <label key={o}>
            <input type="radio" name={name} value={o} onChange={clear(name)} />
            <span>{o}</span>
          </label>
        ))}
      </div>
      <ErrorText id={`e-${name}`}>{errors[name]}</ErrorText>
    </fieldset>
  );

  return (
    <Reveal className="contact arc-bite" id="contact">
      <div className="contact-row" data-cta>
        <div className="contact-side">
          <h2 className="contact-title">{FORM.title.map((line) => <span key={line}>{line} </span>)}</h2>
          <p>{FORM.text}</p>
          <p>
            Or message us yourself on{" "}
            <a href={HELLO_LINK} target="_blank" rel="noreferrer">{WHATSAPP.display}</a>.
          </p>
        </div>
        <div className="contact-sheet">
          <Peel className="contact-tape" src={CREAM_TAPE} back="cream" width="var(--contact-tape)" height="calc(var(--contact-tape) * .1656)" />
          <form onSubmit={submit} noValidate>
            <div className="field-pair">
              {text("name", "Your name", { autoComplete: "name" })}
              {text("business", "Shop name", { autoComplete: "organization" })}
            </div>
            {pick("type", "What kind of shop is it?", FORM.types)}
            {pick("area", "Where is it?", FORM.areas)}
            {text("phone", "Your WhatsApp number", { type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "0300 1234567" })}
            <div className="field">
              <label htmlFor="f-unsold">What’s usually unsold at closing? <small>Optional</small></label>
              <textarea id="f-unsold" name="unsold" rows={2} placeholder="Six or seven patties, some naan, half a tray of brownies" />
            </div>
            <PillSubmit icon={WhatsAppIcon}>{FORM.submit}</PillSubmit>
            <div role="status">
              {sentLink && (
                <p className="field-sent">
                  WhatsApp should be open with your message ready. Press send there and we’ll reply.{" "}
                  <a href={sentLink} target="_blank" rel="noreferrer">Didn’t open? Try again.</a>
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </Reveal>
  );
}
