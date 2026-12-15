# Gulf Coast Villa — 3D model / 墨西哥灣海景別墅 — 3D 模型

Created 2026-12-15 by Heidi Wang. License: CC BY-NC 4.0 (see LICENSE).

A browser-based, interactive 3D model of a Florida-modern beach villa: two floors with a big cantilevered canopy slab, glass walls toward the Gulf, a rooftop lounge with a pergola and hot tub, an infinity pool, palms, and an animated ocean.

Controls: orbit / zoom · views (Exterior, Roof off, Ground floor, Exploded) · time-of-day slider with Sunrise / Noon / Sunset / Night presets (the sun sets over the water; the house lights up at night) · Cinematic camera · room labels.

- `src/template.html`: one source with both languages
- `dist/gulf-coast-villa-en.html` and `dist/gulf-coast-villa-zh-Hant.html`: built pages (English / Traditional Chinese)

Build: `sed` replaces `__LANG__` (en / zh), `__HTMLLANG__` and `__TITLE__` in the template; see `build.sh`.

Credits: three.js (MIT), by mrdoob and contributors.

## Live
- English: https://hw0006.github.io/gulf-coast-villa-3d/
- 繁體中文: https://hw0006.github.io/gulf-coast-villa-3d/zh-Hant.html
