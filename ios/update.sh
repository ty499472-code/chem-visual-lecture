#!/bin/bash
# 他スレの最新の教材(main)を取り込んで、同梱ファイルを作り直す。Mac のターミナルで: cd ~/Downloads/chem-visual-lecture/ios && ./update.sh
set -e
cd "$(dirname "$0")"
git checkout ios
git fetch origin
git merge --no-edit origin/main
git pull --ff-only origin ios || true
if [ ! -f .cache/package/dist/pdf-lib.min.js ]; then
  mkdir -p .cache && (cd .cache && npm pack pdf-lib@1.17.1 >/dev/null && tar xzf pdf-lib-1.17.1.tgz)
fi
python3 build_bundle.py .cache/package/dist/pdf-lib.min.js
echo "完了。Xcode で ■ を押してから ▶ を押し直してください。"
