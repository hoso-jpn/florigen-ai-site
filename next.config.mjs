import { emailDisplay } from "./src/lib/contact.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The smoke test builds a second, public variant into its own directory.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  env: {
    // Fix the public/private switch at build time for the proxy and every page.
    // Only the exact string "true" opens the site; see src/lib/site-mode.mjs.
    SITE_PUBLIC_AT_BUILD: process.env.SITE_PUBLIC === "true" ? "true" : "false",
    // Only the "[at]" display form is passed to pages; the address itself stays here.
    // CONTACT_EMAIL is the setting; NEXT_PUBLIC_CONTACT_EMAIL is read only for older setups.
    CONTACT_EMAIL_DISPLAY_AT_BUILD: emailDisplay(process.env.CONTACT_EMAIL || process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  },
};

export default nextConfig;
