# 記事の公開前チェック

2026-12-03 の全数監査で見つかった種類の誤りを、機械で見つけるためのスクリプト。

## 調べる内容

| 規則 | 内容 | 対象 |
|---|---|---|
| `bold` | 描画後に生の `**` が残っていないか | 本文(GFM で描画した表示テキスト)、表示される frontmatter、テンプレートの文字、dist の HTML |
| `ja-space` | 前後とも和文(かな・カナ・漢字・和文約物)の半角スペース | 本文、表示される frontmatter、テンプレート(文字・属性値・文字列リテラル)、dist の HTML |
| `id-missing` | PMID・arXiv ID・DOI が存在しない | frontmatter の `pmid`・`references`、全文中の `PMID 123`・`pubmed.ncbi.nlm.nih.gov/123`・`arXiv:…`・`arxiv.org/abs/…`・DOI |
| `id-mismatch` | リンクの文字と行き先が別の論文、`source_url` と `pmid` の不一致、`references` の `url` と `arxiv_id` の不一致 | 記事全体 |
| `title-mismatch`・`year-mismatch`・`journal-mismatch`(警告) | frontmatter の題名・年・雑誌名と取得した値が大きく違う | `references`、日次記事の `pmid` |

エラーが1件でもあれば終了コード1。警告だけなら0。

editor_note の先頭の見出し(「**Editor's note:**」「# 編集ノート」など)は、記事テンプレートが
`src/lib/editor-note.mjs` で外して表示するので、チェックも同じ関数で外してから調べる。日次生成も同じ関数で外して保存する。

### 和文スペースの除外と許可

- 見ない: `noindex_reason` などの表示されない欄、コード、`<script>`・`<style>` の中身、コメント
- 許可:
  - 「…」の中の区切りで、直後が検索の案内のもの(「女性 体内微生物群 生活習慣」で Amazon 検索)
  - 書名の巻数(サピエンス全史 上、第2巻)
  - 📚 で始まるアフィリエイトの書名部分(出版社の表記どおり)
  - 太字・斜体の記号の外側で、消すと強調が閉じなくなるスペース(`**…。** 高齢者`、`は **「…」**`)
- ダッシュ(―—)・矢印・※の前後と、英数字と和文の境界は対象外

### 論文番号の照会

- PubMed: eutils の esummary を `tool=content-audit` で200件ずつ。email は付けない。0.4秒おき(毎秒3回未満)
- arXiv: `export.arxiv.org/api/query?id_list=` を50件ずつ、3秒おき
- DOI: `api.crossref.org/works/<doi>`。無ければ `doi.org` への HEAD で登録の有無だけを見る
- 通信に失敗したときは「照会できなかった」としてエラーにする(通ったことにはしない)

## 使い方

```
npm run check:content                              # 全記事・全テンプレート(論文番号も全件)
npm run check:content -- --changed origin/main     # origin/main から変わったファイルだけ
npm run check:content -- --files-from list.txt     # 一覧のファイルだけ
npm run check:content -- src/content/ja/biology/x.md
npm run build && npm run check:content -- --dist-only   # ビルド後の HTML
```

`--no-ids` で論文番号の照会をしない。`--no-templates` でテンプレートを見ない。

## 組み込み先

- `.github/workflows/content-check.yml`: main への push と PR(変わったファイル)、週1回と手動実行(全件)。毎回ビルドして dist も確かめる。失敗は GitHub がメールで知らせる
- `.github/workflows/generate.yml`: 日次生成の直後に、新しく生成した記事だけを確かめる。失敗するとコミット・push をしない

## 既知の問題

`config.mjs` の `KNOWN_ISSUES` に、直す担当が別にいる本物の崩れを並べると、エラーではなく警告として件数だけ出す。
直したら項目を消すこと。全件の実行で見つからなくなった項目は、その旨を表示する。
導入時(2026-12-04)に見つかった8件はすべて直したので、今は空。
