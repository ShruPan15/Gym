#!/usr/bin/env bash
# Builds a static, path-relative preview of the site into ./preview
# (used to host design reviews on any static host / sub-path).
set -euo pipefail
cd "$(dirname "$0")/.."
STATIC_EXPORT=1 npx next build
mkdir -p preview
cp -r out/. preview/
sed -i 's#"/_next/#"./_next/#g; s#"/favicon.svg#"./favicon.svg#g' preview/*.html
sed -i 's#:"/_next/",#:"./_next/",#' preview/_next/static/chunks/turbopack-*.js
echo "Preview ready in ./preview"
