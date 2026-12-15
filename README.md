# Gulf Coast Villa — 3D model / 墨西哥灣海景別墅 — 3D 模型

Created 2026-12-15 by Heidi Wang. License: CC BY-NC 4.0 (see LICENSE).

A browser-based, interactive 3D model of a Florida-modern beach villa: two floors with a big cantilevered canopy slab, glass walls toward the Gulf, a rooftop lounge with a pergola and hot tub, an infinity pool, palms, and an animated ocean.

Blueprints (generated from the same 3D model data): A-001 site plan, A-101 ground floor plan, A-102 upper floor plan, A-103 roof plan, A-201 south elevation, A-301 section A–A, with grid lines, dimensions in metres and feet-inches, level marks and a title block. A-601 materials schedule: 12 Florida-appropriate materials with rough quantities measured from the model; tap one to see it light up in 3D. A "Blueprint 3D" view shows the model as glowing line drawing. Concept design only, not for construction.

藍圖（由同一份 3D 模型資料產生）：配置圖、一樓／二樓／屋頂平面圖、南向立面圖、A–A 剖面圖，含軸線、公尺與英尺尺寸、高程標示與圖框。A-601 材料表：12 種適合佛州的材料與從模型粗估的數量，點一下就會在 3D 中亮起來。僅為概念設計，不可用於施工。

Controls: orbit / zoom · views (Exterior, Roof off, Ground floor, Exploded) · time-of-day slider with Sunrise / Noon / Sunset / Night presets (the sun sets over the water; the house lights up at night) · Cinematic camera · room labels.

- `src/template.html`: one source with both languages
- `src/drawings.js`: blueprint sheets, materials schedule and Blueprint 3D (inlined at build)
- `dist/gulf-coast-villa-en.html` and `dist/gulf-coast-villa-zh-Hant.html`: built pages (English / Traditional Chinese)

Build: run `./build.sh` (inlines `src/drawings.js` and writes both languages).

Credits: three.js (MIT), by mrdoob and contributors.

## Live
- English: https://hw0006.github.io/gulf-coast-villa-3d/
- 繁體中文: https://hw0006.github.io/gulf-coast-villa-3d/zh-Hant.html
