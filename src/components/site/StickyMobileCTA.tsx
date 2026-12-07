import { useEffect, useState } from "react";
import { Rocket } from "lucide-react";
import { links, program } from "@/lib/academy-content";

// Sections where the bar would duplicate an on-screen call to action.
const HIDE_WHEN_VISIBLE = ["#pricing", "#final-cta", "footer"];

/**
 * Phone-only "Start free" bar pinned to the bottom of the screen.
 * Shows only once the whole hero has scrolled off the top; hides while pricing, the final CTA, or the footer is on screen.
 * Elements are looked up on every check (not cached) so a re-render or hot reload can't leave it watching a stale node.
 */
export function StickyMobileCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const hero = document.getElementById("hero");
      const pastHero = !!hero && hero.getBoundingClientRect().bottom <= 0;
      const blocked = HIDE_WHEN_VISIBLE.some((sel) => {
        const r = document.querySelector(sel)?.getBoundingClientRect();
        return !!r && r.top < window.innerHeight && r.bottom > 0;
      });
      setShow(pastHero && !blocked);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t-[2.5px] border-border bg-background/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="leading-tight">
          <div className="font-display text-lg font-bold">{program.trialDays} days free</div>
          <div className="text-xs font-semibold text-muted-foreground">
            Then {program.installmentCount} × ${program.installmentPrice} · Live help included
          </div>
        </div>
        <a
          href={links.checkoutUrl}
          tabIndex={show ? 0 : -1}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground ink-border pop-sm pop-hover"
        >
          <Rocket className="h-4 w-4" />
          Start free
        </a>
      </div>
    </div>
  );
}
