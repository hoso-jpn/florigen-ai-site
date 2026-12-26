// Public/private switch for the whole site.
// next.config.mjs copies SITE_PUBLIC into SITE_PUBLIC_AT_BUILD, which is inlined at build time,
// so the proxy and the pages always agree and changing it needs a new build.
// Only the exact string "true" opens the site; unset, empty or any other value
// keeps Basic authentication and noindex on.
export function isPublicSite(value) {
  return value === "true";
}

export const SITE_PUBLIC = isPublicSite(process.env.SITE_PUBLIC_AT_BUILD);

export const SITE_URL = "https://florigen.ai";

// Pages listed in sitemap.xml when the site is public.
export const SITE_PAGES = ["/", "/roadmap"];
