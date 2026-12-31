case ${OSTYPE} in
  darwin*)
    # homebrew
    export HOMEBREW_CELLAR="/opt/homebrew/Cellar";
    export HOMEBREW_REPOSITORY="/opt/homebrew";
    export PATH="/opt/homebrew/bin:/opt/homebrew/sbin${PATH+:$PATH}";
    export MANPATH="/opt/homebrew/share/man${MANPATH+:$MANPATH}:";
    export INFOPATH="/opt/homebrew/share/info:${INFOPATH:-}";
    export HOMEBREW_FILE="~/dotfiles/Brewfile"
    export FPATH="$(brew --prefix)/share/zsh/site-functions:${FPATH}"
    ;;
  linux*)
    ;;
esac

if [ -f ~/.zshrc_local ]; then
  source ~/.zshrc_local
fi

fpath=(~/.zsh.d/ $fpath)

eval "$(sheldon source)"


# herdr-app(herdr-core)の端末もTERM_PROGRAM=ghosttyになるため、HC_TERMINAL_IDで除外する
if [[ "$TERM_PROGRAM" = "ghostty" && "$HERDR_ENV" != "1" && -z "$HC_TERMINAL_ID" ]]; then
  herdr
fi
