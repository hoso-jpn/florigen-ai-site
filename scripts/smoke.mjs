import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import { readdir, readFile } from "node:fs/promises";
import { createServer } from "node:net";
import nodePath from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const PUBLIC_DIST_DIR = ".next-public";
const CONTACT_FIXTURE = "smoke-contact@example.org";
const CONTACT_FORM_FIXTURE = "https://forms.gle/smokeTestForm";

function cleanEnv(extra) {
  const env = { ...process.env, NEXT_TELEMETRY_DISABLED: "1", ...extra };
  for (const key of ["SITE_PUBLIC", "NEXT_DIST_DIR", "SITE_USER", "SITE_PASSWORD", "SITE_PUBLIC_AT_BUILD", "CONTACT_EMAIL", "NEXT_PUBLIC_CONTACT_EMAIL", "NEXT_PUBLIC_CONTACT_URL", "NEXT_PUBLIC_GISCUS_CATEGORY", "NEXT_PUBLIC_GISCUS_CATEGORY_ID"]) {
    if (!(key in extra)) delete env[key];
  }
  return env;
}

async function withServer(credentials, check, extraEnv = {}) {
  const socket = createServer();
  socket.listen(0, "127.0.0.1");
  await once(socket, "listening");
  const port = socket.address().port;
  await new Promise((resolve) => socket.close(resolve));
  const child = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(port)], {
    env: cleanEnv({ SITE_USER: credentials.user, SITE_PASSWORD: credentials.password, ...extraEnv }),
    stdio: ["ignore", "pipe", "pipe"],
  });
  const closed = once(child, "close");
  let logs = "";
  child.stdout.on("data", (data) => { logs += data; });
  child.stderr.on("data", (data) => { logs += data; });
  const base = `http://127.0.0.1:${port}`;
  const request = (path, authorization) => fetch(`${base}${path}`, {
    headers: authorization ? { authorization } : {},
    signal: AbortSignal.timeout(5000),
    redirect: "manual",
  });

  try {
    let ready = false;
    for (let i = 0; i < 100; i++) {
      if (child.exitCode !== null) throw new Error(`Next.js exited: ${logs}`);
      try { await request("/"); ready = true; break; } catch { await delay(200); }
    }
    assert.ok(ready, `Next.js did not start: ${logs}`);
    await check(request);
  } finally {
    child.kill("SIGTERM");
    const force = setTimeout(() => child.kill("SIGKILL"), 5000);
    try { await closed; } finally { clearTimeout(force); }
  }
}

const user = "smoke-reader";
const password = `test:${randomUUID()}`;
const authorization = `Basic ${Buffer.from(`${user}:${password}`).toString("base64")}`;

await withServer({ user, password }, async (request) => {
  for (const path of ["/", "/roadmap", "/api/unknown", "/favicon.ico-private", "/_next/static-private", "/_next/image-private", "/florigen-app-icon.svg"]) {
    const response = await request(path);
    assert.equal(response.status, 401, path);
    assert.match(response.headers.get("www-authenticate"), /^Basic /);
    assert.match(response.headers.get("cache-control"), /no-store/);
  }
  for (const bad of [authorization.replace("Basic", "Bearer"), `Basic ${Buffer.from(`${user}:${password}:extra`).toString("base64")}`, "Basic !!!"]) {
    assert.equal((await request("/", bad)).status, 401);
  }
  for (const path of ["/", "/roadmap"]) {
    const response = await request(path, authorization);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get("x-robots-tag"), /noindex/);
    assert.match(response.headers.get("cache-control"), /no-store/);
    const html = await response.text();
    assert.match(html, /<html[^>]+lang="ja"/);
    assert.match(html, /id="main-content"/);
    assert.match(html, /<nav[^>]+aria-label="メインナビゲーション"/);
    // The menu stays in English and links to the blog.
    assert.ok(html.includes('href="https://blog.florigen.ai/" target="_blank" rel="noreferrer">Blog</a>'));
    assert.ok(html.includes(">Status</a>"));
    assert.ok(html.includes(`href="https://florigen.ai${path}"`));
    assert.match(html, /生育観測/);
    if (path === "/") assert.match(html, /育種ゲノムデータを解析の前に点検する診断/);
    // Without a form there is nothing to consult through: only the code link shows in the hero.
    if (path === "/") {
      assert.ok(!html.includes("共同研究・技術検証を相談する"));
      assert.ok(html.includes("公開している研究コードを見る"));
    }
    // No contact settings in CI: the contact section and its nav link must not render.
    assert.doesNotMatch(html, /id="contact"|href="#contact"|mailto:/);
    // No giscus settings in CI: no comment section and no third-party script.
    assert.doesNotMatch(html, /id="comments"|giscus\.app/);
    assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
    assert.match(html, /<meta property="og:image" content="https:\/\/florigen.ai\/og-image.png"/);
  }
  for (const removed of ["/api/hello", "/next.svg", "/vercel.svg"]) {
    assert.equal((await request(removed, authorization)).status, 404, removed);
  }
  assert.equal((await request("/favicon.ico")).status, 200);
  assert.equal((await request("/florigen-app-icon.svg", authorization)).status, 200);
});

await withServer({ user: "", password: "" }, async (request) => {
  assert.equal((await request("/", authorization)).status, 401);
});

// The switch is fixed at build time: setting it only at runtime must not open a private build.
await withServer({ user, password }, async (request) => {
  for (const path of ["/", "/sitemap.xml", "/robots.txt", "/og-image.png"]) {
    assert.equal((await request(path)).status, 401, path);
  }
}, { SITE_PUBLIC: "true", SITE_PUBLIC_AT_BUILD: "true" });

// Public variant: build with SITE_PUBLIC=true into a separate directory.
const build = spawn(process.execPath, ["node_modules/next/dist/bin/next", "build"], {
  env: cleanEnv({ SITE_PUBLIC: "true", NEXT_DIST_DIR: PUBLIC_DIST_DIR, CONTACT_EMAIL: CONTACT_FIXTURE, NEXT_PUBLIC_CONTACT_EMAIL: CONTACT_FIXTURE, NEXT_PUBLIC_CONTACT_URL: CONTACT_FORM_FIXTURE, NEXT_PUBLIC_GISCUS_CATEGORY: "Q&A", NEXT_PUBLIC_GISCUS_CATEGORY_ID: "DIC_kwDOsmokeTest" }),
  stdio: ["ignore", "pipe", "pipe"],
});
let buildLogs = "";
build.stdout.on("data", (data) => { buildLogs += data; });
build.stderr.on("data", (data) => { buildLogs += data; });
const [buildCode] = await once(build, "close");
assert.equal(buildCode, 0, `Public build failed: ${buildLogs}`);

await withServer({ user: "", password: "" }, async (request) => {
  for (const path of ["/", "/roadmap"]) {
    const response = await request(path);
    assert.equal(response.status, 200, path);
    assert.equal(response.headers.get("www-authenticate"), null, path);
    assert.doesNotMatch(response.headers.get("x-robots-tag") ?? "", /noindex/, path);
    const html = await response.text();
    assert.doesNotMatch(html, /noindex/, path);
    assert.ok(html.includes(`href="https://florigen.ai${path}"`), path);
    assert.match(html, /<meta property="og:image" content="https:\/\/florigen.ai\/og-image.png"/);
    assert.match(html, /<meta name="twitter:card" content="summary_large_image"/);
    // Only the contact form is linked; a leftover email setting shows nothing.
    assert.ok(html.includes(`href="${CONTACT_FORM_FIXTURE}"`), path);
    assert.ok(html.includes("お問い合わせフォーム"), path);
    assert.ok(html.includes("未公開のデータ、個人情報、秘密情報は書かないでください。"), path);
    assert.doesNotMatch(html, /mailto:|\[at\]|smoke-contact/, path);
    // The comment section, with its public-only notice, is on the top page only.
    if (path === "/") {
      // The hero's main button leads to the collaboration topics, just above the form.
      assert.ok(html.includes('href="#collaboration"'));
      // The broader theme: four research projects side by side, and research highlights in ABOUT.
      for (const name of ["小豆の生育観測", "夜間の形質評価", "遺伝子型と環境の相互作用の解明", "育種ゲノムデータの点検と解析"]) assert.ok(html.includes(name), name);
      assert.ok(html.includes("主な研究実績"));
      assert.ok(html.includes("現在は、情報交換と、公開データ・公開コードを使う技術検証のご相談を受けています。有償の業務はまだ受け付けていません。"));
      assert.ok(html.includes("所属先の業務とは別の、個人の活動です。"));
      assert.ok(!html.includes("FIRST GOAL"));
      // The collaboration section opens the form itself, in a new tab.
      assert.match(html, /ご相談は<a href="https:\/\/forms\.gle\/smokeTestForm"[^>]*target="_blank"/);
      assert.ok(html.includes("共同研究・技術検証を相談する"));
      assert.match(html, /id="about"[\s\S]*id="collaboration"[\s\S]*id="contact"/);
      assert.match(html, /id="comments"/);
      assert.ok(html.includes("書いた内容は誰でも読めます。"));
      assert.ok(html.includes("非公開のご相談はお問い合わせフォームからお願いします。"));
      assert.ok(!html.includes("メールでお願いします"));
      assert.ok(html.includes("https://github.com/hoso-jpn/florigen-ai-site/discussions"));
    } else {
      assert.doesNotMatch(html, /id="comments"/, path);
    }
  }
  const sitemap = await request("/sitemap.xml");
  assert.equal(sitemap.status, 200);
  assert.match(sitemap.headers.get("content-type"), /xml/);
  const xml = await sitemap.text();
  assert.ok(xml.includes("<loc>https://florigen.ai/</loc>"));
  assert.ok(xml.includes("<loc>https://florigen.ai/roadmap</loc>"));
  const robots = await request("/robots.txt");
  assert.equal(robots.status, 200);
  assert.match(await robots.text(), /Sitemap: https:\/\/florigen.ai\/sitemap.xml/);
  const image = await request("/og-image.png");
  assert.equal(image.status, 200);
  assert.equal(image.headers.get("content-type"), "image/png");
}, { NEXT_DIST_DIR: PUBLIC_DIST_DIR });

// The address must not appear anywhere in the public build output (HTML, JS, page data, manifests).
const leaks = [];
async function scan(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = nodePath.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "cache") await scan(full);
    } else if ((await readFile(full)).includes(CONTACT_FIXTURE)) {
      leaks.push(full);
    }
  }
}
await scan(PUBLIC_DIST_DIR);
assert.deepEqual(leaks, [], "contact address leaked into the build output");

console.log("Production smoke passed: routes, auth, metadata, assets, missing configuration and the public build.");
