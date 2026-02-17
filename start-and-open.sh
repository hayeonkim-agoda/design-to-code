#!/bin/bash
cd "$(dirname "$0")"
# nvm 등이 있을 수 있으므로 로그인 셸 환경 로드
[[ -f ~/.zshrc ]] && source ~/.zshrc
[[ -s "$HOME/.nvm/nvm.sh" ]] && source "$HOME/.nvm/nvm.sh"
npm run dev
