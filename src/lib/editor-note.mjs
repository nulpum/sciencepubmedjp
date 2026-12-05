// editor_note の先頭に付いた見出しを外す。
// 記事テンプレートは「📝 編集ノート」「📝 Editor's note」の見出しを別に出し、
// editor_note はそのまま <p> に入れる(markdown として描画しない)ため、
// 「**Editor's note:**」「# 編集ノート」などが先頭にあると、記号ごと見えてしまう。
// 記事テンプレート・日次生成(scripts/claude/generate-editor-note.ts)・
// 公開前チェック(scripts/check-content/)で同じ規則を使う。

const LABEL = String.raw`(?:Editor['’]s\s+note|編集ノート)`;
const BOLD = String.raw`(?:\*\*|__)`;
const LABEL_RE = new RegExp(
  String.raw`^\s*(?:` +
    // # 編集ノート / ## **Editor's note**:
    String.raw`#{1,6}\s*${BOLD}?${LABEL}${BOLD}?\s*[:：]?` +
    // **Editor's note:** / **Editor's Note**: / **Editor's Note**
    String.raw`|${BOLD}${LABEL}\s*(?:[:：]\s*${BOLD}|${BOLD}\s*[:：]?)` +
    // Editor's note: / 編集ノート:
    String.raw`|${LABEL}\s*[:：]` +
    String.raw`)\s*`,
  'i',
);

/**
 * @param {string | undefined | null} note
 * @returns {string}
 */
export function stripEditorNoteLabel(note) {
  if (!note) return '';
  return String(note).replace(LABEL_RE, '').trim();
}
