import { BrandMark } from "~/components/BrandLogo";
import { FxCard } from "~/components/FxCard";
import { Reveal } from "~/components/motion";
import { cx } from "~/lib/ui";

/** Company logos, shown small: work history, not endorsements. Used on /about and /services. */
const CAREER: { where: string; note?: string; role: string; when: string; logo?: string }[] = [
  { where: "US Auto Parts", note: "Now CarParts.com", role: "Top Sales Rep", when: "2017–2019", logo: "/images/logos/carparts.svg" },
  { where: "ASAP Tickets", role: "Travel Sales", when: "2019", logo: "/images/logos/asap-tickets.svg" },
  { where: "Intuit (QuickBooks)", role: "Support, Appointment Setting & Sales", when: "2020–2024", logo: "/images/logos/intuit.svg" },
  { where: "AI for Business", role: "Revenue Operations", when: "2025–now", logo: "/images/logos/ai-for-business.png" },
  { where: "LeadBoosterX", role: "Founder, GoHighLevel Builds", when: "Now" },
];

/**
 * The five career cards as an endless sideways marquee (styles: `.marquee` in styles.css). The row is
 * drawn twice so the loop is seamless; the copy is hidden from screen readers. Hovering pauses it, and
 * reduced-motion visitors get a still row they can scroll.
 */
export function CareerCards({ className }: { className?: string }) {
  return (
    <Reveal className={cx("reveal-pop", className)}>
      <div
        className="marquee"
        onPointerEnter={(e) => e.currentTarget.classList.add("is-paused")}
        onPointerLeave={(e) => e.currentTarget.classList.remove("is-paused")}
      >
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ol key={copy} aria-hidden={copy === 1 || undefined} className={cx("flex shrink-0 gap-4 pr-4", copy === 1 && "marquee-copy")}>
              {CAREER.map((c) => (
                <li key={c.where} className="w-60 shrink-0">
                  <FxCard tilt={8} className="p-5">
                    <div className="fx-icon fx-logo flex h-8 items-center">
                      {c.logo ? (
                        <img src={c.logo} alt="" loading="lazy" className="max-h-6 max-w-full object-contain object-left" />
                      ) : (
                        <BrandMark className="size-8" />
                      )}
                    </div>
                    <div className="fx-lift">
                      <span className="mt-3 block font-mono text-xs text-muted-foreground">{c.when}</span>
                      <h3 className="mt-2 font-semibold">{c.where}</h3>
                      {c.note && <p className="text-xs text-muted-foreground">{c.note}</p>}
                      <p className="mt-1 text-sm">{c.role}</p>
                    </div>
                  </FxCard>
                </li>
              ))}
            </ol>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

