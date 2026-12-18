import { useEffect, useRef } from "react";
import { LuArrowRight } from "react-icons/lu";
import { Link } from "../lib/router.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { useQuote } from "../context/QuoteContext.jsx";
import { contactDetails } from "../data/siteContent.jsx";
import { HOME_HERO_SIZES } from "../data/imageSizes.js";
import { ResponsiveImage } from "./ResponsiveImage.jsx";
import { photos } from "../data/photos.js";

export const HERO_IMAGE = photos.yardEntranceFloodlit.src;

// The ledger under the statement: facts the company states elsewhere on the
// site and in its registration, set the way a register would set them.
// Nothing here is a performance claim.
const LEDGER = [
  { label: "Established", value: "2017" },
  { label: "Commercial registration", value: contactDetails.commercialRegistration, mono: true },
  { label: "Management standards", value: "ISO 9001 · 14001 · 45001", mono: true },
  { label: "Registry", value: "Saudi Ministry of Commerce" },
  { label: "Headquarters", value: "Dammam", note: "26.42° N  50.09° E" },
];

// Keep the depth effect local to the hero so pointer movement elsewhere on
// the page cannot keep the image in motion. Media-query listeners also make
// the effect respond immediately when reduced motion is changed at runtime.
function useHeroDepthMotion(heroRef) {
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;
    if (typeof window === "undefined" || !window.matchMedia) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    let frame = null;
    let depthEnabled = finePointer.matches && !reduceMotion.matches;

    const resetDepth = () => {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      hero.style.setProperty("--hero-depth-x", "0px");
      hero.style.setProperty("--hero-depth-y", "0px");
    };

    const syncMotionPreference = () => {
      depthEnabled = finePointer.matches && !reduceMotion.matches;
      hero.dataset.depth = depthEnabled ? "active" : "static";
      if (!depthEnabled) resetDepth();
    };

    const handlePointerMove = (event) => {
      if (!depthEnabled) return;
      const bounds = hero.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;

      const x = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2));
      const y = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2));
      if (frame !== null) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        frame = null;
        hero.style.setProperty("--hero-depth-x", `${(x * -8).toFixed(2)}px`);
        hero.style.setProperty("--hero-depth-y", `${(y * -5).toFixed(2)}px`);
      });
    };

    syncMotionPreference();
    hero.addEventListener("pointermove", handlePointerMove, { passive: true });
    hero.addEventListener("pointerleave", resetDepth);
    window.addEventListener("blur", resetDepth);
    reduceMotion.addEventListener("change", syncMotionPreference);
    finePointer.addEventListener("change", syncMotionPreference);

    return () => {
      resetDepth();
      hero.removeEventListener("pointermove", handlePointerMove);
      hero.removeEventListener("pointerleave", resetDepth);
      window.removeEventListener("blur", resetDepth);
      reduceMotion.removeEventListener("change", syncMotionPreference);
      finePointer.removeEventListener("change", syncMotionPreference);
    };
  }, [heroRef]);
}

// The opening sequence plays when the photograph is actually seen. If less
// than 30% of it is on screen when the page starts (phones, short laptop
// screens), its timed animations are held on their first frame and played
// from the start once it scrolls into view. Scroll-linked animations are left
// alone, and without JavaScript the sequence simply plays on load.
function useSequenceWhenSeen(plateRef) {
  useEffect(() => {
    const plate = plateRef.current;
    if (!plate || typeof IntersectionObserver === "undefined" || !plate.getAnimations) return undefined;
    const timed = () => plate.getAnimations({ subtree: true }).filter((animation) => animation.timeline === document.timeline);
    const share = () => {
      const rect = plate.getBoundingClientRect();
      return rect.height ? (Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0)) / rect.height : 0;
    };
    if (share() >= 0.3) return undefined;
    timed().forEach((animation) => { animation.pause(); animation.currentTime = 0; });
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.3) return;
      timed().forEach((animation) => { animation.currentTime = 0; animation.play(); });
      observer.disconnect();
    }, { threshold: [0, 0.3, 0.6] });
    observer.observe(plate);
    return () => observer.disconnect();
  }, [plateRef]);
}

// The type choreography (GSAP) is loaded on demand, so it never weighs on
// the first paint, and is skipped entirely with reduced motion.
function useHeroMotion(heroRef, plateRef, rtl) {
  useEffect(() => {
    const hero = heroRef.current;
    const plate = plateRef.current;
    if (!hero || !plate || typeof window === "undefined") return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let cancelled = false;
    let stop = null;
    import("../lib/heroMotion.js")
      .then(({ startHeroMotion }) => startHeroMotion({ hero, plate, rtl }))
      .then((cleanup) => { if (cancelled) cleanup?.(); else stop = cleanup; })
      .catch(() => {});
    return () => { cancelled = true; stop?.(); };
  }, [heroRef, plateRef, rtl]);
}

export function Hero() {
  const { t, language } = useLanguage();
  const { openQuote } = useQuote();
  const heroRef = useRef(null);
  const plateRef = useRef(null);
  useHeroDepthMotion(heroRef);
  useSequenceWhenSeen(plateRef);
  useHeroMotion(heroRef, plateRef, language === "ar");

  return (
    <section ref={heroRef} className="hero on-ink" aria-labelledby="hero-title">
      <figure className="hero-plate" ref={plateRef}>
        <div className="hero-media">
          <div className="hero-stage">
            <ResponsiveImage
              className="hero-media-image"
              src={HERO_IMAGE}
              sizes={HOME_HERO_SIZES}
              alt={t(photos.yardEntranceFloodlit.alt)}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
        <figcaption className="hero-caption">
          {t({ en: "Yard entrance · Dammam", ar: "مدخل الساحة · الدمام" })}
          <small dir="ltr">26.42° N&nbsp;&nbsp;50.09° E</small>
        </figcaption>
      </figure>
      {/* The opening: black, with the company's letters as windows onto the
          yard. A letter then opens out until the whole yard is in view
          (CSS, in hero.css). Decorative; never mirrored in Arabic. */}
      <svg className="hero-aperture" aria-hidden="true" focusable="false" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet">
        <defs>
          <mask id="hero-aperture-mask" maskUnits="userSpaceOnUse" x="-6000" y="-6000" width="13600" height="12900">
            <rect x="-6000" y="-6000" width="13600" height="12900" fill="#fff" />
            <text className="hero-aperture-word" x="800" y="590" textAnchor="middle" dominantBaseline="central" fill="#000">AALKC</text>
          </mask>
        </defs>
        <rect x="-6000" y="-6000" width="13600" height="12900" fill="#000" mask="url(#hero-aperture-mask)" />
      </svg>
      <div className="hero-grid container">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span>AALKC</span>{t({ en: "Dammam · Licensed since 2017", ar: "الدمام · مرخّصة منذ 2017" })}
          </p>
          <h1 id="hero-title">
            <span className="hero-line hero-line-1">{t("Integrity,")}</span>{" "}
            <span className="hero-line hero-line-2">{t("weighed in every tonne.")}</span>
          </h1>
          <div className="hero-foot">
            {/* The two commercial routes come first, as equal choices; a
                general quote stays one tap away for anything else. */}
            <nav className="hero-paths" aria-label={t({ en: "Choose your route", ar: "اختر مسارك" })}>
              <Link className="hero-path is-sell" to="/sell">
                <span className="hero-path-title">{t("Sell scrap")}</span>
                <LuArrowRight className="hero-path-arrow directional-icon" aria-hidden="true" />
              </Link>
              <Link className="hero-path is-buy" to="/buy">
                <span className="hero-path-title">{t("Buy materials")}</span>
                <LuArrowRight className="hero-path-arrow directional-icon" aria-hidden="true" />
              </Link>
            </nav>
            <div className="hero-aside">
              <p className="hero-lede">
                {t("A licensed scrap metal buyer in Dammam since 2017. We collect ferrous and non-ferrous scrap, grade it at source, and weigh and document every load from enquiry to payment.")}
              </p>
              <div className="hero-actions">
                <button type="button" className="inline-action" onClick={() => openQuote()}>
                  {t({ en: "Or request a general quote", ar: "أو اطلب عرض سعر عام" })} <LuArrowRight className="directional-icon" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-ledger">
        <dl className="container" aria-label={t("Company credentials")}>
          {LEDGER.map(({ label, value, mono, note }) => (
            <div key={label}>
              <dt>{t(label)}</dt>
              <dd className={mono ? "is-mono" : undefined} dir={mono ? "ltr" : undefined}>
                {mono ? value : t(value)}
                {note && <small dir="ltr">{note}</small>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
