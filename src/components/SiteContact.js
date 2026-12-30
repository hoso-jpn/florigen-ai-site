import { CONTACT_LINKS } from "../lib/contact.mjs";
import styles from "./SiteContact.module.css";

export default function SiteContact() {
  if (CONTACT_LINKS.length === 0) return null;
  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-heading">
      <div className={styles.inner}>
        <div className={styles.label}>— CONTACT</div>
        <h2 id="contact-heading" className={styles.title}>お問い合わせ</h2>
        <p className={styles.desc}>研究内容・公開コード・技術検証についてのご連絡はこちらからお願いします。</p>
        <ul className={styles.links}>
          {CONTACT_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}>
                {link.label}{link.external ? " ↗" : ""}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
