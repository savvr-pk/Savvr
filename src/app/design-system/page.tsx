import type { Metadata } from "next";
import type { ReactNode } from "react";
import { MotionDemos, NoteSpecimen } from "@/components/design-system/Demos";
import { ThemeEditor } from "@/components/design-system/ThemeEditor";
import { Contrast, TokenValue } from "@/components/design-system/live";
import { ExploreButton } from "@/components/ui/ExploreButton";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Peel, PeelFilters } from "@/components/ui/Peel";
import { PillButton } from "@/components/ui/PillButton";
import { Tag } from "@/components/ui/Tag";
import { BAGS } from "@/content/home";
import { LIME_TAPE } from "@/content/site";
import { COLOUR_ROLES } from "@/lib/theme";

export const metadata: Metadata = { title: "Design system" };

const heading = "font-heading font-extrabold uppercase leading-[.86] tracking-tight";

function Section({ id, title, lead, children }: { id: string; title: string; lead: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8">
      <h2 className={`${heading} text-5xl sm:text-6xl`}>{title}</h2>
      <p className="mb-8 mt-3 max-w-[60ch] text-lg">{lead}</p>
      {children}
    </section>
  );
}

const TYPE = [
  { name: "Heading", spec: "Futura Condensed ExtraBold or Sofia Sans Condensed, 800, uppercase, tracking -0.03em, leading 0.86", sample: <span className={`${heading} text-6xl sm:text-8xl`}>Save it, Savvr it</span> },
  { name: "Label", spec: "Sofia Sans Condensed, 700, tracking -0.03em. Chips, tabs and corner marks", sample: <span className="font-heading text-3xl font-bold tracking-tight">Pick your bag</span> },
  { name: "Body", spec: "Inter Tight, 600, 16px, leading 1.3. Two or three short sentences at most", sample: <span className="block max-w-[34ch] text-lg font-semibold leading-snug">Good food from shops near you, sold as a Surprise Bag at closing time.</span> },
  { name: "Note", spec: "Nothing You Could Do, 400, lowercase, tilted -7 degrees. One short aside per section", sample: <NoteSpecimen /> },
];

const RECIPES = [
  { want: "Recolour the whole site", where: "src/styles/tokens.css", how: "Pick colours in the editor, press Copy CSS, and paste the lines over the ones with the same names." },
  { want: "Change a bag's colours", where: "src/styles/tokens.css", how: "Edit its [data-bag] line. Stage, lettering, chips and copy all follow." },
  { want: "Change the heading font", where: "src/styles/fonts.css", how: "Replace the font faces, then update --font-heading in tokens.css. Condensed and very heavy works best, because the layout is sized for it." },
  { want: "Change the words", where: "src/content", how: "home.ts holds the home page, business.ts the business page, and site.ts the menu, footer, WhatsApp number and links." },
  { want: "Change photos, logo and the 3D bag", where: "public/savvr", how: "Swap files under the same names, or change the paths in the content file." },
  { want: "Add or remove a bag", where: "src/content/home.ts", how: "Add an entry to BAGS, its palette in tokens.css, and its id in types/content.ts. The orbit spaces itself." },
  { want: "Change the commission or prices", where: "src/content/business.ts and home.ts", how: "Edit COMMISSION or the bag's price. The receipt and the price stickers work themselves out." },
  { want: "Make the motion calmer or faster", where: "src/lib/motion.ts", how: "Durations, staggers and easings are in MOTION. Visitors who ask for reduced motion already get a still version." },
  { want: "Soften or flatten section edges", where: "src/styles/tokens.css", how: "Lower --curve-depth. Zero gives straight edges." },
];

export default function DesignSystem() {
  return (
    <div className="min-h-screen overflow-x-clip bg-canvas font-medium text-brand">
      <PeelFilters />
      <header className="arc-cut bg-brand text-brand-ink">
        <div className="mx-auto max-w-7xl px-5 pb-[max(14vw,6rem)] pt-10 sm:px-8 sm:pt-14">
          <h1 className={`${heading} text-[clamp(4.5rem,15vw,13rem)] leading-[.78]`}>
            Design<br />system
          </h1>
          <p className="mt-6 max-w-[52ch] text-lg font-semibold leading-snug">
            Colours, type, shapes and motion for Savvr, kept as tokens. Change a colour here and the whole site follows.
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16">
        <div className="lg:order-last">
          <div className="lg:sticky lg:top-6"><ThemeEditor /></div>
        </div>

        <main className="space-y-28">
          <Section id="colour" title="Colour" lead="Seven roles carry the brand. Components ask for a role, never a raw colour, so a theme only has to answer these seven.">
            <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
              {COLOUR_ROLES.map(({ token, label, use }) => (
                <li key={token}>
                  <div className="h-28 rounded-2xl ring-1 ring-inset ring-brand/25" style={{ background: `var(${token})` }} />
                  <h3 className="mt-3 flex items-baseline justify-between gap-3 font-body font-semibold">{label} <span className="text-sm"><TokenValue token={token} /></span></h3>
                  <p className="text-sm text-brand/80">{use}</p>
                  <code className="text-xs">{token}</code>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="bags" title="Bag palettes" lead="Each bag owns a stage: one loud background, and darker or lighter tones of the same hue for everything on it. Set data-bag on any element to switch.">
            <ul className="grid gap-5 sm:grid-cols-2">
              {BAGS.map((p) => (
                <li key={p.id} id={`palette-${p.id}`} data-bag={p.id} className="flex flex-col gap-4 overflow-hidden rounded-3xl p-6" style={{ background: "var(--bg)", color: "var(--ink)" }}>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className={`${heading} text-5xl`} style={{ color: "var(--word)" }}>The {p.word}</h3>
                    <span className="size-10 shrink-0 rounded-full" style={{ background: "var(--ring)" }} title="Ring" />
                  </div>
                  <p className="max-w-[36ch] font-semibold leading-snug">{p.copy}</p>
                  <div className="flex flex-wrap gap-2">{p.tags.slice(0, 2).map((t) => <Tag key={t}>{t}</Tag>)}</div>
                  <dl className="mt-auto space-y-1 rounded-xl bg-black/75 p-3 text-xs text-white [&>div]:flex [&>div]:justify-between [&>div]:gap-3">
                    <div><dt>Copy on stage</dt><dd><Contrast ink="--ink" on="--bg" id={`palette-${p.id}`} /></dd></div>
                    <div><dt>Chip text</dt><dd><Contrast ink="--tag-ink" on="--tag-bg" id={`palette-${p.id}`} /></dd></div>
                  </dl>
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-[60ch]">
              Keep copy and chips at 4.5:1 or better. People read prices and pickup times here, often outside on a phone.
            </p>
          </Section>

          <Section id="type" title="Type" lead="Very large, very heavy and condensed for the message. Everything else stays small and quiet.">
            <ul className="divide-y divide-dotted divide-brand/50 border-y border-dotted border-brand/50">
              {TYPE.map(({ name, spec, sample }) => (
                <li key={name} className="grid gap-4 py-7 md:grid-cols-[11rem_minmax(0,1fr)]">
                  <div><h3 className="font-body font-semibold">{name}</h3><p className="mt-1 text-sm text-brand/80">{spec}</p></div>
                  <div className="flex items-center overflow-hidden">{sample}</div>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="shape" title="Shape and material" lead="Nothing on the page is a plain rectangle. Edges bow, corners are generous, paper is creased and shadows are hard.">
            <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
              <li>
                <div className="arc-cut h-36 bg-brand" style={{ "--arc-h": "calc(var(--curve-depth) * .25)" } as React.CSSProperties} />
                <h3 className="mt-3 font-body font-semibold">Bowed edge</h3><p className="text-sm text-brand/80">Sections end in a slightly lopsided curve. Add the class arc-cut.</p><code className="text-xs">--curve-depth</code>
              </li>
              <li>
                <div className="h-36 bg-[url(/savvr/photos/crusty-1.webp)] bg-cover" style={{ borderRadius: "var(--radius-shot)" }} />
                <h3 className="mt-3 font-body font-semibold">Photo corner</h3><p className="text-sm text-brand/80">Photos are always tilted two to eight degrees and taped on.</p><code className="text-xs">--radius-shot</code>
              </li>
              <li>
                <div className="relative h-36 overflow-hidden rounded-2xl bg-brand"><span className="absolute inset-0 bg-[url(/savvr/props/paper.webp)] bg-cover opacity-20" /></div>
                <h3 className="mt-3 font-body font-semibold">Creased paper</h3><p className="text-sm text-brand/80">One image at 20% opacity over every flat colour.</p><code className="text-xs">--paper-grain</code>
              </li>
              <li>
                <div className="flex h-36 items-center justify-center rounded-2xl bg-brand"><span className="size-20 -rotate-6 rounded-3xl bg-stage" style={{ boxShadow: "9px 13px 0 var(--drop-ink)" }} /></div>
                <h3 className="mt-3 font-body font-semibold">Hard shadow</h3><p className="text-sm text-brand/80">Offset, never blurred, like a cut-out on a table.</p><code className="text-xs">--drop-ink</code>
              </li>
              <li>
                <div className="flex h-36 items-center justify-center rounded-2xl bg-brand" style={{ "--peel": 1 } as React.CSSProperties}>
                  <Peel mode="manual" src={LIME_TAPE} width="160px" height="41px" back="lime" className="h-[41px] w-[160px]" />
                </div>
                <h3 className="mt-3 font-body font-semibold">Tape strip</h3><p className="text-sm text-brand/80">Holds one thing to another. Never decoration on its own.</p><code className="text-xs">{"<Peel>"}</code>
              </li>
            </ul>
          </Section>

          <Section id="components" title="Components" lead="Small pieces with no knowledge of the page. They take their colours from whatever surface they sit on.">
            <ul className="divide-y divide-dotted divide-brand/50 border-y border-dotted border-brand/50">
              <li className="grid items-center gap-5 py-7 md:grid-cols-[11rem_minmax(0,1fr)]">
                <div><h3 className="font-body font-semibold">Tag</h3><p className="mt-1 text-sm text-brand/80">Names a section or a quality. One to four words.</p></div>
                <div className="flex flex-wrap gap-3">
                  <span className="[--tag-bg:var(--brand)] [--tag-ink:var(--brand-ink)]"><Tag>Pick your bag</Tag></span>
                  {(["crusty", "sweet", "gooey"] as const).map((id) => <span key={id} data-bag={id}><Tag>{id}</Tag></span>)}
                </div>
              </li>
              <li className="grid items-center gap-5 py-7 md:grid-cols-[11rem_minmax(0,1fr)]">
                <div><h3 className="font-body font-semibold">Explore button</h3><p className="mt-1 text-sm text-brand/80">The one call to action on a stage. Hover turns the dots and floods the face.</p></div>
                <div className="relative size-fit rotate-[8deg] [&>a]:relative"><ExploreButton href="#components" label="EXPLORE" /></div>
              </li>
              <li className="grid items-center gap-5 py-7 md:grid-cols-[11rem_minmax(0,1fr)]">
                <div><h3 className="font-body font-semibold">Pill button</h3><p className="mt-1 text-sm text-brand/80">Solid for the main action, outline for the second. WhatsApp links carry the icon.</p></div>
                <div className="flex flex-wrap gap-3 [--pill-bg:var(--brand)] [--pill-ink:var(--brand-ink)]">
                  <PillButton href="#components" icon={WhatsAppIcon}>Join on WhatsApp</PillButton>
                  <PillButton href="#components" look="outline">For business</PillButton>
                </div>
              </li>
            </ul>
          </Section>

          <Section id="motion" title="Motion" lead="Things arrive like objects: they rise, flip, peel and overshoot a little. Nothing simply fades in.">
            <MotionDemos />
          </Section>

          <Section id="recipes" title="How to change it" lead="Where each kind of change is made.">
            <ul className="divide-y divide-dotted divide-brand/50 border-y border-dotted border-brand/50">
              {RECIPES.map(({ want, where, how }) => (
                <li key={want} className="grid gap-x-8 gap-y-1 py-5 md:grid-cols-[14rem_minmax(0,1fr)]">
                  <h3 className="font-body font-semibold">{want}</h3>
                  <div><p>{how}</p><code className="text-sm">{where}</code></div>
                </li>
              ))}
            </ul>
          </Section>
        </main>
      </div>
    </div>
  );
}
