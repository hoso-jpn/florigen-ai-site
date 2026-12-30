# トップページのコメント欄（giscus）

トップページの問い合わせ欄の下に、GitHub Discussions を使うコメント欄を置く。公開の質問・コメント用で、非公開の相談はお問い合わせフォームで受ける。

## 表示する案内

> この欄は公開の質問・コメント用です。書いた内容は誰でも読めます。投稿にはGitHubアカウントが必要です。非公開のご相談はお問い合わせフォームからお願いします。

最後の1文は、`NEXT_PUBLIC_CONTACT_URL`（お問い合わせフォーム）が設定されているときだけ出す。

## 動作

- `NEXT_PUBLIC_GISCUS_CATEGORY` と `NEXT_PUBLIC_GISCUS_CATEGORY_ID` が両方そろったときだけ欄を出す。両方空なら何も出さない。片方だけ、またはIDが `DIC_` で始まらないときはビルドを止める。
- トップページのコメントは、すべて1つのDiscussion（`florigen.ai への質問・コメント`）に集める（`data-mapping="specific"`）。
- スクリプトはページの読み込みが終わってから読む（`lazyOnload`、iframeも `loading="lazy"`）。読み込みに失敗しても本文には影響せず、Discussionsへのリンクが残る。
- 止めるときは、2つの変数を消して再デプロイする。

## 外部に送られる情報

- 閲覧者のブラウザは `giscus.app` からスクリプトとiframeを読み込む。このとき、閲覧者のIPアドレスやブラウザの情報、ページのURLが giscus に届く。`data-emit-metadata="0"` で、ページ側へDiscussionの情報は返させない。
- コメントを書く人は、giscus のGitHub Appで自分のGitHubアカウントを使うことを許可する。書いた内容はリポジトリのDiscussionsに公開で保存される。
- サイトにはContent-Security-Policyのヘッダーを付けていないので、giscusの読み込みは止まらない。CSPを足すときは `script-src` と `frame-src` に `https://giscus.app` を加える。

## スパム・荒らし対策

- カテゴリは「Announcements」形式にする。新しいDiscussionを作れるのは管理者とgiscusだけになり、ほかの人はコメントと返信だけができる。
- 書き込みが荒れたときは、DiscussionをLockする、ユーザーをブロックする、リポジトリの Settings → Moderation options → Interaction limits で一時的に書き込みを制限する、のいずれかで対応する。
- 投稿にはGitHubアカウントが要るので、匿名のBot投稿は入らない。

## 初期設定（所有者が行う）

1. GitHubで `hoso-jpn/florigen-ai-site` の Settings → General → Features で **Discussions** にチェックを入れる。
2. Discussionsタブ → カテゴリの編集で、**Announcements** 形式のカテゴリを選ぶか作る（例：名前「Q&A」、形式 Announcement）。
3. https://github.com/apps/giscus で **Configure** を押し、`hoso-jpn/florigen-ai-site` へのアクセスを許可する（ブログ用にすでに入れていれば、リポジトリを足すだけ）。
4. https://giscus.app/ja の「リポジトリ」に `hoso-jpn/florigen-ai-site` と入れ、条件がすべて満たされたと出ることを確かめる。「Discussionのカテゴリ」で2.のカテゴリを選ぶ。
5. 下に出る設定コードの `data-category` と `data-category-id` の値を控える。
6. Vercel の Settings → Environment Variables で、Production（確認するならPreviewにも）に次の2つを足す。
   - `NEXT_PUBLIC_GISCUS_CATEGORY` = `data-category` の値
   - `NEXT_PUBLIC_GISCUS_CATEGORY_ID` = `data-category-id` の値（`DIC_` で始まる）
7. 再デプロイし、トップの「質問・コメント」で投稿とリアクションを試す。最初の投稿でgiscusが自動でDiscussionを作る。

`data-repo-id`（`R_kgDOTzMdQA`）はコードに入れてある。これはリポジトリの公開の識別子で、トークンではない。
