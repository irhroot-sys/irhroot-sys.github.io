import { useEffect, useRef } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { LuArrowRight, LuCircleCheck } from "react-icons/lu";
import { readQuoteDetails } from "../lib/enquiries.js";
import { useEnquiryForm } from "../lib/useEnquiryForm.js";
import { QuoteDetailsFields } from "./QuoteDetailsFields.jsx";
import { FormField } from "./FormField.jsx";
import { EnquiryFormEnd, PhotoLink } from "./EnquiryFormParts.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

const FIELDS = ["name", "phone", "email", "message", "weightTons", "consent"];
const SUBJECTS = ["General enquiry", "Scrap metal trading", "Construction materials", "Machinery and equipment", "Container service", "Industrial demolition", "Heavy logistics", "Metal sorting", "Global export"];

export function EnquiryForm() {
  const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;
  const { t } = useLanguage();
  const enquiry = useEnquiryForm({
    fields: FIELDS,
    siteKey: turnstileSiteKey,
    buildPayload: (formData) => ({
      kind: "contact",
      subject: formData.get("subject"),
      name: formData.get("name"),
      company: formData.get("company"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      service: formData.get("subject"),
      message: formData.get("message"),
      ...readQuoteDetails(formData),
      consent: formData.get("consent") === "yes",
      website: formData.get("website"),
    }),
  });
  const { status, errors, reference, reset } = enquiry;
  const confirmationRef = useRef(null);

  // The confirmation is far shorter than the form it replaces, which would
  // leave the visitor, scrolled down to Send, looking at the footer.
  useEffect(() => {
    if (status !== "success") return;
    confirmationRef.current?.focus({ preventScroll: true });
    confirmationRef.current?.scrollIntoView({ block: "center" });
  }, [status]);

  if (status === "success") {
    return (
      <div className="contact-success" role="status" tabIndex={-1} ref={confirmationRef}>
        <LuCircleCheck />
        <h2>{t("Message received")}</h2>
        <p>{t("Your enquiry has been saved. Our team will respond using the contact details you provided.")}</p>
        <PhotoLink className="inline-action" reference={reference}><FaWhatsapp aria-hidden="true" /> {t({ en: "Send photos on WhatsApp", ar: "أرسل الصور عبر واتساب" })}</PhotoLink>
        <button type="button" className="inline-action" onClick={reset}>{t("Send another message")} <LuArrowRight className="directional-icon" /></button>
      </div>
    );
  }

  return (
    <form className="contact-form" {...enquiry.formProps}>
      <div className="form-row">
        <FormField label="Full name" required error={errors.name}><input name="name" autoComplete="name" /></FormField>
        <FormField label="Company"><input name="company" autoComplete="organization" /></FormField>
      </div>
      <div className="form-row">
        <FormField label="Phone" required error={errors.phone}><input name="phone" type="tel" inputMode="tel" dir="ltr" autoComplete="tel" /></FormField>
        <FormField label="Email" error={errors.email}><input name="email" type="email" dir="ltr" autoComplete="email" /></FormField>
      </div>
      <label>{t("Subject")}
        <select name="subject" defaultValue="General enquiry">
          {SUBJECTS.map((option) => <option key={option} value={option}>{t(option)}</option>)}
        </select>
      </label>
      <QuoteDetailsFields errors={errors} />
      <FormField label="How can we help?" required error={errors.message}>
        <textarea name="message" rows="6" maxLength="1800" placeholder={t("Describe the materials, estimated quantity, and site location.")} />
      </FormField>
      <EnquiryFormEnd form={enquiry} siteKey={turnstileSiteKey} />
    </form>
  );
}
