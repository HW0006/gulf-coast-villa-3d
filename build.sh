#!/bin/sh
set -e; cd "$(dirname "$0")"; mkdir -p dist
sed -e 's/__LANG__/en/; s/__HTMLLANG__/en/; s/__TITLE__/Gulf Coast Villa — 3D Model/' src/template.html > dist/gulf-coast-villa-en.html
sed -e 's/__LANG__/zh/; s/__HTMLLANG__/zh-Hant/; s/__TITLE__/墨西哥灣海景別墅 — 3D 模型/' src/template.html > dist/gulf-coast-villa-zh-Hant.html
cp dist/gulf-coast-villa-en.html index.html; cp dist/gulf-coast-villa-zh-Hant.html zh-Hant.html
