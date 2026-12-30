/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The smoke test builds a second, public variant into its own directory.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  env: {
    // Fix the public/private switch at build time for the proxy and every page.
    // Only the exact string "true" opens the site; see src/lib/site-mode.mjs.
    SITE_PUBLIC_AT_BUILD: process.env.SITE_PUBLIC === "true" ? "true" : "false",
  },
};

export default nextConfig;
