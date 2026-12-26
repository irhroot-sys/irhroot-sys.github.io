import { useEffect, useRef } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { LuCircleCheck, LuX } from "react-icons/lu";
import { services } from "../data/siteContent.jsx";
import { useQuote } from "../context/QuoteContext.jsx";
import { readQuoteDetails } from "../lib/enquiries.js";
import { useEnquiryForm } from "../lib/useEnquiryForm.js";
import { QuoteDetailsFields } from "./QuoteDetailsFields.jsx";
import { FormField } from "./FormField.jsx";
import { EnquiryFormEnd, PhotoHint, PhotoLink } from "./EnquiryFormParts.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

export function QuoteModal() {
  const { closeQuote, quoteContext } = useQuote();
  const modalRef = useRef(null);
  const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;
  const { t } = useLanguage();
  const buying = quoteContext.kind === "buy";
  const material = quoteContext.kind === "material" ? quoteContext.service : undefined;
  const preselected = material ?? quoteContext.defaultMaterial;
  // The service is asked for only when the page that opened the dialog has
  // not already set it.
  const fields = ["name", "phone", "email", ...(quoteContext.service ? [] : ["service"]), "message", "weightTons", "consent"];
  const enquiry = useEnquiryForm({
    fields: buying ? fields.filter((name) => name !== "weightTons") : fields,
    siteKey: turnstileSiteKey,
    buildPayload: (formData) => ({
      kind: quoteContext.kind || "quote",
      contextId: quoteContext.contextId || "",
      subject: quoteContext.title || "Website quote request",
      name: formData.get("name"),
      company: formData.get("company"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      service: quoteContext.service || formData.get("service"),
      message: formData.get("message"),
      ...readQuoteDetails(formData),
      consent: formData.get("consent") === "yes",
      website: formData.get("website"),
    }),
  });
  const { status, errors, reference } = enquiry;

  useEffect(() => {
    const modal = modalRef.current;
    if (!modal) return undefined;
    // Recomputed on every Tab: opening or closing "Add details" changes which
    // controls can take focus. A control inside a closed <details> (other than
    // its summary) cannot, even where the browser still gives it a box.
    const focusable = () => [...modal.querySelectorAll('input, select, textarea, button, summary, [href], [tabindex]')]
      .filter((element) => element.tabIndex >= 0 && !element.disabled && element.type !== "hidden"
        && element.getClientRects().length > 0
        && !element.parentElement?.closest("details:not([open])")
        || (element.tagName === "SUMMARY" && element.getClientRects().length > 0));
    // On a touch screen, focusing a field would open the keyboard over half
    // the dialog before the visitor has read it, so focus goes to the dialog
    // itself (screen readers announce its title). With a mouse or keyboard,
    // focus goes straight to the first field.
    const coarse = window.matchMedia?.("(pointer: coarse)").matches;
    const first = coarse ? modal : (modal.querySelector('input[name="name"]') || focusable()[0]);
    first?.focus({ preventScroll: true });

    const trapFocus = (event) => {
      if (event.key === "Escape") {
        closeQuote();
        return;
      }
      if (event.key !== "Tab") return;
      event.preventDefault();
      const items = focusable();
      const activeIndex = items.indexOf(document.activeElement);
      const nextIndex = event.shiftKey
        ? (activeIndex <= 0 ? items.length - 1 : activeIndex - 1)
        : (activeIndex >= items.length - 1 ? 0 : activeIndex + 1);
      items[nextIndex]?.focus();
    };

    modal.addEventListener("keydown", trapFocus);
    return () => modal.removeEventListener("keydown", trapFocus);
  }, [closeQuote, status === "success"]); // eslint-disable-line react-hooks/exhaustive-deps

  // quoteContext.title is an explicit static heading (e.g. the Materials
  // page's "Request a spot quote") and always wins when present. Otherwise,
  // for a per-service enquiry (quoteContext.service, set by ServicesPage),
  // compose the heading from two independently-translated pieces instead of
  // translating a single pre-built English sentence — "Enquire about
  // ${title}" never matched a dictionary key as a whole string, so it always
  // fell back to English even though the service name itself translates
  // correctly on its own everywhere else it's used.
  const title = quoteContext.title
    ? t(quoteContext.title)
    : quoteContext.service
      ? `${t("Enquire about")} ${t(quoteContext.service)}`
      : t("Request a quote");
  const prompt = t(quoteContext.prompt || "Tell us what you need and our Dammam team will respond with the next steps.");

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) closeQuote();
    }}>
      <section className="quote-modal" role="dialog" aria-modal="true" aria-labelledby="quote-title" tabIndex={-1} ref={modalRef}>
        {/* A slim bar outside the scrolling body keeps the close button in
            reach however short the screen and however far the form scrolls,
            without anything scrolling underneath it. */}
        <div className="quote-modal-bar">
          <span className="modal-kicker">{t("AALKC Enquiry")}</span>
          <button type="button" className="modal-close" aria-label={t("Close enquiry form")} onClick={closeQuote}>
            <LuX />
          </button>
        </div>
        <div className="quote-modal-body">
        {status === "success" ? (
          <div className="success-state" role="status">
            <LuCircleCheck />
            <h2 id="quote-title">{t("Request received")}</h2>
            <p>{t("Thank you. Your reference has been saved and our team will contact you shortly.")}</p>
            <div className="success-actions">
            {!buying && (
              <PhotoLink className="secondary-button" material={material} reference={reference}>
                <FaWhatsapp aria-hidden="true" /> {t({ en: "Send photos on WhatsApp", ar: "أرسل الصور عبر واتساب" })}
              </PhotoLink>
            )}
            <button type="button" className="primary-button" onClick={closeQuote}>{t("Close")}</button>
            </div>
          </div>
        ) : (
          <form {...enquiry.formProps}>
            <h2 id="quote-title">{title}</h2>
            <p>{prompt}</p>
            {quoteContext.service && <div className="selected-context">{t("Regarding")} <strong>{t(quoteContext.service)}</strong></div>}
            {/* What the team needs to reply comes first; everything optional
                folds away, so the dialog fits one screen. A material chosen
                on the page that opened the dialog keeps the details open. */}
            <div className="form-row">
              <FormField label="Full name" required error={errors.name}><input name="name" autoComplete="name" /></FormField>
              <FormField label="Phone" required error={errors.phone}><input name="phone" type="tel" inputMode="tel" dir="ltr" autoComplete="tel" /></FormField>
            </div>
            <div className="form-row">
              <FormField label="Email" error={errors.email}><input name="email" type="email" dir="ltr" autoComplete="email" /></FormField>
              {!quoteContext.service && (
                // No service is preselected: the visitor chooses one, so an
                // enquiry is never filed under a service they did not pick.
                <FormField label="Service" required error={errors.service}>
                  <select name="service" defaultValue="">
                    <option value="" disabled>{t({ en: "Choose a service", ar: "اختر الخدمة" })}</option>
                    {services.map((service) => <option key={service.slug} value={service.title}>{t(service.title)}</option>)}
                  </select>
                </FormField>
              )}
            </div>
            <FormField label={buying ? "Requirement details" : "Material details"} required error={errors.message}>
              <textarea name="message" rows="3" maxLength="1800" placeholder={t(buying ? "Grade or specification, quantity, destination, timing and inspection requirements" : "Material type, estimated quantity, condition, and site location")} />
            </FormField>
            {!buying && <PhotoHint material={material} />}
            <details className="optional-details" open={Boolean(preselected)}>
              <summary>{t("Add details (optional)")}</summary>
              <FormField label="Company"><input name="company" autoComplete="organization" /></FormField>
              <QuoteDetailsFields defaultMaterial={preselected} variant={buying ? "buy" : "supply"} errors={errors} />
            </details>
            <EnquiryFormEnd form={enquiry} siteKey={turnstileSiteKey} onPrivacy={closeQuote} />
          </form>
        )}
        </div>
      </section>
    </div>
  );
}
