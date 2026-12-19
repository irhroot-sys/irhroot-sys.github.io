import { useEffect, useRef } from "react";
import { LuArrowRight, LuGlobe } from "react-icons/lu";
import { Link } from "../lib/router.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { useQuote } from "../context/QuoteContext.jsx";
import { contactDetails } from "../data/siteContent.jsx";
import { BrandLogo } from "./BrandMark.jsx";
import { LoopVideo } from "./LoopVideo.jsx";
import { operationsFilm } from "../data/videos.js";

// The ledger under the signboard: facts the company states elsewhere on the
// site and in its registration. Nothing here is a performance claim.
const LEDGER = [
  { label: "Established", value: "2017" },
  { label: "Commercial registration", value: contactDetails.commercialRegistration, mono: true },
  { label: "Management standards", value: "ISO 9001 · 14001 · 45001", mono: true },
  { label: "Registry", value: "Saudi Ministry of Commerce" },
  { label: "Headquarters", value: "Dammam", note: "26.42° N  50.09° E" },
];

// The large outline of the A behind the names, from the logo's own geometry
// (the signboard's background device).
const GHOST_A = "M0.6,804.8 C21,794.8 40.1,785.9 56.6,770.4 C74.4,756.3 88.5,739.5 100.4,720 L395.1,93 567.9,93 368.5,517.2 520,517.2 489.5,582 338.1,582 233.4,804.8 Z M745.3,314 838,227.9 1082.9,749 C1086.5,756.9 1090.4,764.8 1096.2,771.1 L1109.3,785.2 C1115.9,792.5 1120.5,796.7 1128.8,800.6 L1137.4,804.8 L976,804.8 Z";

// Depth on desktop: the signboard's background (grid and outline A) drifts
// a few pixels against the pointer; reset on leave and with reduced motion.
function useHeroDepthMotion(heroRef) {
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || typeof window === "undefined" || !window.matchMedia) return undefined;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    let frame = null;
    let enabled = finePointer.matches && !reduceMotion.matches;
    const reset = () => {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      hero.style.setProperty("--hero-depth-x", "0px");
      hero.style.setProperty("--hero-depth-y", "0px");
    };
    const sync = () => {
      enabled = finePointer.matches && !reduceMotion.matches;
      hero.dataset.depth = enabled ? "active" : "static";
      if (!enabled) reset();
    };
    const move = (event) => {
      if (!enabled) return;
      const b = hero.getBoundingClientRect();
      if (!b.width || !b.height) return;
      const x = Math.max(-1, Math.min(1, ((event.clientX - b.left) / b.width - 0.5) * 2));
      const y = Math.max(-1, Math.min(1, ((event.clientY - b.top) / b.height - 0.5) * 2));
      if (frame !== null) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        frame = null;
        hero.style.setProperty("--hero-depth-x", `${(x * -10).toFixed(2)}px`);
        hero.style.setProperty("--hero-depth-y", `${(y * -6).toFixed(2)}px`);
      });
    };
    sync();
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    reduceMotion.addEventListener("change", sync);
    finePointer.addEventListener("change", sync);
    return () => {
      reset();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      reduceMotion.removeEventListener("change", sync);
      finePointer.removeEventListener("change", sync);
    };
  }, [heroRef]);
}

// The homepage opens on the company's signboard (December 2026 artwork),
// built in live HTML and SVG so it stays sharp at any size: the logo, the
// name in both scripts, and the navy band, which carries the two routes and
// the registration. The board is the same in both languages (dir="ltr"), as
// the printed sign is; the routes and their words follow the page language.
export function Hero() {
  const { t, isArabic } = useLanguage();
  const { openQuote } = useQuote();
  const heroRef = useRef(null);
  useHeroDepthMotion(heroRef);

  return (
    <section ref={heroRef} className="hero sign-hero" aria-labelledby="hero-title">
      <div className="sign-board">
        <LoopVideo sources={operationsFilm} className="sign-video" eager />
        <div className="sign-field" aria-hidden="true">
          <div className="sign-grid" />
          <svg className="sign-ghost" viewBox="0 0 1138 806" focusable="false">
            <path d={GHOST_A} pathLength="1" />
          </svg>
          <span className="sign-topbar" />
        </div>
        <div className="sign-body container" dir="ltr">
          <BrandLogo className="sign-logo" title="AALKC" tone="reverse" />
          <div className="sign-ruler" aria-hidden="true" />
          <div className="sign-names">
            <span className="sign-bracket is-top" aria-hidden="true" />
            <p className="sign-name">
              <span className="sign-ar" lang="ar" dir="rtl">شركة أمانة الكلمة</span>
              <span className="sign-en" lang="en">Amanat Al-Kalima Company</span>
            </p>
            <div className="sign-rule" aria-hidden="true"><i /><b /></div>
            <h1 id="hero-title" className="sign-tagline" dir={isArabic ? "rtl" : "ltr"}>
              <span>{t("Integrity,")}</span> <span>{t("weighed in every tonne.")}</span>
            </h1>
            <p className="sign-lede" dir={isArabic ? "rtl" : "ltr"}>
              {t("A licensed scrap metal buyer in Dammam since 2017. We collect ferrous and non-ferrous scrap, grade it at source, and weigh and document every load from enquiry to payment.")}
            </p>
            <div className="hero-actions" dir={isArabic ? "rtl" : "ltr"}>
              <button type="button" className="inline-action" onClick={() => openQuote()}>
                {t({ en: "Or request a general quote", ar: "أو اطلب عرض سعر عام" })} <LuArrowRight className="directional-icon" />
              </button>
            </div>
            <span className="sign-bracket is-bottom" aria-hidden="true" />
          </div>
        </div>
        <div className="sign-band">
          <span className="sign-slash" aria-hidden="true" />
          <div className="sign-band-inner container" dir="ltr">
            {/* The two commercial routes, as equal choices; a general quote
                stays one tap away for anything else. */}
            <nav className="hero-paths" dir={isArabic ? "rtl" : "ltr"} aria-label={t({ en: "Choose your route", ar: "اختر مسارك" })}>
              <Link className="hero-path is-sell" to="/sell">
                <span>{t("Sell scrap")}</span>
                <LuArrowRight className="directional-icon" aria-hidden="true" />
              </Link>
              <Link className="hero-path is-buy" to="/buy">
                <span>{t("Buy materials")}</span>
                <LuArrowRight className="directional-icon" aria-hidden="true" />
              </Link>
            </nav>
            <p className="sign-id" dir="ltr">
              <span><LuGlobe aria-hidden="true" /> AALKC.COM</span>
              <span className="sign-id-sep" aria-hidden="true" />
              <span>{contactDetails.commercialRegistration} <small lang="ar" dir="rtl">رقم السجل التجاري</small></span>
            </p>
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
