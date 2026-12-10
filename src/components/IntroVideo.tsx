import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Maximize2, Play, Volume2, X } from "lucide-react";
import { cx, focusRing } from "~/lib/ui";
import { raise, type Preload } from "~/lib/warm-video";

export const INTRO_VIDEO = {
  src: "/projects/ericson-intro-v5.mp4",
  poster: "/projects/ericson-intro-poster-v6.webp",
  duration: "0:59",
  /** When the end card's "Book your free call" button is on screen (seconds), and where it sits in the 1920x1080 frame (%). */
  ctaFrom: 56.2,
  ctaBox: { left: 32.1, top: 50.6, width: 35.7, height: 10.8 },
  label:
    "Ericson's intro: HighLevel Certified Admin and founder of LeadBoosterX, 10 years in sales and support at US Auto Parts, ASAP Tickets, Intuit and AI for Business, the Capture, Nurture and Close system, and real GoHighLevel builds",
};

/**
 * Ericson's narrated intro. Shows the poster with a big play button; the video warms up while it's on screen
 * ("metadata"), buffers when the pointer reaches it ("auto"), and plays with sound and controls on click.
 */
export function IntroVideo({
  className,
  large = false,
  expandOnPlay = false,
}: {
  className?: string;
  large?: boolean;
  /** Open the player full screen-size over the page (dark backdrop) when it starts, instead of playing in place. */
  expandOnPlay?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const [preload, setPreload] = useState<Preload>("none");
  const [started, setStarted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showCta, setShowCta] = useState(false);
  const warm = useCallback(
    (level: Preload) => setPreload((p) => raise(p, level)),
    [],
  );

  useEffect(() => {
    const el = btnRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        clearTimeout(timer);
        if (e.isIntersecting)
          timer = window.setTimeout(() => {
            warm("metadata");
            io.disconnect();
          }, 600);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, [warm]);

  // While expanded: lift the hero above the sidebar, stop the page scrolling, and close on Esc.
  useEffect(() => {
    if (!expanded) return;
    const section = boxRef.current?.closest("section");
    const prevZ = section?.style.zIndex ?? "";
    if (section) section.style.zIndex = "70";
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      ref.current?.pause();
      setExpanded(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      if (section) section.style.zIndex = prevZ;
      root.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [expanded]);

  const close = () => {
    ref.current?.pause();
    setExpanded(false);
  };

  const play = () => {
    const v = ref.current;
    if (!v) return;
    setPreload("auto");
    setStarted(true);
    if (expandOnPlay) setExpanded(true);
    if (v.readyState < 3) setLoading(true);
    v.play().catch(() => setLoading(false));
  };
  const intent = () => warm("auto");

  return (
    <figure className={className}>
      {/* Keeps the video's place in the page while it is expanded. */}
      <div
        className={
          expanded
            ? "aspect-video w-full rounded-2xl border border-dashed border-border"
            : "contents"
        }
      >
        <div
          className={
            expanded
              ? "fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
              : "contents"
          }
          onClick={expanded ? close : undefined}
          role={expanded ? "dialog" : undefined}
          aria-modal={expanded || undefined}
          aria-label={expanded ? "Meet Ericson, intro video" : undefined}
        >
          <div
            ref={boxRef}
            onClick={(e) => expanded && e.stopPropagation()}
            style={
              expanded
                ? { width: "min(100%, calc((100dvh - 4rem) * 16 / 9))" }
                : undefined
            }
            className={cx(
              "relative overflow-hidden rounded-2xl border border-border bg-background shadow-2xl shadow-[oklch(0.25_0.12_255/0.45)]",
              expanded &&
                "motion-safe:animate-[video-expand_0.35s_cubic-bezier(0.22,1,0.36,1)]",
            )}
          >
            <video
              ref={ref}
              src={INTRO_VIDEO.src}
              poster={INTRO_VIDEO.poster}
              aria-label={INTRO_VIDEO.label}
              width={1920}
              height={1080}
              controls={started}
              playsInline
              preload={preload}
              onPlaying={() => setLoading(false)}
              onWaiting={() => started && setLoading(true)}
              onPause={() => setLoading(false)}
              onTimeUpdate={(e) =>
                setShowCta(e.currentTarget.currentTime >= INTRO_VIDEO.ctaFrom)
              }
              onEnded={() => setShowCta(true)}
              className="block aspect-video w-full bg-background object-cover [&:fullscreen]:bg-black"
            />
            {!started && (
              <button
                ref={btnRef}
                type="button"
                onClick={play}
                onPointerEnter={intent}
                onFocus={intent}
                onTouchStart={intent}
                aria-label={`Play with sound: Meet Ericson, 1-minute intro (${INTRO_VIDEO.duration})`}
                className={cx(
                  "group/play absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_center,oklch(0.12_0.04_258/0.35),transparent_55%)] p-4 transition-colors hover:bg-[radial-gradient(circle_at_center,oklch(0.12_0.04_258/0.5),transparent_60%)]",
                  large ? "sm:gap-5" : "",
                  focusRing,
                )}
              >
                {/* semi-transparent button: two staggered pulse rings and a slow "breathing" scale; still on reduced motion */}
                <span
                  className={cx(
                    "relative inline-flex shrink-0 items-center justify-center",
                    large
                      ? "-mt-6 size-12 sm:mt-0 sm:size-24"
                      : "size-14 sm:size-16",
                  )}
                  aria-hidden="true"
                >
                  <span className="absolute inset-0 rounded-full bg-cta/35 motion-safe:animate-[ping_2.4s_cubic-bezier(0,0,0.2,1)_infinite]" />
                  <span className="absolute inset-0 rounded-full bg-cta/25 motion-safe:animate-[ping_2.4s_cubic-bezier(0,0,0.2,1)_1.2s_infinite]" />
                  <span
                    className={cx(
                      "relative inline-flex items-center justify-center rounded-full bg-cta/75 text-cta-foreground shadow-[0_10px_40px_-6px_oklch(0.8_0.16_80/0.65)] ring-2 ring-white/60 backdrop-blur-sm transition-[transform,background-color] duration-200 group-hover/play:scale-110 group-hover/play:bg-cta/95 motion-safe:animate-[play-breathe_2.4s_ease-in-out_infinite] motion-safe:group-hover/play:animate-none",
                      large ? "size-12 sm:size-24" : "size-14 sm:size-16",
                    )}
                  >
                    <Play
                      className={cx(
                        "ml-1 fill-current",
                        large ? "size-5 sm:size-10" : "size-6 sm:size-7",
                      )}
                    />
                  </span>
                </span>
                <span
                  className={cx(
                    "hidden items-center gap-2 rounded-full bg-[oklch(0.15_0.04_258/0.7)] px-4 py-1.5 font-semibold text-white shadow backdrop-blur-sm sm:inline-flex",
                    large ? "sm:px-5 sm:py-2 sm:text-base" : "sm:text-sm",
                  )}
                >
                  <Volume2 className="size-4 shrink-0" aria-hidden="true" />
                  Meet Ericson · {INTRO_VIDEO.duration}
                </span>
              </button>
            )}
            {started && showCta && (
              // the button drawn in the video's end card is a real link to the booking calendar
              <Link
                to="/book-a-call"
                aria-label="Book your free call"
                style={{
                  left: `${INTRO_VIDEO.ctaBox.left}%`,
                  top: `${INTRO_VIDEO.ctaBox.top}%`,
                  width: `${INTRO_VIDEO.ctaBox.width}%`,
                  height: `${INTRO_VIDEO.ctaBox.height}%`,
                }}
                className={cx(
                  "absolute cursor-pointer rounded-full transition-shadow hover:shadow-[0_0_0_3px_oklch(1_0_0/0.85),0_0_30px_4px_oklch(0.8_0.14_210/0.7)]",
                  focusRing,
                )}
              />
            )}
            {loading && (
              <span
                role="status"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <span
                  className="size-12 animate-spin rounded-full border-4 border-white/40 border-t-white shadow-lg"
                  aria-hidden="true"
                />
                <span className="sr-only">Loading video</span>
              </span>
            )}
            {expanded && (
              <button
                type="button"
                onClick={close}
                aria-label="Close video"
                className={cx(
                  "absolute right-3 top-3 inline-flex size-10 items-center justify-center rounded-full bg-black/60 text-white ring-1 ring-white/30 backdrop-blur-sm transition hover:bg-black/80",
                  focusRing,
                )}
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            )}
            {expandOnPlay && started && !expanded && (
              <button
                type="button"
                onClick={() => setExpanded(true)}
                aria-label="Expand video"
                className={cx(
                  "absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full bg-black/55 text-white ring-1 ring-white/25 backdrop-blur-sm transition hover:bg-black/80",
                  focusRing,
                )}
              >
                <Maximize2 className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </figure>
  );
}
