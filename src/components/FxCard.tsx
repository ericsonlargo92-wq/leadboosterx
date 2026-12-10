import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { useReducedMotion } from "~/components/motion";
import { cx } from "~/lib/ui";

/**
 * A card that tilts toward the mouse in 3D, with a spotlight and a glowing border that follow the cursor
 * (styles: `.fx-card` in styles.css). Mouse only: touch and reduced-motion visitors get a still card.
 * Put it inside <Reveal className="reveal-pop"> for the entrance; mark list items with `fx-item` and
 * style={{ "--i": n }} to have them slide in one after another.
 */
export function FxCard({
  children,
  className,
  tilt = 7,
  featured = false,
  style,
}: {
  children: ReactNode;
  className?: string;
  /** Maximum tilt in degrees. */
  tilt?: number;
  /** Adds the slowly turning gradient border. */
  featured?: boolean;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const reduce = useReducedMotion();

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || reduce || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      el.style.setProperty("--rx", `${((0.5 - y) * tilt).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${((x - 0.5) * tilt).toFixed(2)}deg`);
      el.classList.add("fx-active");
    });
  };

  const leave = () => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    el.classList.remove("fx-active");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      style={style}
      className={cx("fx-card glass h-full rounded-2xl", featured && "fx-featured", className)}
    >
      {featured && <span aria-hidden="true" className="fx-ring" />}
      {children}
    </div>
  );
}
