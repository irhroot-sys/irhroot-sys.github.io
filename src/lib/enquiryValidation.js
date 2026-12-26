import { L } from "./i18n.js";

// The checks behind the quote dialog and the contact form, in one place so
// both forms say the same thing. They mirror the quote API's own rules
// (worker/src/validation.ts), so a form that passes here is accepted there.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[0-9\s()-]{8,30}$/;

export const MESSAGES = {
  name: L("Enter your name.", "اكتب اسمك."),
  phone: L("Enter a phone number with at least 8 digits, for example 0551234567.", "اكتب رقم هاتف من 8 أرقام على الأقل، مثل 0551234567."),
  email: L("Check the email address, for example name@company.com, or leave it empty.", "تحقق من البريد الإلكتروني، مثل name@company.com، أو اترك الخانة فارغة."),
  service: L("Choose a service.", "اختر الخدمة."),
  message: L("Describe the material or the request in at least 10 characters.", "صف المادة أو الطلب بعشرة أحرف على الأقل."),
  weightTons: L("Enter a weight between 0.1 and 1,000 tonnes, or leave it empty.", "اكتب وزنًا بين 0.1 و1,000 طن، أو اترك الخانة فارغة."),
  consent: L("Tick this box so we can store your details and reply.", "ضع علامة هنا لنحفظ بياناتك ونرد عليك."),
  verification: L("Complete the “Verify you are human” check, then send.", "أكمل خطوة التحقق من أنك إنسان، ثم أرسل الطلب."),
};

// What the API reports, in words a visitor can act on.
const API_ERRORS = {
  validation_failed: L("Some details need correcting. See the notes under the fields.", "بعض البيانات تحتاج إلى تصحيح. راجع الملاحظات أسفل الخانات."),
  rate_limited: L("Too many requests were sent. Wait a minute, then try again.", "أُرسلت طلبات كثيرة. انتظر دقيقة ثم حاول مرة أخرى."),
  turnstile_failed: L("The human check expired. Complete it again, then send.", "انتهت صلاحية خطوة التحقق. أكملها مرة أخرى ثم أرسل الطلب."),
};
const API_FALLBACK = L("We could not send your enquiry. Try again, or message us on WhatsApp.", "تعذّر إرسال طلبك. حاول مرة أخرى أو راسلنا عبر واتساب.");
export const apiErrorMessage = (code) => API_ERRORS[code] ?? API_FALLBACK;

// Arabic keyboards type ٠١٢٣ or ۰۱۲۳; the API and the phone network read 0123.
export function latinDigits(value) {
  return String(value ?? "")
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06F0));
}

const text = (value) => String(value ?? "").trim();

// Each rule answers one question: is this value acceptable?
const RULES = {
  name: (value) => text(value).length >= 2 && text(value).length <= 100,
  phone: (value) => PHONE.test(latinDigits(text(value))),
  email: (value) => text(value) === "" || (text(value).length <= 254 && EMAIL.test(text(value))),
  service: (value) => text(value) !== "",
  message: (value) => text(value).length >= 10,
  weightTons: (value) => {
    if (text(value) === "") return true;
    const weight = Number.parseFloat(text(value).replace(",", "."));
    return weight >= 0.1 && weight <= 1000;
  },
  consent: (value) => value === "yes",
};

export function isFieldValid(name, value) {
  return RULES[name] ? RULES[name](value) : true;
}

// Checks the fields the form actually shows and returns { field: message }.
export function validateEnquiry(formData, fields = Object.keys(RULES)) {
  return Object.fromEntries(fields
    .filter((name) => !isFieldValid(name, formData.get(name)))
    .map((name) => [name, MESSAGES[name]]));
}

// The WhatsApp message a visitor sends their photographs with: what the
// photographs show, and the reference once there is one.
export function photoMessage({ reference, material } = {}) {
  const about = (prefix, value) => (value ? `${prefix}${value}` : "");
  return {
    en: `Hello AALKC, here are photos of my material${about(": ", material?.en)}.${about(" Quote reference: ", reference)}`,
    ar: `مرحبًا أمانة الكلمة، هذه صور المواد${about(": ", material?.ar)}.${about(" رقم الطلب: ", reference)}`,
  };
}
