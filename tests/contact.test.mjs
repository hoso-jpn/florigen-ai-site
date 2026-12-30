import assert from "node:assert/strict";
import test from "node:test";
import { contactLinks, emailDisplay, EMAIL_HINT } from "../src/lib/contact.mjs";

test("nothing is rendered when no contact is configured", () => {
  for (const value of [undefined, null, "", "   "]) {
    assert.deepEqual(contactLinks(value, value), []);
    assert.equal(emailDisplay(value), "");
  }
});

test("a valid email is shown only in its [at] form, without a link", () => {
  assert.equal(emailDisplay(" someone@example.org "), "someone [at] example.org");
  assert.deepEqual(contactLinks(emailDisplay("someone@example.org"), undefined), [
    { kind: "email", label: "someone [at] example.org", hint: EMAIL_HINT },
  ]);
});

test("a raw address passed as the display value is not shown", () => {
  assert.deepEqual(contactLinks("someone@example.org", undefined), []);
});

test("invalid or unsafe email values are ignored", () => {
  for (const value of ["someone", "someone@", "@example.org", "a b@example.org", "someone@example", "x@example.org?cc=y@example.org", "javascript:alert(1)", "<a@example.org>"]) {
    assert.equal(emailDisplay(value), "", value);
  }
});

test("only https contact pages without credentials are linked", () => {
  assert.deepEqual(contactLinks(undefined, "https://forms.example.org/contact"), [
    { kind: "link", href: "https://forms.example.org/contact", label: "お問い合わせフォーム" },
  ]);
  for (const value of ["http://forms.example.org/contact", "javascript:alert(1)", "/contact", "https://user:pass@example.org/", "not a url"]) {
    assert.deepEqual(contactLinks(undefined, value), [], value);
  }
});

test("email and contact page can be shown together", () => {
  assert.equal(contactLinks(emailDisplay("someone@example.org"), "https://forms.example.org/contact").length, 2);
});
