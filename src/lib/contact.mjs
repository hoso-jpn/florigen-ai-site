// Contact items come only from build-time settings (see .env.example).
// The email address is never rendered as written: next.config.mjs turns it into
// a display form ("name [at] example.org") at build time, so the original
// address does not reach HTML, client bundles or page data.
const EMAIL = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

export const EMAIL_AT = " [at] ";
export const EMAIL_HINT = "[at] を @ に置き換えて送ってください。";

// Used by next.config.mjs at build time. Returns "" for missing or invalid values.
export function emailDisplay(email) {
  const address = typeof email === "string" ? email.trim() : "";
  if (address.length > 254 || !EMAIL.test(address)) return "";
  return address.replace("@", EMAIL_AT);
}

export function contactLinks(display, url) {
  const items = [];
  const text = typeof display === "string" ? display.trim() : "";
  if (text && text.includes(EMAIL_AT.trim()) && !text.includes("@")) {
    items.push({ kind: "email", label: text, hint: EMAIL_HINT });
  }
  const page = typeof url === "string" ? url.trim() : "";
  if (page) {
    try {
      const parsed = new URL(page);
      if (parsed.protocol === "https:" && !parsed.username && !parsed.password) {
        items.push({ kind: "link", href: parsed.href, label: "お問い合わせフォーム" });
      }
    } catch {
      // Ignore values that are not absolute URLs.
    }
  }
  return items;
}

// Direct references so Next.js inlines the build-time values.
export const CONTACT_LINKS = contactLinks(process.env.CONTACT_EMAIL_DISPLAY_AT_BUILD, process.env.NEXT_PUBLIC_CONTACT_URL);
