#!/usr/bin/env bash
# 사이트를 빌드해 gh-pages 브랜치로 배포합니다.
# GitHub Pages 소스: gh-pages / (root)
#
# 사용법:  ./scripts/deploy.sh
set -euo pipefail

cd "$(dirname "$0")/.."

REPO_URL="https://github.com/tartelettie/tartelettie.github.io.git"
AUTHOR_NAME="KimHuiSu"
AUTHOR_EMAIL="tartelettie@users.noreply.github.com"

echo "▸ 빌드"
npm run build

echo "▸ gh-pages 준비"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
cp -r dist/. "$TMP/"
# Jekyll 처리를 건너뛰어야 _astro/ 아래 CSS가 그대로 서빙됩니다.
touch "$TMP/.nojekyll"

cd "$TMP"
git init -q -b gh-pages
git -c user.name="$AUTHOR_NAME" -c user.email="$AUTHOR_EMAIL" \
  -c commit.gpgsign=false \
  add -A
git -c user.name="$AUTHOR_NAME" -c user.email="$AUTHOR_EMAIL" \
  -c commit.gpgsign=false \
  commit -q -m "deploy: $(date '+%Y-%m-%d %H:%M')"

echo "▸ 푸시"
git push --force "$REPO_URL" gh-pages:gh-pages

echo "✓ 배포 완료 — 1분 뒤 https://tartelettie.github.io 에 반영됩니다."
