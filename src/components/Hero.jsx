import { useRef } from "react";
import { LuArrowRight, LuGlobe } from "react-icons/lu";
import { Link } from "../lib/router.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { useQuote } from "../context/QuoteContext.jsx";
import { contactDetails } from "../data/siteContent.jsx";
import { LoopVideo } from "./LoopVideo.jsx";
import { officialFilm } from "../data/videos.js";

// The ledger under the signboard: facts the company states elsewhere on the
// site and in its registration. Nothing here is a performance claim.
const LEDGER = [
  { label: "Established", value: "2017" },
  { label: "Commercial registration", value: contactDetails.commercialRegistration, mono: true },
  { label: "Management standards", value: "ISO 9001 · 14001 · 45001", mono: true },
  { label: "Registry", value: "Saudi Ministry of Commerce" },
  { label: "Headquarters", value: "Dammam", note: "26.42° N  50.09° E" },
];

// The homepage opens on the official AALKC film, shown whole. Under it: the
// tagline (the page's h1), the company name in both scripts, and the navy
// band with the two routes and the registration.
export function Hero() {
  const { t, isArabic } = useLanguage();
  const { openQuote } = useQuote();
  const heroRef = useRef(null);

  return (
    <section ref={heroRef} className="hero sign-hero" aria-labelledby="hero-title">
      <div className="sign-board">
        {/* The hero is a silent, looping cut of the official AALKC film:
            full-bleed, with the company's line laid over its lower edge. */}
        <div className="hero-film-stage">
          <LoopVideo sources={officialFilm} className="official-film" eager />
          <div className="hero-film-veil" aria-hidden="true" />
          <div className="film-title container" dir={isArabic ? "rtl" : "ltr"}>
            <div className="film-title-main">
              <p className="film-kicker">{t({ en: "Dammam · Eastern Province · Since 2017", ar: "الدمام · المنطقة الشرقية · منذ 2017" })}</p>
              <h1 id="hero-title" className="sign-tagline">
                <span>{t("Integrity,")}</span> <span>{t("weighed in every tonne.")}</span>
              </h1>
              <p className="sign-lede">
                {t("A licensed scrap metal buyer in Dammam since 2017. We collect ferrous and non-ferrous scrap, grade it at source, and weigh and document every load from enquiry to payment.")}
              </p>
            </div>
            <div className="film-title-side">
              <p className="sign-name">
                <span className="sign-ar" lang="ar" dir="rtl">شركة أمانة الكلمة</span>
                <span className="sign-en" lang="en">Amanat Al-Kalima Company</span>
              </p>
              <button type="button" className="inline-action" onClick={() => openQuote()}>
                {t({ en: "Or request a general quote", ar: "أو اطلب عرض سعر عام" })} <LuArrowRight className="directional-icon" />
              </button>
            </div>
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
