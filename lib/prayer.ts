// Prayer request validation, shared by the form and the API route.

export type PrayerField = "name" | "email" | "request" | "contactOk";
export type PrayerInput = {
  name: string;
  email: string;
  request: string;
  /** "yes" when the person ticked "you may contact me". */
  contactOk: string;
  /** Spam trap: hidden from people, bots fill it in. */
  website: string;
};
export type PrayerErrors = Partial<Record<PrayerField, string>>;
export type PrayerResult = { ok: true; data: PrayerInput } | { ok: false; errors: PrayerErrors };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export function validatePrayer(raw: unknown): PrayerResult {
  const input = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const data: PrayerInput = {
    name: str(input.name, 200),
    email: str(input.email, 200).toLowerCase(),
    request: str(input.request, 6000),
    contactOk: input.contactOk === "yes" || input.contactOk === "on" ? "yes" : "",
    website: str(input.website, 200),
  };
  const errors: PrayerErrors = {};
  if (data.email && !EMAIL_RE.test(data.email)) errors.email = "That email address doesn't look right.";
  if (data.contactOk && !data.email) errors.email = "Add your email so we can contact you, or untick the box.";
  if (data.request.length < 5) errors.request = "Please share your prayer request.";
  else if (data.request.length > 5000) errors.request = "Please keep your request under 5,000 characters.";
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}
