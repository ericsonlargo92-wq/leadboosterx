import { Link, createFileRoute } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { ArrowRight, BadgeCheck, Briefcase, Check, ChevronDown, Handshake, RefreshCw, ShieldCheck, Sparkles, Workflow, Wrench, type LucideIcon } from "lucide-react";
import { CareerCards } from "~/components/CareerPath";
import { FxCard } from "~/components/FxCard";
import { Reveal } from "~/components/motion";
import { BookCallButton, Container, CtaBlock, Pill } from "~/components/ui";
import { SITE_URL } from "~/lib/config";
import { FAQS } from "~/lib/faqs";
import { HIRE_FAQS, SERVICES_PATH } from "~/lib/hire";
import { CREDENTIAL } from "~/lib/offer";
import { BUSINESS, faqJsonLd, webPageJsonLd } from "~/lib/schema";
import { seo } from "~/lib/seo";
import { cx, focusRing } from "~/lib/ui";

const TITLE = "GoHighLevel Services: Built and Run for You | LeadBoosterX";
const DESCRIPTION =
  "Ericson Largo, a HighLevel Certified Admin, sets up, fixes and runs GoHighLevel so every lead is captured, followed up and closed. Three packages, no long-term contract.";

const PACKAGES: { name: string; icon: LucideIcon; tagline: string; recommended?: boolean; includes: string[] }[] = [
  {
    name: "Fix One Stage",
    icon: Wrench,
    tagline: "Already on GoHighLevel with one weak spot.",
    includes: ["Audit of your current setup", "Rebuild of one stage: Capture, Nurture or Close", "Broken workflows and triggers repaired"],
  },
  {
    name: "Complete System",
    icon: Workflow,
    tagline: "Capture → Nurture → Close, built and connected.",
    recommended: true,
    includes: [
      "Funnels, forms, chat widget and missed-call text-back",
      "Pipelines, SMS and email follow-up, reminders",
      "Calendars, no-show recovery, payment links, review requests",
      "Contacts and pipelines moved from your old CRM",
    ],
  },
  {
    name: "Monthly Management",
    icon: RefreshCw,
    tagline: "Keep it running and improving. Month-to-month.",
    includes: ["Workflow and automation upkeep", "New funnels, forms and campaigns as needed", "Plain-English monthly report"],
  },
];

const REASONS: { text: string; icon: LucideIcon; link?: "/certification" }[] = [
  { text: "HighLevel Certified Admin, with a credential you can verify.", icon: BadgeCheck, link: "/certification" },
  { text: "10+ years in sales, support and revenue, including 5 years at Intuit.", icon: Briefcase },
  { text: "Built in your own account and tested before launch. You keep every funnel, workflow and contact.", icon: ShieldCheck },
  { text: "No long-term contract. Builds are one-time projects. Management is month-to-month.", icon: Handshake },
];

/** CSS custom property for the checklist stagger. */
const idx = (i: number) => ({ "--i": i }) as CSSProperties;

/** The three questions shown here, with the answers used elsewhere on the site. */
const QUESTIONS = [
  "What does it cost to hire you?",
  "Can you fix my existing GoHighLevel account?",
  "Do you work with clients in the US and other time zones?",
].map((q) => {
  const f = [...HIRE_FAQS, ...FAQS].find((x) => x.q === q);
  if (!f) throw new Error(`Missing FAQ answer: ${q}`);
  return f;
});

const packagesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "GoHighLevel packages",
  itemListElement: PACKAGES.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: p.name,
      serviceType: "GoHighLevel setup and management",
      description: `${p.tagline} Includes: ${p.includes.join("; ")}.`,
      provider: { "@id": BUSINESS },
      areaServed: { "@type": "Place", name: "Worldwide" },
      url: `${SITE_URL}${SERVICES_PATH}#packages`,
    },
  })),
};

/** /packages and /hire-gohighlevel-freelancer redirect here. */
export const Route = createFileRoute("/_site/services")({
  head: () =>
    seo({
      title: TITLE,
      description: DESCRIPTION,
      path: SERVICES_PATH,
      crumb: "Services",
      jsonLd: [
        webPageJsonLd("WebPage", SERVICES_PATH, "GoHighLevel Services: Built and Run for You", DESCRIPTION),
        packagesJsonLd,
        faqJsonLd(QUESTIONS),
      ],
    }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <Container className="py-12 sm:py-16">
      <Pill>Services</Pill>
      <h1 className="mt-5 max-w-4xl text-4xl font-bold sm:text-5xl">GoHighLevel, Built and Run for You.</h1>
      <p className="mt-4 max-w-2xl text-lg">
        I'm Ericson Largo, a {CREDENTIAL}. I set up, fix and run GoHighLevel so every lead is captured, followed up and closed.
      </p>
      <BookCallButton className="mt-7" />
      <p className="mt-5 flex w-fit items-center gap-1.5 rounded-md border border-success/30 bg-success/10 px-2 py-0.5 text-xs font-semibold text-success">
        <BadgeCheck className="size-4" aria-hidden="true" />
        {CREDENTIAL} ·{" "}
        <Link to="/certification" className={cx("rounded underline hover:no-underline", focusRing)}>
          verify the credential
        </Link>
      </p>

      {/* Packages */}
      <section id="packages" className="mt-16 scroll-mt-20" aria-labelledby="packages-title">
        <h2 id="packages-title" className="sr-only">
          Packages
        </h2>
        <ul className="grid gap-5 lg:grid-cols-3">
          {PACKAGES.map((p, i) => (
            <Reveal as="li" delay={i * 0.12} key={p.name} className={cx("reveal-pop", p.recommended && "lg:-my-3")}>
              <FxCard featured={p.recommended} className={cx("flex flex-col p-6", p.recommended && "lg:py-9")}>
                {p.recommended && (
                  <span className="fx-badge absolute -top-3 left-6 z-10 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-primary to-accent px-3 py-1 text-xs font-semibold text-primary-foreground shadow-lg shadow-primary/30">
                    <Sparkles className="size-3.5" aria-hidden="true" />
                    Recommended
                  </span>
                )}
                <div className="flex items-start justify-between">
                  <span
                    className={cx(
                      "fx-icon inline-flex size-12 items-center justify-center rounded-xl",
                      p.recommended ? "bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-lg shadow-primary/30" : "bg-soft text-primary",
                    )}
                  >
                    <p.icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="font-display text-4xl font-bold leading-none text-foreground/[0.07]">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="fx-lift">
                  <h3 className="mt-5 text-2xl font-bold">{p.name}</h3>
                  <p className="mt-2 font-medium text-foreground">{p.tagline}</p>
                </div>
                <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
                  {p.includes.map((inc, j) => (
                    <li key={inc} style={idx(j)} className="fx-item flex items-start gap-2 text-sm text-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                      {inc}
                    </li>
                  ))}
                </ul>
              </FxCard>
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 text-center text-sm text-muted-foreground">Pricing depends on your setup. We'll scope it on the call.</p>
      </section>

      {/* Why work with me */}
      <h2 className="mt-20 text-3xl font-bold sm:text-4xl">Why Work With Me</h2>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {REASONS.map((r, i) => (
          <Reveal as="li" delay={i * 0.1} key={r.text} className="reveal-pop">
            <FxCard tilt={5} className="flex items-start gap-4 p-5 text-foreground">
              <span className="fx-icon inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-soft text-primary">
                <r.icon className="size-5" aria-hidden="true" />
              </span>
              {r.link ? (
                <Link to={r.link} className={cx("fx-lift mt-2 rounded hover:text-primary hover:underline", focusRing)}>
                  {r.text}
                </Link>
              ) : (
                <span className="fx-lift mt-2">{r.text}</span>
              )}
            </FxCard>
          </Reveal>
        ))}
      </ul>

      <h2 className="mt-16 text-2xl font-bold sm:text-3xl">Where I've Worked</h2>
      <CareerCards className="mt-6" />

      {/* Questions */}
      <div className="mx-auto mt-16 max-w-3xl">
        <h2 className="text-3xl font-bold sm:text-4xl">Questions</h2>
        <div className="mt-8 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
          {QUESTIONS.map((f, i) => (
            <details key={f.q} open={i === 0} className="group">
              <summary
                className={cx(
                  "flex cursor-pointer items-center justify-between gap-4 px-5 py-4 font-display font-semibold text-foreground hover:bg-hover sm:px-6",
                  focusRing,
                  "focus-visible:ring-inset focus-visible:ring-offset-0",
                )}
              >
                <h3 className="text-base font-semibold">{f.q}</h3>
                <ChevronDown className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed sm:px-6">{f.a}</p>
            </details>
          ))}
        </div>
        <Link to="/contact" className={cx("mt-5 inline-flex items-center gap-1.5 rounded text-sm font-semibold text-primary hover:underline", focusRing)}>
          More questions and answers
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-16">
        <CtaBlock
          title="Not sure which fits?"
          text="Book a free 30-minute call. We'll look at your setup and agree on the smallest build that fixes the biggest leak."
        />
      </div>
    </Container>
  );
}
