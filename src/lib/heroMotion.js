import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);

// One long, damped settle for all type: fast off the line, no overshoot.
CustomEase.create("aalkc.settle", "M0,0 C0.12,0.72 0.24,0.96 1,1");

// Only whole lines are split (never words or letters), so the text reads
// as one run to screen readers without any added labels (aria: "none").
// Rows are measured from the real text, so the fonts must be in first. Each
// wait is bounded; the text stays hidden until its own face is ready, and a
// CSS fail-safe shows everything at 3s.
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const fontReady = (font, ms) => Promise.race([document.fonts?.load(font).catch(() => {}) ?? Promise.resolve(), wait(ms)]);

// The opening (letters opening onto the yard) runs in CSS from the first
// paint (see hero.css); this module brings the type in as the yard opens
// and adds depth on scroll.
export async function startHeroMotion({ hero, plate, rtl }) {
  // Frame-accurate capture for review videos only: a capture script sets
  // window.__AALKC_FILM__ before load, then steps GSAP's clock itself.
  const film = window.__AALKC_FILM__;
  if (film) {
    gsap.ticker.remove(gsap.updateRoot);
    film.gsap = gsap;
    film.t0 = gsap.ticker.time;
  }

  const ctx = gsap.context(() => {}, hero);
  const began = performance.now();
  const splits = [];
  const fromStart = (at) => Math.max(0, at - (performance.now() - began) / 1000);
  const sideways = rtl ? 18 : -18;
  // Clip reveals carry the routes and links in without fading their text,
  // so no frame of the entrance ever shows text at low contrast.
  const closed = "inset(0% 0% 100% 0%)";
  const open = "inset(0% 0% 0% 0%)";

  // ── The statement, as soon as its face is in: each line rises out of its
  // own mask, the second a beat behind the first.
  await fontReady(rtl ? '700 40px "AALKC Kufi"' : "700 40px AALKC", 700);
  let statement;
  ctx.add(() => {
    const lines = hero.querySelectorAll(".hero-line");
    const rows = SplitText.create(lines, { type: "lines", mask: "lines", linesClass: "hero-split-line", aria: "none" });
    splits.push(rows);
    gsap.set([lines, ".hero-eyebrow", ".hero-caption"], { visibility: "visible" });
    statement = gsap.timeline({ defaults: { ease: "aalkc.settle" }, delay: fromStart(1.35) });
    statement
      .fromTo(".hero-eyebrow", { x: sideways, clipPath: closed }, { x: 0, clipPath: open, duration: 1.1, clearProps: "clipPath,transform" }, 0)
      .from(rows.lines, { yPercent: 112, duration: 1.3, stagger: 0.11 }, 0.08)
      .fromTo(".hero-caption", { y: 14, clipPath: closed }, { y: 0, clipPath: open, duration: 1, clearProps: "clipPath,transform" }, 0.9);

    // Depth on scroll: the photograph drifts slower than the statement.
    const scroll = { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 };
    gsap.to(".hero-copy", { yPercent: -12, ease: "none", scrollTrigger: scroll });
    gsap.to(plate.querySelector(".hero-stage"), { yPercent: 8, scale: 1.08, ease: "none", scrollTrigger: { ...scroll } });
  });

  // ── The intro, routes and credentials, once the reading face is in. The
  // Adobe Fonts stylesheet can register the face after this runs, so the
  // intro uses autoSplit: SplitText measures again when the face arrives.
  await fontReady(rtl ? '400 17px "AALKC Kufi"' : '400 17px "futura-pt"', 2400);
  ctx.add(() => {
    gsap.set([".hero-paths", ".hero-aside"], { visibility: "visible" });
    const at = fromStart(1.75);
    splits.push(SplitText.create(hero.querySelector(".hero-lede"), {
      type: "lines",
      mask: "lines",
      linesClass: "hero-split-line",
      aria: "none",
      autoSplit: true,
      onSplit: (self) => gsap.from(self.lines, { yPercent: 105, duration: 1.1, stagger: 0.07, ease: "aalkc.settle", delay: at }),
    }));
    const rest = gsap.timeline({ defaults: { ease: "aalkc.settle" }, delay: at });
    rest
      // The plates keep their own chamfer (a clip-path), so the reveal clips
      // their row instead, and each plate rises inside it.
      .fromTo(".hero-paths", { clipPath: closed }, { clipPath: open, duration: 1.1, clearProps: "clipPath" }, 0.15)
      .from(".hero-path", { yPercent: 60, duration: 1.1, stagger: 0.1, clearProps: "transform" }, 0.15)
      .fromTo(".hero-actions", { clipPath: closed }, { clipPath: open, duration: 0.9, clearProps: "clipPath" }, 0.45)
      .fromTo(".hero-ledger dl > div", { y: 14, clipPath: closed }, { y: 0, clipPath: open, duration: 0.9, stagger: 0.06, clearProps: "clipPath,transform" }, 0.6);
    // Release the splits once everything has settled.
    const done = Math.max(statement?.endTime() ?? 0, rest.endTime()) + 0.3;
    gsap.delayedCall(Math.max(0, done - gsap.globalTimeline.time()), () => splits.forEach((split) => split.revert()));
  });

  return () => ctx.revert();
}
