import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { createHeroLens } from "./heroLens.js";

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);

// Curves with physical character: a long, damped settle for camera and type
// (fast start, no overshoot), and a weighted in-out for the focus pull.
CustomEase.create("aalkc.settle", "M0,0 C0.12,0.72 0.24,0.96 1,1");
CustomEase.create("aalkc.pull", "M0,0 C0.55,0 0.18,1 1,1");

const waitForImage = (image) => (image.complete && image.naturalWidth
  ? Promise.resolve()
  : new Promise((resolve, reject) => {
    image.addEventListener("load", resolve, { once: true });
    image.addEventListener("error", reject, { once: true });
  }));

// Rows are measured from the real text, so the fonts must be in first. The
// statement's face is self-hosted and preloaded (fast); the reading face
// comes from Adobe Fonts. Each wait is bounded; the text stays hidden until
// its own font is ready, and a CSS fail-safe shows everything at 3s.
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const fontReady = (font, ms) => Promise.race([document.fonts?.load(font).catch(() => {}) ?? Promise.resolve(), wait(ms)]);

export async function startHeroMotion({ hero, plate, rtl }) {
  const stage = plate.querySelector(".hero-stage");
  const image = plate.querySelector(".hero-media-image");
  const phone = window.matchMedia("(max-width: 620px)").matches;
  let lens = null;
  let dirty = true;
  const draw = () => { if (lens && dirty) { lens.render(); dirty = false; } };
  const touch = () => { dirty = true; };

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
  const statementFont = rtl ? '700 40px "AALKC Kufi"' : "700 40px AALKC";
  const readingFont = rtl ? '400 17px "AALKC Kufi"' : '400 17px "futura-pt"';

  // Rows first, measured on the real, kerned text; each row is then held to
  // one line (white-space: nowrap in CSS) and only then split into letters,
  // so splitting can never re-wrap a row and the masthead keeps its exact
  // height: the photograph below never shifts (CLS).
  const splitRows = (element, pieces) => {
    const rows = SplitText.create(element, { type: "lines", mask: "lines", linesClass: "hero-split-line", aria: "auto" });
    const inner = pieces ? SplitText.create(rows.lines, { type: pieces, aria: "none" }) : null;
    splits.push(inner, rows);
    return { rows, inner };
  };
  const release = () => {
    splits.forEach((split) => split?.revert());
  };

  // ── Type, part one: the statement, as soon as its face is in.
  await fontReady(statementFont, 700);
  let typeTimeline;
  ctx.add(() => {
    const lines = hero.querySelectorAll(".hero-line");
    const { inner } = splitRows(lines, rtl ? "words" : "words,chars");
    gsap.set([lines, ".hero-eyebrow"], { visibility: "visible" });
    typeTimeline = gsap.timeline({ defaults: { ease: "aalkc.settle" } });
    typeTimeline.from(".hero-eyebrow", { y: 12, autoAlpha: 0, duration: 1.1 }, 0);
    if (rtl) typeTimeline.from(inner.words, { yPercent: 105, duration: 1.25, stagger: 0.07 }, 0.1);
    else typeTimeline.from(inner.chars, { yPercent: 118, rotate: 6, transformOrigin: "0% 100%", duration: 1.2, stagger: 0.022 }, 0.1);

    // Depth on scroll: the statement drifts faster than the photograph.
    gsap.to(".hero-copy", {
      yPercent: -14,
      ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 },
    });
  });

  // ── Type, part two: the intro, routes and credentials, once the reading
  // face is in (rows measured in the wrong face would jump later).
  // The Adobe Fonts stylesheet can register the face after this runs, so the
  // intro also uses autoSplit: when the real face arrives, SplitText measures
  // the rows again and the animation continues from the same moment.
  fontReady(readingFont, 2400).then(() => ctx.add(() => {
    gsap.set([".hero-lede", ".hero-paths", ".hero-actions"], { visibility: "visible" });
    const at = Math.max(0, 0.42 - (performance.now() - began) / 1000);
    splits.push(SplitText.create(hero.querySelector(".hero-lede"), {
      type: "lines",
      mask: "lines",
      linesClass: "hero-split-line",
      aria: "auto",
      autoSplit: true,
      onSplit: (self) => gsap.from(self.lines, { yPercent: 104, duration: 1.1, stagger: 0.075, ease: "aalkc.settle", delay: at }),
    }));
    const rest = gsap.timeline({ defaults: { ease: "aalkc.settle" }, delay: at });
    rest.from(".hero-path", { y: 28, autoAlpha: 0, duration: 1, stagger: 0.09 }, 0.2)
      .from(".hero-actions", { y: 14, autoAlpha: 0, duration: 0.9 }, 0.4)
      .from(".hero-ledger dl > div", { y: 16, autoAlpha: 0, duration: 0.9, stagger: 0.06 }, 0.68);
    // Release the split once both parts have finished.
    const done = Math.max(typeTimeline.endTime(), rest.endTime() + 0.3);
    gsap.delayedCall(Math.max(0, done - gsap.globalTimeline.time()) + 0.05, release);
  }));

  // ── Photograph: the lens. Built once the page is idle, from a bitmap
  // decoded off the main thread, so it never competes with the first paint.
  try {
    await waitForImage(image);
    await new Promise((resolve) => (window.requestIdleCallback ? window.requestIdleCallback(resolve, { timeout: 500 }) : setTimeout(resolve, 120)));
    const source = window.createImageBitmap ? await window.createImageBitmap(image) : image;
    // A review capture (film) runs without a graphics chip; it may use the
    // software renderer, which real visitors never do.
    lens = createHeroLens(stage, source, image.naturalWidth / image.naturalHeight, { allowSoftware: Boolean(film) });
    source.close?.();
  } catch {
    lens = null;
  }
  if (!lens) return () => ctx.revert();

  const s = lens.state;
  Object.assign(s, { zoom: 1.14, blur: 1, focus: 0.96, dawn: 1, light: 0, lightX: -0.3, vignette: 0.78, grain: 0.05, film: 0, posX: phone ? 0 : 0.5 });
  lens.render();
  plate.dataset.gl = "";
  gsap.ticker.add(draw);

  const resizeObserver = new ResizeObserver(() => { lens.resize(); touch(); });
  resizeObserver.observe(stage);

  ctx.add(() => {
    const reveal = gsap.timeline({ paused: true, onUpdate: touch, onComplete: () => { s.grain = 0.014; touch(); followPointer(); } });
    reveal
      .to(s, { dawn: 0, duration: 2.6, ease: "power2.inOut" }, 0.05)
      .to(s, { blur: 0, duration: 2.5, ease: "aalkc.pull" }, 0.2)
      .to(s, { focus: 0.52, duration: 2.1, ease: "power2.inOut" }, 0.2)
      .to(s, { zoom: 1, duration: 3.6, ease: "aalkc.settle" }, 0)
      .to(s, { vignette: 0.18, duration: 3.2, ease: "power2.out" }, 0.2)
      .to(s, { lightX: 1.3, duration: 2.8, ease: "power1.inOut" }, 0.65)
      .to(s, { light: 0.7, duration: 1.1, ease: "power2.out" }, 0.65)
      .to(s, { light: 0, duration: 1.2, ease: "power2.in" }, 2.3)
      .to(s, { grain: 0.014, duration: 3, ease: "power1.out" }, 0)
      .to(s, { seed: 60, duration: 3.6, ease: "none" }, 0)
      .fromTo(s, { film: 0 }, { film: 0.85, duration: 2.4, ease: "power2.inOut" }, 1.4);

    // Played when the photograph is actually on screen.
    ScrollTrigger.create({ trigger: plate, start: "top 75%", once: true, onEnter: () => reveal.play() });

    // Phones crop the panorama: the frame travels across the yard as it
    // scrolls through, and rests on the sign.
    if (phone) {
      gsap.to(s, {
        posX: 1,
        ease: "none",
        onUpdate: touch,
        scrollTrigger: { trigger: plate, start: "top 85%", end: "bottom 35%", scrub: 0.8 },
      });
    }
    // Wider screens: as the hero scrolls away the camera eases in and the
    // lens loses focus and dims, like a camera pulling back from the scene.
    else {
      gsap.to(stage, {
        scale: 1.07,
        yPercent: 4,
        ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 },
      });
      gsap.to(s, {
        scrollBlur: 0.5,
        scrollDim: 0.3,
        ease: "power1.in",
        onUpdate: touch,
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 },
      });
    }
  });

  // After the reveal, on screens with a mouse: a soft key light follows the
  // pointer across the yard, and fades when the pointer leaves.
  const pointerOff = [];
  function followPointer() {
    if (phone || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const lightX = gsap.quickTo(s, "lightX", { duration: 1.4, ease: "power3.out", onUpdate: touch });
    const light = gsap.quickTo(s, "light", { duration: 1.1, ease: "power2.out", onUpdate: touch });
    const move = (event) => {
      const rect = stage.getBoundingClientRect();
      if (event.clientY < rect.top || event.clientY > rect.bottom) { light(0); return; }
      lightX((event.clientX - rect.left) / rect.width);
      light(0.5);
    };
    const leave = () => light(0);
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", leave);
    pointerOff.push(() => { hero.removeEventListener("pointermove", move); hero.removeEventListener("pointerleave", leave); });
  }

  return () => {
    pointerOff.forEach((off) => off());
    gsap.ticker.remove(draw);
    resizeObserver.disconnect();
    ctx.revert();
    delete plate.dataset.gl;
    lens.destroy();
  };
}
