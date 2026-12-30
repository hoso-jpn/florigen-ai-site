// The contact section links only to an external contact form (see .env.example).
// No email address is ever rendered: CONTACT_EMAIL and NEXT_PUBLIC_CONTACT_EMAIL
// are not read anywhere, so a leftover value in the hosting settings shows nothing.
export const CONTACT_FORM_LABEL = "お問い合わせフォーム";

export function contactLinks(url) {
  const page = typeof url === "string" ? url.trim() : "";
  if (!page) return [];
  try {
    const parsed = new URL(page);
    if (parsed.protocol === "https:" && !parsed.username && !parsed.password) {
      return [{ kind: "link", href: parsed.href, label: CONTACT_FORM_LABEL }];
    }
  } catch {
    // Ignore values that are not absolute URLs.
  }
  return [];
}

// Direct reference so Next.js inlines the build-time value.
export const CONTACT_LINKS = contactLinks(process.env.NEXT_PUBLIC_CONTACT_URL);
export const HAS_CONTACT_FORM = CONTACT_LINKS.length > 0;
