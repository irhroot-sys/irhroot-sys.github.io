import { useId } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { LuArrowRight } from "react-icons/lu";
import { contactDetails } from "../data/siteContent.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { translate } from "../lib/i18n.js";
import { photoMessage } from "../lib/enquiryValidation.js";
import { Link } from "../lib/router.jsx";
import { FieldError } from "./FormField.jsx";
import { TurnstileWidget } from "./TurnstileWidget.jsx";

// Photographs go by WhatsApp: nothing is uploaded to or stored by the site,
// and it is where the team already receives them. The message arrives with
// the material, or with the reference of a request that was just sent.
export function PhotoLink({ material, reference, className = "", children }) {
  const { t } = useLanguage();
  const message = t(photoMessage({
    reference,
    material: material && { en: material, ar: translate(material, "ar") },
  }));
  return (
    <a className={className || undefined} href={`${contactDetails.whatsappHref}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function PhotoHint({ material }) {
  const { t } = useLanguage();
  return (
    <p className="form-photo-hint">
      <FaWhatsapp aria-hidden="true" />
      <span>{t("Have photos of the material? Send them on")} <PhotoLink material={material}>{t("WhatsApp")}</PhotoLink> {t("for a faster assessment.")}</span>
    </p>
  );
}

// Consent, the human check, the outcome and Send: the end of both forms.
export function EnquiryFormEnd({ form, siteKey, onPrivacy }) {
  const { t } = useLanguage();
  const consentErrorId = useId();
  const verificationErrorId = useId();
  const { status, errors, formError, setToken, checkKey } = form;
  return (
    <>
      <div className="field">
        <label className="consent-field">
          <input type="checkbox" name="consent" value="yes" aria-required="true" aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? consentErrorId : undefined} />
          <span>{t("I consent to AALKC storing and using these details to respond to my request, as described in the")} <Link to="/privacy" onClick={onPrivacy}>{t("Privacy Policy")}</Link>.</span>
        </label>
        <FieldError id={consentErrorId} message={errors.consent} />
      </div>
      <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex="-1" autoComplete="off" /></label>
      {siteKey ? (
        <div className="turnstile-area" tabIndex={-1} aria-describedby={errors.verification ? verificationErrorId : undefined}>
          <TurnstileWidget key={checkKey} siteKey={siteKey} onToken={setToken} />
          <FieldError id={verificationErrorId} message={errors.verification} />
        </div>
      ) : (
        <p className="form-notice">{t("Online submission is temporarily unavailable. Please email contact@aalkc.com.")}</p>
      )}
      <div role="alert">{formError && <p className="form-alert">{t(formError)}</p>}</div>
      <button type="submit" className="primary-button submit-button" aria-disabled={status === "loading" || undefined}>
        {status === "loading" ? t("Sending…") : t("Send request")} <LuArrowRight className="directional-icon" />
      </button>
    </>
  );
}
