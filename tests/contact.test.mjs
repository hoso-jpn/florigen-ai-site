import assert from "node:assert/strict";
import test from "node:test";
import { contactLinks } from "../src/lib/contact.mjs";

test("nothing is rendered when no contact is configured", () => {
  for (const value of [undefined, null, "", "   "]) {
    assert.deepEqual(contactLinks(value, value), []);
  }
});

test("a valid email becomes a mailto link", () => {
  assert.deepEqual(contactLinks(" someone@example.org ", undefined), [
    { href: "mailto:someone@example.org", label: "someone@example.org", external: false },
  ]);
});

test("invalid or unsafe email values are ignored", () => {
  for (const value of ["someone", "someone@", "@example.org", "a b@example.org", "someone@example", "x@example.org?cc=y@example.org", "javascript:alert(1)", "<a@example.org>"]) {
    assert.deepEqual(contactLinks(value, undefined), [], value);
  }
});

test("only https contact pages without credentials are linked", () => {
  assert.deepEqual(contactLinks(undefined, "https://forms.example.org/contact"), [
    { href: "https://forms.example.org/contact", label: "お問い合わせフォーム", external: true },
  ]);
  for (const value of ["http://forms.example.org/contact", "javascript:alert(1)", "/contact", "https://user:pass@example.org/", "not a url"]) {
    assert.deepEqual(contactLinks(undefined, value), [], value);
  }
});

test("email and contact page can be shown together", () => {
  assert.equal(contactLinks("someone@example.org", "https://forms.example.org/contact").length, 2);
});
