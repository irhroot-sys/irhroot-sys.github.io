import { useEffect, useState } from "react";
import { useLocation } from "./router.jsx";

// The homepage statement and the closing band each carry their own contact
// actions. While either fills a good part of the screen, the floating
// contact launcher and the phone action bar step aside, so a visitor sees
// one contact prompt at a time rather than two or three at once.
const STATEMENTS = ".hero, .cta-band";
const SHARE = 0.3; // of the viewport height

export function useContactPromptQuiet() {
  const { pathname } = useLocation();
  const [quiet, setQuiet] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    let frame = null;
    const measure = () => {
      frame = null;
      const viewport = window.innerHeight || 1;
      const covered = [...document.querySelectorAll(STATEMENTS)].some((element) => {
        const { top, bottom } = element.getBoundingClientRect();
        return Math.min(bottom, viewport) - Math.max(top, 0) > viewport * SHARE;
      });
      setQuiet(covered);
    };
    const schedule = () => { if (frame === null) frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return quiet;
}
