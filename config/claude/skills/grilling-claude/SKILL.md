---
name: grilling-claude
description: grilling スキルの Claude Code 向けラッパー。進め方は grilling と同じで、各ラウンドの質問をテキストではなく AskUserQuestion ツールで提示する。ユーザーが /grilling-claude と入力したとき、または「AskUserQuestion で grill して」などと依頼したときに使う。
---

`grilling` スキルの手順に従ってユーザーを問い詰める。違いは質問の出し方だけである。

## 手順

1. まず Skill ツールで `grilling` を読み込み、その指示（design tree、frontier、ラウンド制、事実はサブエージェントで調べる、終了条件）にすべて従う。
2. ただし、各ラウンドの質問は `grilling` が定めるテキスト書式（`❓ **Q1** ...` / `➡️ ...`）で出力しない。代わりに AskUserQuestion ツールで提示する。

## AskUserQuestion への変換規則

- 1 つの frontier の質問を、1 問ずつ AskUserQuestion の `questions` の 1 要素にする。
- `question`: 質問本文。前提となる調査結果や文脈が必要なら、本文に短く含める（ダイアログしか見えない場合があるため）。
- `header`: 質問タイトルを 12 文字以内に縮めたもの。
- `options`: 2〜4 個の選択肢。
  - 推奨回答を先頭に置き、ラベル末尾に ` (Recommended)` を付ける。
  - 各選択肢の `description` に、その選択の意味とトレードオフを書く。
  - 「その他」は自動で付くので選択肢に含めない。
  - 自由回答が本質的な質問でも、典型的な回答案を 2 個以上用意する。
- 複数選択が自然な質問は `multiSelect: true` にする。
- 1 回の呼び出しに入る質問は最大 4 問である。frontier が 5 問以上なら、同じラウンドの質問を 4 問ずつ複数回の呼び出しに分ける。分けた呼び出し同士に依存関係があってはならない。
- 回答に付いた notes も回答の一部として扱う。

回答を受け取ったら、`grilling` の手順どおり frontier を再計算し、次のラウンドを AskUserQuestion で出す。frontier が空になったら、合意した内容を要約して確認を取る。この確認も AskUserQuestion で行ってよい。
