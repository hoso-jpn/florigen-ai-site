// Contact links come only from build-time settings (see .env.example).
// Nothing is rendered when neither value is set or valid.
const EMAIL = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

export function contactLinks(email, url) {
  const links = [];
  const address = typeof email === "string" ? email.trim() : "";
  if (address.length <= 254 && EMAIL.test(address)) {
    links.push({ href: `mailto:${address}`, label: address, external: false });
  }
  const page = typeof url === "string" ? url.trim() : "";
  if (page) {
    try {
      const parsed = new URL(page);
      if (parsed.protocol === "https:" && !parsed.username && !parsed.password) {
        links.push({ href: parsed.href, label: "お問い合わせフォーム", external: true });
      }
    } catch {
      // Ignore values that are not absolute URLs.
    }
  }
  return links;
}

// Direct references so Next.js inlines NEXT_PUBLIC_ values at build time.
export const CONTACT_LINKS = contactLinks(process.env.NEXT_PUBLIC_CONTACT_EMAIL, process.env.NEXT_PUBLIC_CONTACT_URL);
