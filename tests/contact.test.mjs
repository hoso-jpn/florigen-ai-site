import assert from "node:assert/strict";
import test from "node:test";
import { contactLinks } from "../src/lib/contact.mjs";
import { commentsNotice } from "../src/lib/giscus.mjs";

const FORM = { kind: "link", label: "お問い合わせフォーム" };

test("nothing is rendered when no contact form is configured", () => {
  for (const value of [undefined, null, "", "   "]) {
    assert.deepEqual(contactLinks(value), []);
  }
});

test("Google Forms addresses are accepted", () => {
  for (const url of ["https://forms.gle/AbCdEf123", "https://docs.google.com/forms/d/e/1FAIpQLSexample/viewform"]) {
    assert.deepEqual(contactLinks(` ${url} `), [{ ...FORM, href: url }]);
  }
});

test("only https contact pages without credentials are linked", () => {
  for (const value of ["http://forms.example.org/contact", "javascript:alert(1)", "/contact", "https://user:pass@example.org/", "not a url", "mailto:someone@example.org"]) {
    assert.deepEqual(contactLinks(value), [], value);
  }
});

test("the comment notice points to the form only when the form exists", () => {
  assert.ok(commentsNotice(true).endsWith("非公開のご相談はお問い合わせフォームからお願いします。"));
  assert.ok(!commentsNotice(false).includes("非公開"));
  assert.ok(!commentsNotice(true).includes("メール"));
});
