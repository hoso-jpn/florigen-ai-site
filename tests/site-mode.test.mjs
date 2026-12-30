import assert from "node:assert/strict";
import test from "node:test";
import { isPublicSite } from "../src/lib/site-mode.mjs";
import { buildRobots, buildSitemap } from "../src/lib/seo-files.mjs";

test("only the exact string 'true' makes the site public", () => {
  assert.equal(isPublicSite("true"), true);
  for (const value of [undefined, null, "", "TRUE", "True", "1", "yes", " true", "true ", "false"]) {
    assert.equal(isPublicSite(value), false, String(value));
  }
});

test("sitemap lists every page with its lastmod", () => {
  const xml = buildSitemap("https://florigen.ai", ["/", "/roadmap"], "2026-12-26");
  assert.match(xml, /^<\?xml version="1.0" encoding="UTF-8"\?>/);
  assert.match(xml, /<urlset xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">/);
  assert.ok(xml.includes("<loc>https://florigen.ai/</loc>"));
  assert.ok(xml.includes("<loc>https://florigen.ai/roadmap</loc>"));
  assert.equal(xml.match(/<lastmod>2026-12-26<\/lastmod>/g).length, 2);
});

test("robots.txt allows crawling and names the sitemap only when public", () => {
  assert.equal(buildRobots("https://florigen.ai", false), "User-agent: *\nDisallow: /\n");
  const open = buildRobots("https://florigen.ai", true);
  assert.match(open, /Allow: \//);
  assert.match(open, /Sitemap: https:\/\/florigen.ai\/sitemap.xml/);
});
