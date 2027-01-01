# dotfiles

abekoh's dotfiles

## 新しい Mac のセットアップ

対象は Apple Silicon Mac。Homebrew を用意し、mise 2026.12.23 以降と ghq をインストールする。

```sh
brew install mise ghq
export PATH="/opt/homebrew/bin:$PATH"
GHQ_ROOT="$HOME/src" ghq get https://github.com/abekoh/dotfiles.git
cd "$HOME/src/github.com/abekoh/dotfiles"
mise trust
mise bootstrap --dry-run
mise bootstrap
```

`mise trust` の前に `mise.toml` を確認する。bootstrap はパッケージを導入し、設定ファイルと `~/dotfiles` のリンクを作る。適用後は新しいターミナルを開く。

## 既存の Mac を移行する

`~/dotfiles` に実ディレクトリとしてチェックアウトがある場合は、そのディレクトリを ghq の管理場所に移す。以下はこのリポジトリの Git 設定と同じ `~/src` を使う手順。

```sh
cd "$HOME"
repo="$HOME/src/github.com/abekoh/dotfiles"
if [ -d "$HOME/dotfiles/.git" ] && [ ! -L "$HOME/dotfiles" ] &&
   [ ! -e "$repo" ] && [ ! -L "$repo" ]; then
  mkdir -p "$(dirname "$repo")" &&
    mv "$HOME/dotfiles" "$repo" &&
    ln -s "$repo" "$HOME/dotfiles"
fi
```

移動先にチェックアウトがある場合は、両方の `git status` とブランチを確認し、今後使うチェックアウトに変更を集約してからリンクを張る。別の場所に linked worktree がある場合は、移動後に新しいチェックアウトで `git worktree repair` を実行する。

移動先で mise を必要に応じて更新し、上の `mise trust` 以降を実行する。配置先の既存ファイルが競合したら、`mise bootstrap --dry-run` と `mise dot diff` で対象を確認する。残したい内容をリポジトリ側に取り込むか、対象ファイルを別の場所に退避してから再実行する。

## 設定の更新

ghq のチェックアウトで設定を編集する。新しい設定やパッケージを追加したら、`mise bootstrap --dry-run` で確認してから `mise bootstrap` を実行する。設定の配置だけを適用する場合は `mise bootstrap --only dotfiles` を使う。Claude と Codex の共有スキルは `config/claude/skills/` で更新し、新規スキルの配置先を `mise.toml` に追加する。

## Claude code

in global

```sh
claude mcp add --scope user context7 -- npx -y @upstash/context7-mcp
claude mcp add --scope user serena -- uvx --from git+https://github.com/oraios/serena serena start-mcp-server --context=claude-code --project-from-cwd
```

