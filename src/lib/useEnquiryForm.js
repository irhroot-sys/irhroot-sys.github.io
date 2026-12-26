import { useCallback, useState } from "react";
import { submitEnquiry } from "./enquiries.js";
import { MESSAGES, apiErrorMessage, isFieldValid, validateEnquiry } from "./enquiryValidation.js";

const REQUIRES_NEW_CHECK = new Set(["turnstile_failed"]);

// Shared behaviour of the quote dialog and the contact form. Send is always
// available: pressing it with something missing says what is missing, under
// each field, and moves to the first one. A field is also checked when the
// visitor leaves it, and its message clears as soon as it is put right.
export function useEnquiryForm({ fields, siteKey, buildPayload }) {
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [reference, setReference] = useState("");
  const [token, setTokenState] = useState("");
  // A new key renders a fresh human check: a token is valid once only.
  const [checkKey, setCheckKey] = useState(0);

  const setFieldError = useCallback((name, message) => setErrors((current) => {
    if (!message && !(name in current)) return current;
    const { [name]: _cleared, ...rest } = current;
    return message ? { ...rest, [name]: message } : rest;
  }), []);

  const setToken = useCallback((value) => {
    setTokenState(value);
    if (value) setFieldError("verification", null);
  }, [setFieldError]);

  const valueOf = (control) => (control.type === "checkbox" ? (control.checked ? control.value : null) : control.value);

  function handleBlur({ target }) {
    // An empty field the visitor has only passed through is not a mistake yet.
    if (!fields.includes(target.name) || target.type === "checkbox" || (!target.value && !target.validity?.badInput)) return;
    const valid = !target.validity?.badInput && isFieldValid(target.name, target.value);
    setFieldError(target.name, valid ? null : MESSAGES[target.name]);
  }

  function handleChange({ target }) {
    if (errors[target.name] && isFieldValid(target.name, valueOf(target))) setFieldError(target.name, null);
  }

  function showErrors(form, found) {
    setErrors(found);
    const first = [...form.elements].find((control) => control.name in found);
    // A field inside the folded "Add details" cannot take focus until it opens.
    const folded = first?.closest("details:not([open])");
    if (folded) folded.open = true;
    const target = first ?? form.querySelector(".turnstile-area");
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "center" });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "loading") return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    setFormError(null);

    const found = validateEnquiry(formData, fields);
    if (form.elements.weightTons?.validity.badInput) found.weightTons = MESSAGES.weightTons;
    if (siteKey && !token) found.verification = MESSAGES.verification;
    if (Object.keys(found).length) {
      setStatus("idle");
      showErrors(form, found);
      return;
    }
    if (!siteKey) return; // The form already says online sending is unavailable.

    setErrors({});
    setStatus("loading");
    try {
      const result = await submitEnquiry({ ...buildPayload(formData), turnstileToken: token });
      setReference(result.id ?? "");
      setTokenState("");
      setStatus("success");
    } catch (error) {
      setStatus("idle");
      setFormError(apiErrorMessage(error.code));
      const rejected = Object.keys(error.fields ?? {}).filter((name) => MESSAGES[name]);
      if (rejected.length) showErrors(form, Object.fromEntries(rejected.map((name) => [name, MESSAGES[name]])));
      if (REQUIRES_NEW_CHECK.has(error.code) || !error.code) {
        setTokenState("");
        setCheckKey((key) => key + 1);
      }
    }
  }

  return {
    status, errors, formError, reference, setToken, checkKey,
    reset: () => { setStatus("idle"); setReference(""); },
    formProps: { noValidate: true, onSubmit: handleSubmit, onBlur: handleBlur, onChange: handleChange },
  };
}
