# 00 · Latest changes (2026-11-25 → 2026-12-11) — read this first

The rest of these docs were written on 2026-11-24 (commit `9f1994c`) and have been patched where they were wrong, but
**this file is the authoritative summary of everything since then**. If an older doc disagrees with this one, this one
wins. The exact live copy of every page is in `reference/page-text/` and the look is in `reference/screenshots/`
(both re-captured from www.leadboosterx.com on 2026-12-11, after commit `18b9280`).

Live version: branch `main`, commit **`18b9280`** (2026-12-11). Code: `source/leadboosterx-full-history.bundle`
(all branches) or `source/site-current/`.

## Site map now

| URL | What | Notes |
| --- | --- | --- |
| `/` | Home | Rebuilt 2026-12-11 (below) |
| `/projects` | Projects | Unchanged since 11-24 except the stitched customer-journey videos (below) |
| `/certification` | Certification | Unchanged |
| `/services` | **Services** (packages, why me, career, FAQs) | Simplified 2026-12-11. Was a 301 → /packages before 11-28 |
| `/about` | About | Shortened 2026-12-11, career cards with company logos |
| `/contact` | FAQs & Contact | Unchanged (14 FAQs; two answers re-worded, see "Package names") |
| `/privacy` | Privacy | Unchanged |
| `/book-a-call` | Booking (Cal.com, 30 min) | Opens straight on the calendar dates |
| `/packages` | 301 → `/services#packages` | Old URL |
| `/hire-gohighlevel-freelancer` | 301 → `/services#hire` | Old URL. **The `#hire` section no longer exists** (removed 2026-12-11), so it lands at the top of /services. Harmless; change the hash to `packages` or drop it if you touch that file. |

Menu (sidebar, drawer, footer): Home · Projects · Certification · **Services** · About · FAQs & Contact.
Sidebar profile card no longer shows the photo (availability, credential badge, Remote).

## Homepage `/` (rebuilt 2026-12-11)

Section order and key copy (full text: `reference/page-text/home.md`):

1. **Hero** (navy, `theme-dark`, glow + dot grid). Two columns on ≥1280px (text left, video right); stacked below.
   - Pill: `GoHighLevel · Capture → Nurture → Close`
   - **H1 (visible):** "The Fastest Reply Wins the Customer." + on its own line, blue gradient: "I Make Sure It's Yours."
     (chosen by the owner from 5 drafted options on 2026-12-11)
   - Sub: "I build GoHighLevel systems that answer every lead in seconds, follow up automatically, and remind them before
     the call, so you win the deals you're already paying for."
   - Yellow **Book a Free Growth Call** + "Free 30-minute call. We'll find your biggest leak and what to fix first."
   - **Intro video** (`IntroVideo expandOnPlay`, see below).
   - Trust strip (`TRUST` in `offer.ts`): HighLevel Certified Admin · 10+ years in sales and support, 5 at Intuit ·
     Built in your own account. You keep everything.
2. **Career** — Pill "Career" · H2 "Companies *I've Worked With*" · "10+ years in sales, support and revenue work at these
   companies taught me where leads slip away. Now I build the fix in GoHighLevel." · scrolling career marquee (`CareerCards`).
   Wording is "I've Worked With" on purpose: they were employers, not clients (owner first said "Companies I Work With";
   "Who builds it" was rejected as misleading).
3. **See it built** — Pill "See it built" · H2 "Real GoHighLevel Builds You Can Look Inside" · "One system running for a
   client today, and demo builds that show the whole journey from form to sale." · Payment Recovery Pipeline as a full-width
   card (big screenshot left on ≥1024px, green pulsing **Live system** badge) · Freight Quote System and Upholstery Shop Quote
   System as two half-width cards (website posters, **no "Demo build" badge** — owner asked to remove it) · link
   "See every build, with videos and workflows →" (/projects). Data: `PROOF` in `index.tsx` + titles from `projects.ts`.
4. **About me** — portrait `/images/ericson.webp` with name card · Pill "About me" · H2 "Hi, I'm Ericson. *I Fix the Gaps
   Where Leads Slip Away.*" · bold lead "Most businesses don't lose customers to bad marketing. They lose them in the gaps:
   no reply, no follow-up, no-show." · bio (10+ years, 5 at Intuit, founder, HighLevel Certified Admin) · the 6 "What I
   Bring" items (`BRING`) · "More about me →" (/about). This replaced the "Where leads leak" Capture/Nurture/Close section
   at the owner's request; the stage breakdown is no longer on the homepage.
5. **Who it's for** — "Wherever You Are With GoHighLevel" · 3 cards (Switching / Already on GHL / Agencies) · **one** yellow
   button under them + "Not sure which fits? We'll work it out on the call." (the three "Map out my system" links are gone).
6. Results — still hidden until `RESULTS` has approved entries.
7. **How it works** `#how-it-works` — "From Audit to Launch", 4 steps + the no-contract guarantee box (unchanged copy).
8. **Before You Book** `#faq` — Pill "Quick answers" · 5 FAQs ordered by objection (`HOME_FAQ_QUESTIONS` in `faqs.ts`):
   What does it cost? · Do I need to sign a long-term contract? · Can you fix my existing GoHighLevel account? · Do I need my
   own GoHighLevel account? · How do we get started? · "See all 14 questions →".
9. **Final CTA** — "Find Out Where Your Leads Are Leaking." · "On a free 30-minute call we'll look at your GoHighLevel setup,
   or the one you need, find where leads slip through, and decide what to fix first." · yellow button (the "See the packages"
   link was removed).

Meta: title **"Fastest Reply Wins the Customer: GoHighLevel Systems | LeadBoosterX"**, description "The fastest reply wins the
customer. A HighLevel Certified Admin builds GoHighLevel systems that answer leads in seconds, follow up and send reminders."

## Services `/services` (rewritten 2026-12-11)

Full text: `reference/page-text/services.md`. Keep the `#packages` anchor (old /packages links and the JSON-LD point to it).

1. Hero: Pill "Services" · H1 "GoHighLevel, Built and Run for You." · "I'm Ericson Largo, a HighLevel Certified Admin. I set up,
   fix and run GoHighLevel so every lead is captured, followed up and closed." · button · green line "HighLevel Certified Admin ·
   verify the credential" (→ /certification).
2. **Packages** `#packages` (sr-only H2), 3 animated cards, recommended in the middle:
   - **Fix One Stage** (Wrench icon) · **Complete System** (Workflow icon, Recommended, spinning gradient border) ·
     **Monthly Management** (RefreshCw icon). Includes lists are in `services.tsx` (`PACKAGES`, local to the page).
   - "Pricing depends on your setup. We'll scope it on the call."
3. **Why Work With Me** — 4 cards: HighLevel Certified Admin (links to /certification) · 10+ years in sales and support ·
   Built in your own account · No long-term contract (icons BadgeCheck, Briefcase, ShieldCheck, Handshake).
4. H2 **"Where I've Worked"** (30px) + career marquee.
5. **Questions** — 3 FAQs picked by exact question text from `HIRE_FAQS` + `FAQS`, link "More questions and answers" (/contact).
6. CTA band "Not sure which fits?" · "Book a free 30-minute call. We'll look at your setup and agree on the smallest build that
   fixes the biggest leak."

Removed from Services on 2026-12-11: jump nav, the hire/VA section (`#hire`), the 1-minute explainer, outcomes, skills,
"Also find me on", the long guarantee box and the other FAQs. (Between 11-28 and 12-11 Services held all of those; that
version is in git history at `59f950d`.)

## About `/about` (shortened 2026-12-11)

Old two-column layout kept (owner liked it), copy summarized. Full text: `reference/page-text/about.md`.
Left (sticky): portrait + Core Philosophy "Businesses don't need more complicated marketing. **They need better systems.**"
Right: Pill "Background & Approach" · H1 "Get Seen. *Get Leads.* Get Customers." · bold lead (the "gaps" line) · 2 short bio
paragraphs · "The goal is simple" box · **What I Bring** (6 items) · **Career Path** H2 + career marquee · CTA "Want a System Like This?".

## Package names (unified 2026-12-11)

Everywhere (Services, FAQs, `offer.ts` `PACKAGES`, `hire.ts`, JSON-LD, `llms.txt`, `llms-full.txt`):
**Fix One Stage · Complete System · Monthly Management.** The old names (Single-Stage Build / Complete Capture → Nurture →
Close System / GoHighLevel Management) must not come back. Exception: the contact form dropdown values in
`src/lib/contact-schema.ts` were left as they were (changing them could change how submissions arrive).
FAQ "How do we get started?" now says "Book a free 30-minute growth call" (was "strategy call").

## Career data (`src/components/CareerPath.tsx`)

Real dates supplied by the owner — do not change without them:

| Company | Role | Years | Logo file |
| --- | --- | --- | --- |
| US Auto Parts (note "Now CarParts.com") | Top Sales Rep | 2017–2019 | `/images/logos/carparts.svg` |
| ASAP Tickets | Travel Sales | 2019 | `/images/logos/asap-tickets.svg` |
| Intuit (QuickBooks) | Support, Appointment Setting & Sales | 2020–2024 | `/images/logos/intuit.svg` |
| AI for Business | Revenue Operations | 2025–now | `/images/logos/ai-for-business.png` |
| LeadBoosterX | Founder, GoHighLevel Builds | Now | the site's `BrandMark` |

Logos are shown **in full color** (owner: "I want it seen, not black and white"). Sources: carparts.com header SVG,
s.asaptickets.com, digitalasset.intuit.com (superblue tally logo), aiforbusiness.com cropped logo **recolored** so its white
text is dark on the white card (the red "AI" box kept white-on-red). They mark work history, not endorsements.

## New components and effects

| Component | File | What it does |
| --- | --- | --- |
| `FxCard` | `src/components/FxCard.tsx` | Card wrapper: 3D tilt toward the cursor (`tilt` prop, degrees), cursor spotlight, glowing border, lift + bigger shadow on hover. `featured` adds a pulsing glow and a spinning conic gradient ring (`.fx-ring`). Mouse only; off under reduced motion. Children can use `.fx-icon` (pops forward + rotates), `.fx-logo` (pops, no rotate), `.fx-lift` (floats forward), `.fx-item` with `--i` (staggered entrance). Used on Services, Home (proof, who-it's-for, how-it-works) and the career cards. |
| `.reveal-pop` | `src/styles.css` | Entrance for a `Reveal`: rises 40px, scales from .94 and un-blurs. |
| `CareerCards` | `src/components/CareerPath.tsx` | The 5 career cards as an endless sideways **marquee** (32 s loop, the row rendered twice, copy `aria-hidden`), edge fade mask, pauses on hover/focus (pointerenter adds `.is-paused` because `:hover` alone missed cards sliding under a still cursor). Reduced motion: a still row you can scroll. Used on Home, Services, About. |
| `IntroVideo` | `src/components/IntroVideo.tsx` | The 59 s "Meet Ericson" intro in the homepage hero. Poster + big pulsing play button; warms the video on view/hover. With `expandOnPlay` (homepage), pressing play opens it as a large player over the page (dark backdrop, as big as fits at 16:9, `z-80`, page scroll locked); close with X, Esc or a backdrop click (pauses); an "Expand video" button stays on the inline player. From 56.2 s an invisible link covers the end card's **"Book your free call"** button (→ /book-a-call). |

A timeline version of the career section (line drawing across, dots popping) was built on 2026-12-11 and rejected by the
owner the same day in favour of the marquee; it was deleted.

## Intro video (homepage)

- File on the site: `public/projects/ericson-intro-v5.mp4` (720p, 59 s, "app screens" version of **v10**), poster
  `ericson-intro-poster-v6.webp`. Constants in `INTRO_VIDEO` (`src`, `poster`, `ctaFrom`, `ctaBox`).
- It is **not** made in a video editor: `Intro-Video/source/intro.html` is a deterministic `render(t)` page timed to word
  timings, captured frame by frame with Playwright and muxed with the owner's ElevenLabs "Ericson" voice. A copy of that
  source is in `tools/intro-video-source/` of this package (see its README for how to re-render).
- v10 content: hook "between the form fill and the closed sale: no reply, no follow-up, no-show", 5 leak frames, career
  card (US Auto Parts → ASAP Tickets → Intuit → AI for Business = 10 years), the full HighLevel certificate, the system,
  real builds, end card "Want one like this? Book your free call".
- A separate **downloadable** version with a QR code and "leadboosterx.com/book-a-call" under the button exists
  (`Intro-Video/Ericson-Intro-v10-59s-screens-booking-link.mp4`, 63 s); it is not on the website.
- To swap the site video: encode the 59 s cut at 720p (crf 25, AAC 96k) under a **new file name** with a new poster
  (media are cached for a week), update `INTRO_VIDEO`, re-check `ctaFrom`/`ctaBox` against the end card, push `main`.
- The older 57 s narrated **Explainer** (doc 07, `Explainer.tsx` / `LazyExplainer.tsx`) is **no longer shown on any page**
  since 2026-12-11 (it lived on Hire Me, then Services). The components and media are still in the repo if wanted again.

## Booking

- Cal.com event `ericson-largo-zbq89g/30min` (30 minutes). The calendar blocks 60 minutes via a 30-minute buffer after each
  call. (A 45-minute version was tried on 11-29 and reverted the same day.)
- `/book-a-call` opens straight on the calendar's date view on desktop and phone.

## Speed (2026-12-01)

Pages are edge-cached by Vercel (ISR, `isr: 3600` in `vite.config.ts` route rules; refreshed hourly and on every deploy);
`/projects` HTML keeps `must-revalidate` because `/projects/**` also matches its videos; fonts preloaded; intro video 720p.

## Projects page additions (2026-11-25 → 11-28)

- Freight, Upholstery and Tree Service each play one stitched **customer-journey** video under the "All" filter (website →
  Nurture → Close, chapter cards, one call to action), with VideoObjects and video-sitemap entries.
- Videos warm up before play (metadata on view, full buffer on hover/touch, skipped on Save-Data/2G) and show a spinner while buffering.

## Profiles (`PROFILES` in `src/lib/config.ts`)

Upwork `https://www.upwork.com/freelancers/~0145fc27a242ae2a93` · OnlineJobs.ph `https://v2.onlinejobs.ph/jobseekers/info/3507197` ·
LinkedIn `https://www.linkedin.com/in/ericsonlargo`. Used in the Person JSON-LD `sameAs` and `llms` files (no longer listed on
a page since the Services rewrite).

## Decisions and owner preferences learned in this period

- The owner wants a **local preview before every deploy** and says "deploy" explicitly; nothing goes to `main` before that.
- The owner likes rich motion on cards ("beautiful animation, motion effects"), but each section should feel different
  (marquee on career cards; tilt/spotlight on content cards).
- Show company logos in color. Keep claims checkable: "I've Worked With", "Live system" only on the real build.
- Copy is drafted and approved **before** it is built (e.g. the 5 hero headline options).
- Commits are authored as `Ericson Largo <ericsonlargo92@gmail.com>`; never the work account.

## Commits since the 11-24 handover

`97d59a7` Hire page · `ecfb52e` profile links · `89cdab2` faster video start · `322416d` intro video in hero, explainer on Hire
Me, journey videos · `c704cc7` centered pulsing play button · `a1bdcd4` intro cover with photo, sidebar card without photo ·
`202bd97` Packages + Hire Me merged into Services · `337ed6a`/`1debbb9` 45-min call tried and reverted · `85562e2` explainer
transcript box removed · `29b34c6` booking opens on dates · `78f1a57` ISR/speed · `995d11b` intro 59 s version · `3c69f0f`
intro v10 · `59f950d` clickable end-card button · `2cf5468` homepage rebuild, Services/About simplified, career cards ·
`18b9280` homepage title/description.
