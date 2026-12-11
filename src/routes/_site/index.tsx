import { Link, createFileRoute } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import {
  ArrowRight,
  ArrowRightLeft,
  BellRing,
  Building2,
  Check,
  ChevronDown,
  ClipboardList,
  Rocket,
  ShieldCheck,
  TrendingUp,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { CareerCards } from "~/components/CareerPath";
import { FxCard } from "~/components/FxCard";
import { IntroVideo } from "~/components/IntroVideo";
import { Reveal, STAGGER } from "~/components/motion";
import { AmbientGlow, BookCallButton, Container, Pill } from "~/components/ui";
import { FAQS, HOME_FAQ_QUESTIONS } from "~/lib/faqs";
import { GUARANTEE, RESULTS, TRUST } from "~/lib/offer";
import { PROJECTS } from "~/lib/projects";
import { seo } from "~/lib/seo";
import { card, cx, focusRing, gradientText } from "~/lib/ui";

export const Route = createFileRoute("/_site/")({
  head: () =>
    seo({
      title: "Fastest Reply Wins the Customer: GoHighLevel Systems | LeadBoosterX",
      description:
        "The fastest reply wins the customer. A HighLevel Certified Admin builds GoHighLevel systems that answer leads in seconds, follow up and send reminders.",
      path: "/",
    }),
  component: HomePage,
});

const HOME_FAQS = HOME_FAQ_QUESTIONS.map((q) => FAQS.find((f) => f.q === q)!);

/** What Ericson brings, shown in the About me section. */
const BRING = [
  "HighLevel Certified Admin",
  "GoHighLevel CRM, funnels & calendars",
  "Pipelines & follow-up automation",
  "AI chat & voice automation",
  "Sales, appointment setting & closing",
  "Revenue recovery (failed payments & chargebacks)",
];

/** Proof: the live system first, then two demo builds. Each links to the Projects page. */
const PROOF: { slug: string; tag: string; live?: boolean; image: string; text: string }[] = [
  {
    slug: "payment-recovery",
    tag: "Live system",
    live: true,
    image: "/projects/payment-recovery-live.webp",
    text: "Running for a membership business: a failed payment opens a pipeline, alerts the team and tracks every call to recovered or cancelled.",
  },
  {
    slug: "freight-quote-capture",
    tag: "Demo build",
    image: "/projects/northline-freight-poster.webp",
    text: "All three stages for a freight broker: quote form, automatic follow-up until a call is booked, then won or lost.",
  },
  {
    slug: "upholstery-quote-site",
    tag: "Demo build",
    image: "/projects/ridgeway-upholstery-poster.webp",
    text: "A quote form in the hero, then an email, a text and a consultation invite that move each job to won or lost.",
  },
];

const PATHS: { id: string; audience: string; icon: LucideIcon; text: string }[] = [
  {
    id: "switching",
    audience: "Switching to GoHighLevel",
    icon: ArrowRightLeft,
    text: "Move your contacts, pipelines and calendars over, and start from a clean, documented build.",
  },
  {
    id: "on-ghl",
    audience: "Already on GoHighLevel",
    icon: Wrench,
    text: "Audit and fix it: tidy pipelines, repair workflows, and connect your forms, calendars and phone.",
  },
  {
    id: "agencies",
    audience: "Agencies & consultants",
    icon: Building2,
    text: "A certified builder for your client accounts: workflows, funnels, pipelines and snapshots.",
  },
];

const STEPS: { days: string; title: string; text: string; icon: LucideIcon }[] = [
  {
    days: "Step 1",
    title: "Audit & plan",
    text: "We map how leads come in, how they're followed up and how deals close today, and what to build first.",
    icon: ClipboardList,
  },
  {
    days: "Step 2",
    title: "Build",
    text: "Capture, Nurture and Close set up in your own GoHighLevel account.",
    icon: Wrench,
  },
  {
    days: "Step 3",
    title: "Test & go live",
    text: "Every form, workflow, calendar and reminder is tested end to end, then switched on.",
    icon: Rocket,
  },
  {
    days: "After launch",
    title: "Manage (optional)",
    text: "Monthly management keeps it running, with a plain-English report.",
    icon: TrendingUp,
  },
];

/** CSS custom property for the checklist stagger. */
const idx = (i: number) => ({ "--i": i }) as CSSProperties;

function HomePage() {
  return (
    <>
      {/* Hero: the promise and the button first, the intro video beside it */}
      <section className="theme-dark relative isolate overflow-hidden bg-background">
        <AmbientGlow grid horizon />
        <Container className="pb-14 pt-10 sm:pt-14 lg:pb-16">
          <div className="grid items-center gap-10 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] xl:gap-12">
            <Reveal>
              <Pill>GoHighLevel · Capture → Nurture → Close</Pill>
              <h1 className="mt-5 text-4xl font-bold leading-[1.08] sm:text-5xl">
                The Fastest Reply Wins the Customer. <span className={cx(gradientText, "block")}>I Make Sure It's Yours.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg">
                I build GoHighLevel systems that answer every lead in seconds, follow up automatically, and remind them before the call, so
                you win the deals you're already paying for.
              </p>
              <div className="mt-7 flex flex-col items-start gap-3">
                <BookCallButton className="sheen glow" />
                <p className="text-sm text-muted-foreground">Free 30-minute call. We'll find your biggest leak and what to fix first.</p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <IntroVideo expandOnPlay />
            </Reveal>
          </div>

          <ul className="mt-12 grid gap-3 border-t border-border pt-6 sm:grid-cols-3" aria-label="Background">
            {TRUST.map((t, i) => (
              <Reveal as="li" delay={0.2 + i * STAGGER} key={t} className="flex items-start gap-2 text-sm text-foreground">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                {t}
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Career path: companies worked with */}
      <section className="border-b border-border" aria-labelledby="career-title">
        <Container className="py-14 lg:py-16">
          <Pill>Career</Pill>
          <h2 id="career-title" className="mt-5 max-w-3xl text-3xl font-bold sm:text-4xl">
            Companies <span className={gradientText}>I've Worked With</span>
          </h2>
          <p className="mt-4 max-w-2xl text-lg">
            10+ years in sales, support and revenue work at these companies taught me where leads slip away. Now I build the fix in
            GoHighLevel.
          </p>
          <CareerCards className="mt-10" />
        </Container>
      </section>

      {/* Proof */}
      <section className="border-t border-border bg-surface/60" aria-labelledby="proof-title">
        <Container className="py-16 lg:py-20">
          <Pill>See it built</Pill>
          <h2 id="proof-title" className="mt-5 text-3xl font-bold sm:text-4xl">
            Real GoHighLevel Builds You Can Look Inside
          </h2>
          <p className="mt-4 max-w-2xl text-lg">One system running for a client today, and demo builds that show the whole journey from form to sale.</p>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {PROOF.map((pr, i) => {
              const p = PROJECTS.find((x) => x.slug === pr.slug);
              if (!p) return null;
              return (
                <Reveal as="li" delay={i * 0.12} key={pr.slug} className={cx("reveal-pop", pr.live && "md:col-span-2")}>
                  <FxCard tilt={pr.live ? 3 : 5} className={cx("flex flex-col overflow-hidden", pr.live && "lg:flex-row")}>
                    <div
                      className={cx(
                        "relative aspect-video shrink-0 overflow-hidden border-b border-border bg-soft",
                        pr.live && "lg:w-3/5 lg:border-b-0 lg:border-r",
                      )}
                    >
                      <img src={pr.image} alt="" loading="lazy" className="size-full object-cover object-top" />
                      {pr.live && (
                        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-success px-3 py-1.5 text-sm font-semibold text-white shadow">
                          <span className="size-2 rounded-full bg-white motion-safe:animate-pulse" aria-hidden="true" />
                          {pr.tag}
                        </span>
                      )}
                    </div>
                    <div className="fx-lift flex flex-1 flex-col justify-center p-7 sm:p-8">
                      <h3 className="text-xl font-bold sm:text-2xl">{p.title}</h3>
                      <p className="mt-3 text-base leading-relaxed">{pr.text}</p>
                    </div>
                  </FxCard>
                </Reveal>
              );
            })}
          </ul>
          <Link
            to="/projects"
            className={cx("mt-8 inline-flex items-center gap-1.5 rounded text-sm font-semibold text-primary hover:underline", focusRing)}
          >
            See every build, with videos and workflows
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Container>
      </section>

      {/* About me */}
      <section aria-labelledby="about-title">
        <Container className="py-16 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
            <Reveal className="reveal-pop">
              <figure className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-border shadow-2xl shadow-[oklch(0.25_0.12_255/0.25)]">
                <img
                  src="/images/ericson.webp"
                  alt="Portrait of Ericson Largo"
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
                <figcaption className="absolute inset-x-4 bottom-4 rounded-xl border border-white/15 bg-black/35 px-4 py-3 text-white backdrop-blur-md">
                  <span className="block font-display text-lg font-semibold">Ericson Largo</span>
                  <span className="block text-sm text-white/80">Founder, LeadBoosterX · HighLevel Certified Admin</span>
                </figcaption>
              </figure>
            </Reveal>
            <Reveal delay={0.12}>
              <Pill>About me</Pill>
              <h2 id="about-title" className="mt-5 text-3xl font-bold sm:text-4xl">
                Hi, I'm Ericson. <span className={gradientText}>I Fix the Gaps Where Leads Slip Away.</span>
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed">
                <p className="font-display text-xl font-semibold leading-snug text-foreground">
                  Most businesses don't lose customers to bad marketing. They lose them in the gaps: no reply, no follow-up, no-show.
                </p>
                <p>
                  In 10+ years of sales and support, including 5 at Intuit, I saw deals won or lost on how fast someone called back. Now,
                  as founder of LeadBoosterX and a HighLevel Certified Admin, I close those gaps in GoHighLevel: every lead captured,
                  followed up and moved to a booked call or a closed sale.
                </p>
              </div>
              <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {BRING.map((b, i) => (
                  <li key={b} style={idx(i)} className="fx-item flex items-start gap-2.5 text-sm text-foreground">
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-success/12 text-success">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
              <Link
                to="/about"
                className={cx("mt-8 inline-flex items-center gap-1.5 rounded text-sm font-semibold text-primary hover:underline", focusRing)}
              >
                More about me
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Who it is for */}
      <section aria-labelledby="paths-title">
        <Container className="py-16 lg:py-20">
          <Pill>Who it's for</Pill>
          <h2 id="paths-title" className="mt-5 text-3xl font-bold sm:text-4xl">
            Wherever You Are With GoHighLevel
          </h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {PATHS.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.12} className="reveal-pop">
                <FxCard tilt={6} className="p-6 sm:p-8">
                  <article id={p.id}>
                    <div className="flex items-center gap-3">
                      <span className="fx-icon inline-flex size-11 items-center justify-center rounded-xl bg-soft text-primary">
                        <p.icon className="size-5" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-lg font-bold text-foreground">{p.audience}</h3>
                    </div>
                    <p className="fx-lift mt-5 text-base leading-relaxed text-foreground">{p.text}</p>
                  </article>
                </FxCard>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 flex flex-col items-center gap-2 text-center">
            <BookCallButton className="sheen glow" />
            <p className="text-sm text-muted-foreground">Not sure which fits? We'll work it out on the call.</p>
          </div>
        </Container>
      </section>

      {/* Results: hidden until a client approves sharing numbers */}
      {RESULTS.length > 0 && (
        <section className="border-t border-border bg-surface/60" aria-labelledby="results-title">
          <Container className="py-16 lg:py-20">
            <Pill>Results</Pill>
            <h2 id="results-title" className="mt-5 text-3xl font-bold sm:text-4xl">
              Real Numbers From Real Builds
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {RESULTS.map((r) => (
                <li key={r.label} className={cx(card, "p-6")}>
                  <p className="font-display text-4xl font-bold text-primary">{r.value}</p>
                  <p className="mt-2 font-semibold text-foreground">{r.label}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{r.context}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-20 border-t border-border bg-surface/60" aria-labelledby="how-title">
        <Container className="py-16 lg:py-20">
          <Pill>How it works</Pill>
          <h2 id="how-title" className="mt-5 text-3xl font-bold sm:text-4xl">
            From Audit to Launch
          </h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal as="li" delay={i * 0.1} key={s.title} className="reveal-pop">
                <FxCard tilt={6} className="p-6">
                  <span className="fx-icon inline-flex size-10 items-center justify-center rounded-xl bg-soft text-primary">
                    <s.icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="fx-lift">
                    <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-accent-foreground">{s.days}</p>
                    <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed">{s.text}</p>
                  </div>
                </FxCard>
              </Reveal>
            ))}
          </ol>

          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-success/30 bg-success/8 p-6 sm:flex-row sm:items-start">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-success/15 text-success">
              <BellRing className="size-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xl font-bold text-foreground">{GUARANTEE.headline}</p>
              <p className="mt-1">{GUARANTEE.contract}</p>
              <p className="mt-2 text-xs text-muted-foreground">{GUARANTEE.fineprint}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Quick answers: the questions that stop people from booking, first */}
      <section id="faq" className="scroll-mt-20" aria-labelledby="faq-title">
        <Container className="py-16 lg:py-20">
          <div className="grid gap-8 xl:grid-cols-[1fr_1.6fr] xl:gap-14">
            <div className="xl:sticky xl:top-24 xl:self-start">
              <Pill>Quick answers</Pill>
              <h2 id="faq-title" className="mt-5 text-3xl font-bold sm:text-4xl">
                Before You Book
              </h2>
              <Link
                to="/contact"
                className={cx("mt-5 inline-flex items-center gap-1.5 rounded text-sm font-semibold text-primary hover:underline", focusRing)}
              >
                See all {FAQS.length} questions
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="divide-y divide-border border-y border-border">
              {HOME_FAQS.map((f, i) => (
                <details key={f.q} open={i === 0} className="group">
                  <summary
                    className={cx(
                      "flex cursor-pointer list-none items-center justify-between gap-6 rounded py-5 font-display font-semibold text-foreground [&::-webkit-details-marker]:hidden",
                      focusRing,
                    )}
                  >
                    <h3 className="text-lg font-semibold">{f.q}</h3>
                    <ChevronDown className="size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="max-w-2xl pb-6 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section aria-labelledby="final-cta-title">
        <Container className="pb-16 lg:pb-20">
          <div className="theme-dark relative isolate overflow-hidden rounded-3xl bg-background p-8 sm:p-12">
            <AmbientGlow />
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <h2 id="final-cta-title" className="text-2xl font-bold sm:text-3xl">
                  Find Out Where Your Leads Are Leaking.
                </h2>
                <p className="mt-2">
                  On a free 30-minute call we'll look at your GoHighLevel setup, or the one you need, find where leads slip through, and
                  decide what to fix first.
                </p>
              </div>
              <BookCallButton className="sheen glow shrink-0" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
