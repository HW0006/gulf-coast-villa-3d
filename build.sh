#!/bin/sh
set -e; cd "$(dirname "$0")"; mkdir -p dist
python3 - <<'P'
src = open("src/template.html").read().replace("/*__DRAWINGS__*/", open("src/drawings.js").read())
for lang, hl, title, out in [("en", "en", "Gulf Coast Villa — 3D Model", "gulf-coast-villa-en.html"),
                             ("zh", "zh-Hant", "墨西哥灣海景別墅 — 3D 模型", "gulf-coast-villa-zh-Hant.html")]:
    open("dist/" + out, "w").write(src.replace("__LANG__", lang, 1).replace("__HTMLLANG__", hl).replace("__TITLE__", title))
P
cp dist/gulf-coast-villa-en.html index.html; cp dist/gulf-coast-villa-zh-Hant.html zh-Hant.html
