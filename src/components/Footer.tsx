import { Link } from "@tanstack/react-router";
import { Facebook, Mail } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { NAV } from "./Sidebar";
import { CONTACT } from "~/lib/config";
import { cx, focusRing } from "~/lib/ui";

export function Footer() {
  const year = new Date().getFullYear();
  const heading = "font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground";
  return (
    <footer className="theme-dark border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-10">
        <div className="grid gap-10 text-sm md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-sm space-y-3">
            <Link to="/" className={cx("inline-block rounded-lg", focusRing)} aria-label="LeadBoosterX Revenue Systems, home">
              <BrandLogo size="md" />
            </Link>
            <p className="text-sm font-medium text-foreground">Ericson Largo · GoHighLevel Specialist</p>
            <p className="font-mono text-xs text-muted-foreground">Capture · Nurture · Close</p>
          </div>
          <nav aria-label="Footer">
            <p className={heading}>Explore</p>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className={cx("rounded text-body hover:text-primary", focusRing)}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className={heading}>Packages</p>
            <ul className="mt-4 space-y-2.5">
              {["Complete System", "Fix One Stage", "Monthly Management"].map((p) => (
                <li key={p}>
                  <Link to="/services" className={cx("rounded text-body hover:text-primary", focusRing)}>
                    {p}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={heading}>Certified</p>
            <Link to="/certification" className={cx("mt-4 block rounded text-body hover:text-primary", focusRing)}>
              HighLevel Certified Admin
            </Link>
            <Link to="/book-a-call" className={cx("mt-4 inline-flex rounded font-display font-semibold text-primary hover:underline", focusRing)}>
              Book a Free Growth Call →
            </Link>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} LeadBoosterX · Ericson Largo
            <span className="mx-2" aria-hidden="true">·</span>
            <Link to="/privacy" className={cx("rounded hover:text-primary", focusRing)}>
              Privacy
            </Link>
          </p>
          <div className="flex items-center gap-4">
            <a href={`mailto:${CONTACT.email}`} className={cx("inline-flex items-center gap-2 rounded hover:text-primary", focusRing)}>
              <Mail className="size-4" aria-hidden="true" />
              <span className="break-all">{CONTACT.email}</span>
            </a>
            <a
              href={CONTACT.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className={cx("inline-flex size-9 items-center justify-center rounded-lg border border-border hover:bg-hover hover:text-primary", focusRing)}
            >
              <Facebook className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
