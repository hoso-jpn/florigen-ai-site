import { updatedAt } from "../data/research";
import { buildSitemap } from "../lib/seo-files.mjs";
import { SITE_PAGES, SITE_URL } from "../lib/site-mode.mjs";

export async function getServerSideProps({ res }) {
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.end(buildSitemap(SITE_URL, SITE_PAGES, updatedAt));
  return { props: {} };
}

export default function Sitemap() {
  return null;
}
