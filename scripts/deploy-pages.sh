#!/usr/bin/env bash
# Builds the static site for GitHub Pages (served at /Gym) and pushes it to the gh-pages branch.
set -euo pipefail
cd "$(dirname "$0")/.."
STATIC_EXPORT=1 PAGES_BASE_PATH=/Gym npx next build
DEPLOY_DIR="$(mktemp -d)"
git fetch -q origin gh-pages
git worktree add -q "$DEPLOY_DIR" FETCH_HEAD
git -C "$DEPLOY_DIR" rm -rq --ignore-unmatch .
cp -r out/. "$DEPLOY_DIR"/
touch "$DEPLOY_DIR/.nojekyll"
git -C "$DEPLOY_DIR" add -A
git -C "$DEPLOY_DIR" commit -qm "Deploy $(git rev-parse --short HEAD)" || echo "Nothing to deploy"
git -C "$DEPLOY_DIR" push -q origin HEAD:gh-pages
git worktree remove --force "$DEPLOY_DIR"
echo "Deployed to https://shrupan15.github.io/Gym/"
