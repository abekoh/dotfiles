# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## セットアップ

Apple Silicon Mac の初回セットアップと既存環境の移行手順は [README.md](README.md) を参照する。チェックアウトは ghq で管理し、`~/dotfiles` からリンクする。

ルートの `mise.toml` の `[bootstrap.packages]` に Homebrew パッケージを、`[dotfiles]` に設定の配置を定義する。設定の実体は `config/` に置き、`bin/` のコマンドは `~/.local/bin` にリンクする。XDG 対象の設定は `XDG_CONFIG_HOME` に配置する。Codex の TOML は共有キーを既存ファイルにマージする。

```sh
mise bootstrap --dry-run
mise bootstrap
```

### AstroNvim (Neovim) Configuration
The Neovim configuration is located in `config/astronvim/` and uses:
- Lazy.nvim as the plugin manager
- Plugin configurations in `lua/plugins/`
- Lock file: `lazy-lock.json`

### Zsh Configuration
Uses sheldon for plugin management:
```bash
# Regenerate sheldon plugins
sheldon lock

# Plugin config: config/zsh/sheldon.plugins.toml
# Main RC: config/zsh/.zshrc
# Sync config: config/zsh/sync.zsh (PATH setup, starship, etc.)
# Async config: config/zsh/async.zsh (deferred loading)
```

### Herdr Configuration
`config/herdr/config.toml` configures the terminal multiplexer. The Zsh startup script launches Herdr in Ghostty when the shell is outside a Herdr session and outside Herdr App.

## File Modification Guidelines

When editing configuration files:
- **Lua files** (astronvim): Follow the existing AstroNvim structure with separate plugin files in `lua/plugins/`
- **Shell config** (zsh): `sync.zsh` contains synchronously loaded config (PATH, etc.), `async.zsh` for deferred loading
- **Plugin management**: Use sheldon for zsh plugins, defined in `sheldon.plugins.toml`

## Environment Specifics

- Primary OS: macOS (darwin)
- Package manager: Homebrew
- Shell: Zsh with sheldon plugin manager
- Editor: Neovim via AstroNvim
- Terminal: Ghostty with Herdr
- Theme: Catppuccin Macchiato (consistent across tools)
