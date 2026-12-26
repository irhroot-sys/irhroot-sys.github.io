import { useId, useRef, useState } from "react";
import { LuArrowLeft, LuArrowRight, LuMapPin } from "react-icons/lu";
import { Link } from "../lib/router.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { useQuote } from "../context/QuoteContext.jsx";
import { intents, ROUTE_QUOTES } from "../data/pathways.js";
import { photos } from "../data/photos.js";
import { contactDetails } from "../data/siteContent.jsx";
import { ResponsiveImage } from "./ResponsiveImage.jsx";
import { SectionHeading } from "./SectionHeading.jsx";

const ROUTE_PHOTOS = { sell: photos.ferrousYard, buy: photos.sortedCopper, services: photos.cableReelTrucks };
const ROUTE_LINES = {
  sell: { en: "From the site to the scale", ar: "من الموقع إلى الميزان" },
  buy: { en: "Graded at source", ar: "مصنّفة من المصدر" },
  services: { en: "One accountable counterpart", ar: "طرف واحد مسؤول" },
};

// The three ways to work with AALKC, shown the way flagship sites show their
// line-up: one route at a time, full width, its photograph large, its name
// in the company's capitals, with tabs and arrows to move between them. It
// is an ARIA tabs widget: arrow keys move between tabs, Home and End jump.
export function RouteShowcase() {
  const { t, isArabic } = useLanguage();
  const { openQuote } = useQuote();
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const base = useId();
  const select = (index, focus = false) => {
    const next = (index + intents.length) % intents.length;
    setActive(next);
    if (focus) tabs.current[next]?.focus();
  };
  const onKey = (event) => {
    // Arrows move from the focused tab (which is also the selected one once
    // the keyboard is in use), so the widget follows the focus, not a stale
    // selection.
    const focused = tabs.current.indexOf(document.activeElement);
    const from = focused >= 0 ? focused : active;
    const step = { ArrowRight: isArabic ? -1 : 1, ArrowLeft: isArabic ? 1 : -1 }[event.key];
    if (step) { event.preventDefault(); select(from + step, true); }
    if (event.key === "Home") { event.preventDefault(); select(0, true); }
    if (event.key === "End") { event.preventDefault(); select(intents.length - 1, true); }
  };
  const route = intents[active];
  const photo = ROUTE_PHOTOS[route.id];

  return (
    <section className="showcase content-section" aria-labelledby="showcase-title">
      <div className="container">
        <SectionHeading
          id="showcase-title"
          variant="stacked"
          eyebrow="Working with AALKC"
          title="Three ways to work with us"
          copy="Whether you have scrap to sell, need material, or have a site to clear, each route says what we handle and what to send."
          action={<Link className="inline-action" to="/services">{t("Explore all services")} <LuArrowRight className="directional-icon" /></Link>}
        />
        <div className="showcase-bar">
          <div className="showcase-tabs" role="tablist" aria-label={t({ en: "Ways to work with AALKC", ar: "طرق العمل مع أمانة الكلمة" })} onKeyDown={onKey}>
            {intents.map(({ id, title }, index) => (
              <button
                key={id}
                ref={(element) => { tabs.current[index] = element; }}
                type="button"
                role="tab"
                id={`${base}-tab-${id}`}
                aria-selected={index === active}
                aria-controls={`${base}-panel`}
                tabIndex={index === active ? 0 : -1}
                className="showcase-tab"
                onClick={() => select(index)}
              >
                <span className="showcase-tab-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                {t(title)}
              </button>
            ))}
          </div>
          <div className="showcase-arrows">
            <button type="button" className="showcase-arrow" onClick={() => select(active - 1)} aria-label={t({ en: "Previous route", ar: "المسار السابق" })}>
              {isArabic ? <LuArrowRight /> : <LuArrowLeft />}
            </button>
            <span className="showcase-count" aria-hidden="true">{String(active + 1).padStart(2, "0")} / {String(intents.length).padStart(2, "0")}</span>
            <button type="button" className="showcase-arrow" onClick={() => select(active + 1)} aria-label={t({ en: "Next route", ar: "المسار التالي" })}>
              {isArabic ? <LuArrowLeft /> : <LuArrowRight />}
            </button>
          </div>
        </div>
      </div>
      <div className="showcase-panel" role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${route.id}`} key={route.id}>
        <div className="showcase-media">
          <ResponsiveImage className="showcase-image" src={photo.src} sizes="100vw" alt={t(photo.alt)} loading="lazy" decoding="async" />
        </div>
        <div className="showcase-copy container">
          <p className="showcase-line">{t(ROUTE_LINES[route.id])}</p>
          <h3 className="showcase-title">{t(route.title)}</h3>
          <dl className="showcase-facts">
            <div><dt>{t("We handle")}</dt><dd>{t(route.handles)}</dd></div>
            <div><dt>{t("You send")}</dt><dd>{t(route.send)}</dd></div>
          </dl>
          <div className="showcase-actions">
            <button type="button" className="primary-button" onClick={() => openQuote(ROUTE_QUOTES[route.id])}>{t("Request a quote")} <LuArrowRight className="directional-icon" /></button>
            <Link className="inline-action" to={route.to}>{t({ en: "Discover more", ar: "اكتشف المزيد" })} <LuArrowRight className="directional-icon" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// The yard, full bleed, with one action: the flagship sites' locator block.
export function YardBlock() {
  const { t, isArabic } = useLanguage();
  const photo = photos.structuralScrap;
  return (
    <section className="yard-block" aria-labelledby="yard-block-title">
      <div className="yard-block-media">
        <ResponsiveImage className="yard-block-image" src={photo.src} sizes="100vw" alt={t(photo.alt)} loading="lazy" decoding="async" />
      </div>
      <div className="yard-block-copy container">
        <p className="yard-block-kicker">{t({ en: "The yard", ar: "الساحة" })}</p>
        <h2 id="yard-block-title">{t({ en: "Visit us in Dammam", ar: "زورونا في الدمام" })}</h2>
        <p className="yard-block-address">{isArabic ? contactDetails.addressArabic : contactDetails.address}</p>
        <a className="primary-button" href={contactDetails.mapHref} target="_blank" rel="noopener noreferrer">
          <LuMapPin aria-hidden="true" /> {t({ en: "Get directions", ar: "احصل على الاتجاهات" })} <LuArrowRight className="directional-icon" />
        </a>
        <p className="yard-block-coords" dir="ltr">26.42° N&nbsp;&nbsp;50.09° E</p>
      </div>
    </section>
  );
}
