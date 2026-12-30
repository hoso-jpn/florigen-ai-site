import Script from "next/script";
import { HAS_CONTACT_FORM } from "../lib/contact.mjs";
import { commentsNotice, GISCUS_CONFIG } from "../lib/giscus.mjs";
import styles from "./SiteContact.module.css";


export default function SiteComments({ config = GISCUS_CONFIG, hasContactForm = HAS_CONTACT_FORM }) {
  if (!config) return null;
  return (
    <section id="comments" className={styles.contact} aria-labelledby="comments-heading">
      <div className={styles.inner}>
        <div className={styles.label}>— COMMENTS</div>
        <h2 id="comments-heading" className={styles.title}>質問・コメント</h2>
        <p className={styles.desc}>
          {commentsNotice(hasContactForm)}{" "}
          <a href={`https://github.com/${config.repo}/discussions`} className={styles.inlineLink}>
            GitHub Discussionsで見る
          </a>
        </p>
        <div className="giscus" />
        <Script
          src="https://giscus.app/client.js"
          strategy="lazyOnload"
          data-repo={config.repo}
          data-repo-id={config.repoId}
          data-category={config.category}
          data-category-id={config.categoryId}
          data-mapping="specific"
          data-term={config.term}
          data-strict="1"
          data-reactions-enabled="1"
          data-emit-metadata="0"
          data-input-position="top"
          data-theme="dark"
          data-lang="ja"
          data-loading="lazy"
          crossOrigin="anonymous"
        />
        <noscript>
          <p className={styles.desc}>コメント欄を表示するにはJavaScriptを有効にするか、上のGitHub Discussionsのリンクを開いてください。</p>
        </noscript>
      </div>
    </section>
  );
}
