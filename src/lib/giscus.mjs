// giscus (GitHub Discussions) comment section. Both settings are public identifiers,
// not secrets. Leave both empty to render nothing; a half-filled setup stops the build.
export const GISCUS_REPO = "hoso-jpn/florigen-ai-site";
// GitHub repository node_id (read 2026-12-30). Not the numeric repository ID.
export const GISCUS_REPO_ID = "R_kgDOTzMdQA";
// One discussion collects every comment on the top page.
export const GISCUS_TERM = "florigen.ai への質問・コメント";

export function resolveGiscusConfig(category, categoryId) {
  const name = typeof category === "string" ? category.trim() : "";
  const id = typeof categoryId === "string" ? categoryId.trim() : "";
  if (!name && !id) return null;
  if (!name || !/^DIC_[A-Za-z0-9_-]+$/.test(id)) {
    throw new Error("Set both NEXT_PUBLIC_GISCUS_CATEGORY and a valid NEXT_PUBLIC_GISCUS_CATEGORY_ID (DIC_...).");
  }
  return { repo: GISCUS_REPO, repoId: GISCUS_REPO_ID, category: name, categoryId: id, term: GISCUS_TERM };
}

const NOTICE = "この欄は公開の質問・コメント用です。書いた内容は誰でも読めます。投稿にはGitHubアカウントが必要です。";
const PRIVATE_NOTE = "非公開のご相談はお問い合わせフォームからお願いします。";

// The private-enquiry sentence appears only when the contact form is configured.
export function commentsNotice(hasContactForm) {
  return hasContactForm ? NOTICE + PRIVATE_NOTE : NOTICE;
}

// Direct references so Next.js inlines the build-time values.
export const GISCUS_CONFIG = resolveGiscusConfig(process.env.NEXT_PUBLIC_GISCUS_CATEGORY, process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID);
