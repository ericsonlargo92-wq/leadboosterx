import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { CareerCards } from "~/components/CareerPath";
import { Container, CtaBlock, Pill } from "~/components/ui";
import { seo } from "~/lib/seo";
import { PERSON, webPageJsonLd } from "~/lib/schema";
import { gradientText } from "~/lib/ui";

export const Route = createFileRoute("/_site/about")({
  head: () =>
    seo({
      title: "About Ericson Largo — Founder of LeadBoosterX",
      description:
        "HighLevel Certified Admin with 10+ years in sales, support and revenue roles. Ericson Largo builds GoHighLevel systems that capture, nurture and close.",
      path: "/about",
      crumb: "About",
      jsonLd: [
        webPageJsonLd("ProfilePage", "/about", "About Ericson Largo", "Founder of LeadBoosterX and HighLevel Certified Admin.", {
          mainEntity: { "@id": PERSON },
        }),
      ],
    }),
  component: AboutPage,
});


const BRING = [
  "HighLevel Certified Admin",
  "GoHighLevel CRM, funnels & calendars",
  "Pipelines & follow-up automation",
  "AI chat & voice automation",
  "Sales, appointment setting & closing",
  "Revenue recovery (failed payments & chargebacks)",
];

function AboutPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
        {/* Left column */}
        <div className="space-y-6 lg:sticky lg:top-8 lg:self-start">
          <figure className="relative overflow-hidden rounded-3xl border border-border">
            <img
              src="/images/ericson.webp"
              alt="Portrait of Ericson Largo"
              width={800}
              height={1000}
              className="aspect-[4/5] w-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
            <figcaption className="absolute inset-x-4 bottom-4 rounded-xl border border-white/15 bg-black/35 px-4 py-3 text-white backdrop-blur-md">
              <span className="block font-display text-lg font-semibold">Ericson Largo</span>
              <span className="block text-sm text-white/80">Founder, LeadBoosterX</span>
            </figcaption>
          </figure>
          <div className="rounded-2xl border border-soft-border bg-soft p-5">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-primary">Core Philosophy</p>
            <p className="mt-2 text-lg text-foreground">
              Businesses don't need more complicated marketing. <strong className="font-semibold">They need better systems.</strong>
            </p>
          </div>
        </div>

        {/* Right column */}
        <div>
          <Pill>Background &amp; Approach</Pill>
          <h1 className="mt-5 text-4xl font-bold sm:text-5xl">
            Get Seen. <span className={gradientText}>Get Leads.</span> Get Customers.
          </h1>
          <div className="mt-6 space-y-4 text-base leading-relaxed">
            <p className="font-display text-xl font-semibold leading-snug text-foreground">
              Most businesses don't lose customers to bad marketing. They lose them in the gaps: no reply, no follow-up, no-show.
            </p>
            <p>
              I'm Ericson Largo, founder of LeadBoosterX and a HighLevel Certified Admin. In 10+ years of sales and support, including 5
              at Intuit, I saw deals won or lost on how fast someone called back.
            </p>
            <p>Now I close those gaps in GoHighLevel: every lead captured, followed up and moved to a booked call or a closed sale.</p>
          </div>

          <div className="mt-6 rounded-xl border border-border bg-surface p-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-foreground">The goal is simple</p>
            <p className="mt-2 font-mono text-sm text-foreground">Respond faster, follow up every time, and turn more conversations into customers.</p>
          </div>

          <h2 className="mt-10 text-2xl font-bold">What I Bring</h2>
          <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {BRING.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-sm text-foreground">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-success/12 text-success">
                  <Check className="size-3.5" aria-hidden="true" />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="mt-20" aria-labelledby="career-title">
        <h2 id="career-title" className="text-3xl font-bold">
          Career Path
        </h2>
        <CareerCards className="mt-8" />
      </section>

      <div className="mt-20">
        <CtaBlock title="Want a System Like This?" text="Book a free 30-minute call. We'll look at your setup and find the biggest leak." />
      </div>
    </Container>
  );
}
