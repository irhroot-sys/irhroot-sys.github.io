import { useEffect, useId, useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { LuArrowRight, LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import { navigation, contactDetails } from "../data/siteContent.jsx";
import { useQuote } from "../context/QuoteContext.jsx";
import { Link, NavLink, useLocation } from "../lib/router.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { localizePath } from "../lib/i18n.js";
import { PhoneNumber } from "./PhoneNumber.jsx";
import { BrandMark } from "./BrandMark.jsx";

// The header follows the flagship-site pattern: a dark bar with MENU at the
// leading edge, the mark centred, language and the quote at the trailing
// edge. The whole site map opens as a full-screen sheet: numbered routes in
// the company's capitals, the company pages beside them, and the direct
// lines. The sheet traps focus, closes on Escape and returns focus to MENU.
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const sheetRef = useRef(null);
  const menuButtonRef = useRef(null);
  const sheetId = useId();
  const { pathname, route } = useLocation();
  const { openQuote } = useQuote();
  const { language, setLanguage, t } = useLanguage();
  const routes = navigation.filter((item) => !item.children);
  const company = navigation.find((item) => item.children);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const sheet = sheetRef.current;
    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    document.documentElement.classList.add("has-menu-open");
    const focusables = () => [menuButtonRef.current, ...(sheet?.querySelectorAll("a, button") ?? [])].filter(Boolean);
    sheet?.querySelector("a")?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      const index = items.indexOf(document.activeElement);
      event.preventDefault();
      const next = event.shiftKey ? (index <= 0 ? items.length - 1 : index - 1) : (index >= items.length - 1 ? 0 : index + 1);
      items[next].focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      document.documentElement.classList.remove("has-menu-open");
    };
  }, [menuOpen]);

  const number = (index) => String(index + 1).padStart(2, "0");
  const QUICK_LINKS = [
    { label: "Sell scrap", to: "/sell" },
    { label: "Buy materials", to: "/buy" },
    { label: "Services", to: "/services" },
    { label: "About us", to: "/about" },
  ];

  return (
    <header className={`site-header${menuOpen ? " is-menu-open" : ""}`} aria-label={t("AALKC website header")}>
      <div className="primary-header">
        <div className="header-start">
        <button
          type="button"
          className="menu-button"
          ref={menuButtonRef}
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls={sheetId}
          aria-label={menuOpen ? t("Close navigation") : t("Open navigation")}
        >
          <span className="menu-burger" aria-hidden="true"><i /><i /></span>
          <span className="menu-label" aria-hidden="true">{menuOpen ? t({ en: "Close", ar: "إغلاق" }) : t({ en: "Menu", ar: "القائمة" })}</span>
        </button>
        {/* The main sections stay visible on wide screens; the full site map
            is still one click away under Menu. */}
        <nav className="header-links" aria-label={t("Main sections")}>
          {QUICK_LINKS.map(({ label, to }) => (
            <NavLink key={to} to={to}>{t(label)}</NavLink>
          ))}
        </nav>
        </div>

        <Link className="brand" to="/" aria-label={t("AALKC home")}>
          <BrandMark className="brand-mark" tone="reverse" animate />
          <span className="brand-wordmark" aria-hidden="true">
            <strong lang="en" dir="ltr">AALKC</strong>
            <span lang="ar" dir="rtl">شركة أمانة الكلمة</span>
          </span>
        </Link>

        <div className="header-end">
          {/* Real links, so the other language's URL is discoverable without
              JavaScript; the in-app click also keeps ?query and #hash. */}
          <div className="language-toggle" role="group" aria-label={t("Website language")}>
            {[["en", "EN"], ["ar", "AR"]].map(([code, label], index) => (
              <span className="language-option" key={code}>
                {index > 0 && <span aria-hidden="true">/</span>}
                <a
                  href={localizePath(route, code)}
                  hrefLang={code}
                  lang={code}
                  aria-current={language === code ? "true" : undefined}
                  onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
                    event.preventDefault();
                    setLanguage(code);
                  }}
                >
                  {label}
                </a>
              </span>
            ))}
          </div>
          <button type="button" className="quote-button header-quote" onClick={() => openQuote()}>
            <span>{t("Request a quote")}</span> <LuArrowRight className="directional-icon" />
          </button>
        </div>
      </div>

      <div className="menu-sheet" id={sheetId} ref={sheetRef} data-open={menuOpen ? "true" : "false"} inert={!menuOpen}>
        <div className="menu-sheet-inner container">
          <nav className="primary-nav" aria-label={t("Primary navigation")}>
            <ol className="menu-routes">
              {routes.map(({ label, to }, index) => (
                <li key={to} style={{ "--i": index }}>
                  <NavLink to={to}>
                    <span className="menu-index" aria-hidden="true">{number(index)}</span>
                    <span className="menu-text">{t(label)}</span>
                  </NavLink>
                </li>
              ))}
            </ol>
            {company && (
              <div className="menu-company" style={{ "--i": routes.length }}>
                <p className="menu-group-label">{t(company.label)}</p>
                <ul>
                  {company.children.map((child) => <li key={child.to}><NavLink to={child.to}>{t(child.label)}</NavLink></li>)}
                </ul>
              </div>
            )}
          </nav>
          <aside className="menu-aside" style={{ "--i": routes.length + 1 }}>
            <p className="menu-group-label">{t("Contact")}</p>
            <a href={contactDetails.phoneHref}><LuPhone aria-hidden="true" /> <PhoneNumber>{contactDetails.phoneLabel}</PhoneNumber></a>
            <a href={contactDetails.whatsappHref} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> {t("WhatsApp")}</a>
            <a href={`mailto:${contactDetails.email}`}><LuMail aria-hidden="true" /> {contactDetails.email}</a>
            <a href={contactDetails.mapHref} target="_blank" rel="noopener noreferrer"><LuMapPin aria-hidden="true" /> {t("Dammam, Saudi Arabia")}</a>
            <button type="button" className="primary-button menu-quote" onClick={() => { setMenuOpen(false); openQuote(); }}>
              {t("Request a quote")} <LuArrowRight className="directional-icon" />
            </button>
          </aside>
        </div>
      </div>
    </header>
  );
}
