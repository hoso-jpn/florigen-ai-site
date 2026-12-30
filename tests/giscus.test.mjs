import assert from "node:assert/strict";
import test from "node:test";
import { resolveGiscusConfig, GISCUS_REPO, GISCUS_REPO_ID } from "../src/lib/giscus.mjs";

test("no comment section when neither setting is present", () => {
  for (const value of [undefined, null, "", "  "]) {
    assert.equal(resolveGiscusConfig(value, value), null);
  }
});

test("both settings give the full config for this repository", () => {
  assert.deepEqual(resolveGiscusConfig(" Q&A ", " DIC_kwDOabc123 "), {
    repo: GISCUS_REPO,
    repoId: GISCUS_REPO_ID,
    category: "Q&A",
    categoryId: "DIC_kwDOabc123",
    term: "florigen.ai への質問・コメント",
  });
});

test("a half-filled or invalid setup stops the build", () => {
  assert.throws(() => resolveGiscusConfig("Q&A", ""));
  assert.throws(() => resolveGiscusConfig("", "DIC_kwDOabc123"));
  assert.throws(() => resolveGiscusConfig("Q&A", "12345"));
  assert.throws(() => resolveGiscusConfig("Q&A", "DIC_<script>"));
});
