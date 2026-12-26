import { cloneElement, useId } from "react";
import { LuCircleAlert } from "react-icons/lu";
import { useLanguage } from "../context/LanguageContext.jsx";

// A message in words, under the control it belongs to. The colour is never
// the only signal, and a screen reader hears it with the field.
export function FieldError({ id, message }) {
  const { t } = useLanguage();
  if (!message) return null;
  return <p className="field-error" id={id}><LuCircleAlert aria-hidden="true" /><span>{t(message)}</span></p>;
}

// Label, required or optional, the control, then its message.
export function FormField({ label, required = false, error, children }) {
  const { t } = useLanguage();
  const errorId = useId();
  return (
    <div className="field">
      <label>
        {t(label)} <span className="field-status">{t(required ? "Required" : "Optional")}</span>
        {cloneElement(children, {
          "aria-required": required || undefined,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? errorId : undefined,
        })}
      </label>
      <FieldError id={errorId} message={error} />
    </div>
  );
}
