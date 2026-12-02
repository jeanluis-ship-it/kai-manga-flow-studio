# MANGAI — Catálogo de Activos Visuales Integrados

Inventario verificado de los activos visuales de **MANGAI Creator Studio** alineados con `DESIGN.md` (*Editorial Tokio Contemporáneo — Papel Genkō `#F4F0E7`/`#FAF8F4`, Tinta Sumi `#141316`, Laca Carmesí `#C8232C` y Cian Tombo `#00AEEF` exclusivo para guías técnicas*).

---

## 1. Inventario de Nuevos Activos Generados y Compuestos

| # | Archivo Local | Dimensiones | Tamaño (bytes) | Slot de UI / Uso | Motor / Origen |
|---|---|---|---|---|---|
| 1 | `public/studio/settei/anacaona-turnaround.webp` | `900×1200` | `143,786` | `anacaona-vol1` · `@AnaCaona` (`referenceBase64` & `referenceViews.turnaround`) | `image-generator` → `sharp` (`fit: 'cover'`, WebP q86) |
| 2 | `public/studio/settei/anacaona-guanin-prop.webp` | `1024×1024` | `168,294` | `anacaona-vol1` · `@GuaninSolar` (`referenceBase64`) | `image-generator` → `sharp` (`fit: 'cover'`, WebP q86) |
| 3 | `public/studio/settei/huracan-velero-prop.webp` | `1200×900` | `181,538` | `huracan-vol2` · `@VeleroSolar` (`referenceBase64`) | `image-generator` → `sharp` (`fit: 'cover'`, WebP q86) |
| 4 | `public/studio/covers/anacaona-full-wrap.webp` | `1600×900` | `187,784` | `anacaona-vol1` · `cover.fullWrapBase64` (`wrapArt`) | `sharp` composición Tankōbon 16:9 (q88) |
| 5 | `public/studio/covers/anacaona-back-cover.webp` | `800×1200` | `74,070` | `anacaona-vol1` · `cover.backBase64` (`backArt`) | `sharp` composición contraportada + emblema Guanín (q88) |
| 6 | `public/studio/covers/huracan-full-wrap.webp` | `1600×900` | `173,426` | `huracan-vol2` · `cover.fullWrapBase64` (`wrapArt`) | `sharp` composición Tankōbon 16:9 (q88) |
| 7 | `public/landing/assets/flow-01-kai-nemu.webp` | `1280×720` | `141,350` | Landing `#arquitectura-flujo` · Tarjeta `01 · KAI SENSEI` | `sharp` díptico Genkō Nemu cian → Sumi (`sensei-ink-vol1/1..2.webp`) |
| 8 | `public/landing/assets/flow-02-settei-bible.webp` | `1280×720` | `103,630` | Landing `#arquitectura-flujo` · Tarjeta `02 · SETTEI HUB` | `sharp` lámina Settei (`anacaona-turnaround`, `anacaona-guanin-prop`, `huracan-velero-prop`) |
| 9 | `public/landing/assets/flow-03-koma-ink.webp` | `1280×720` | `257,306` | Landing `#arquitectura-flujo` · Tarjeta `03 · KOMA-WARI & L0–L6` | `sharp` tríptico Koma-wari (`anacaona-lluvia`, `akai-ronin-vol1/2`, `kuro-vol1/1`) |
| 10 | `public/landing/assets/flow-04-prepress-tankobon.webp` | `1280×720` | `99,782` | Landing `#arquitectura-flujo` · Tarjeta `04 · PRE-PRENSA` | `sharp` composición Tankōbon B6 + faja Obi `#C8232C` + marcas `#00AEEF` |
| 11 | `public/ui/login-atelier-plate.webp` | `960×1280` | `177,116` | `/login` · Columna editorial izquierda (`.ml-atelier-plate`) | `sharp` lámina vertical de mesa Genkō |
| 12 | `public/og-mangai-studio.png` | `1200×630` | `718,622` | Open Graph / Twitter Card (`index.html` y `app/layout.tsx`) | `sharp` composición editorial de colección |
| 13 | `public/og-mangai-studio.webp` | `1200×630` | `100,960` | Variante WebP de `og-mangai-studio` | `sharp` WebP (q88) |
| 14 | `app/icon.svg` | `64×64` (SVG) | `428` | App Router Icon (`app/icon.svg`) | SVG editorial Hanko (`#FAF8F4` / `#C8232C`) |
| 15 | `public/favicon.svg` | `64×64` (SVG) | `428` | Favicon público (`index.html` y `app/layout.tsx`) | SVG editorial Hanko (`#FAF8F4` / `#C8232C`) |
| 16 | `public/landing/assets/kai-sensei-kawaii.webp` | `512×512` | `42,722` | Avatar KAI Sensei en Landing (`#kai`) y Studio (`KaiCopilotDrawer`) | Canva (`MAHciUvL-uo`, `export-design`) → `sharp` WebP q90 |
| 17 | `public/landing/assets/kai-hanko-kawaii.webp` | `512×512` | `53,130` | Sello Hanko circular kawaii en cierre Landing (`#empezar`) | Canva (`MAHciUvL-uo`) + marco Hanko `sharp` WebP q90 |

### Diseños y Plantillas Activas en Canva (`canva_canva`)
- **Avatar KAI Sensei Kawaii (Canva AI):** [Open generated image](https://www.canva.com/M/MAHciUvL-uo?utm_source=OC-AZb1vOWcedZR&utm_campaign=agent_connector_create_image_asset_opened) (`DAHcidWPcWU` · [Editar en Canva](https://www.canva.com/d/4HF5fZGAwlXMuof))
- **Plantilla Manuscrito Canva B4 Pro (`2150×3035`):** `DAHciTfSPsg` · [Editar en Canva](https://www.canva.com/d/TuUkPXV6KyWcerS) · integrada en `PageEditor` y `ProjectManager`.
- **Plantilla Cubierta Tankōbon Full-Wrap (`1600×900`):** `DAHciTmkkko` · [Editar en Canva](https://www.canva.com/d/se1-EPHZA37Fk7I) · integrada en `CoverDesigner`.

---

## 2. Mapeo de Fichas Settei y Volúmenes en `lib/storage/seedProjects.ts`

Los 4 slots de Settei restantes (cuyos endpoints neuronales externos estuvieron inactivos durante la generación) y los 8 tomos dinámicos de `DYNAMIC_LANDING_METADATA` quedan mapeados a láminas `.webp` reales existentes en `public/landing/samples/<slug>/`, eliminando por completo los SVG heredados de las tarjetas activas (conservando únicamente `LEGACY_SVG_FALLBACK` para compatibilidad del test `studio-shell-upgrade.test.mjs`).

| Volumen / Entidad | Campo | Ruta WebP Activa |
|---|---|---|
| `anacaona-vol1` · `@SelvaQuisqueya` | `referenceBase64` | `/landing/samples/anacaona-vol1/2.webp` |
| `anacaona-vol1` · `@JuramentoAreito` | `referenceBase64` | `/landing/samples/anacaona-vol1/5.webp` |
| `anacaona-vol1` · Página 1 (`komas[0..3]`) | `inkRenderUrl` | `/landing/samples/anacaona-vol1/{1,2,5,6}.webp` |
| `huracan-vol2` · `cover` | `backArt` | `/landing/samples/huracan-vol2/8.webp` |
| `huracan-vol2` · `@CapitanaAlisio` | `referenceBase64` / `front` / `turnaround` | `/landing/samples/huracan-vol2/4.webp` · `7.webp` |
| `huracan-vol2` · `@ArchipielagoTormenta` | `referenceBase64` | `/landing/samples/huracan-vol2/3.webp` |
| `huracan-vol2` · Página 1 (`komas[0..4]`) | `inkRenderUrl` | `/landing/samples/huracan-vol2/{1,2,3,4,6}.webp` |
| `atlas-sketchbook` | `art` / `wrapArt` / `spreadArt` | `samples/atlas-sketchbook/{1,8,{1,2,5,6}}.webp` |
| `nox-signal-vol2` | `art` / `wrapArt` / `spreadArt` | `samples/nox-signal-vol2/{7,8,{1,2,5,6}}.webp` |
| `kuro-vol1` | `art` / `wrapArt` / `spreadArt` | `samples/kuro-vol1/{3,8,{1,2,5,6}}.webp` |
| `eclipse-vol1` | `art` / `wrapArt` / `spreadArt` | `samples/eclipse-vol1/{3,8,{1,2,5,6}}.webp` |
| `akai-ronin-vol1` | `art` / `wrapArt` / `spreadArt` | `samples/akai-ronin-vol1/{3,8,{1,2,5,6}}.webp` |
| `kaze-orbit-vol1` | `art` / `wrapArt` / `spreadArt` | `samples/kaze-orbit-vol1/{4,8,{1,2,5,6}}.webp` |
| `yokai-archive-vol1` | `art` / `wrapArt` / `spreadArt` | `samples/yokai-archive-vol1/{4,8,{1,2,5,6}}.webp` |
| `sensei-ink-vol1` | `art` / `wrapArt` / `spreadArt` | `samples/sensei-ink-vol1/{5,8,{1,2,5,6}}.webp` |

---

## 3. Nota Histórica — Sonda Canva MCP (`MAHciAHvev0`)

- **Recurso registrado:** [Open generated image](https://www.canva.com/M/MAHciAHvev0?utm_source=OC-AZb1vOWcedZR&utm_campaign=agent_connector_create_image_asset_opened)
- **Estado:** **No utilizado en producción.** Se descartó porque la generación inicial no cumplió el requerimiento SFW de vestimenta ceremonial taína para `@AnaCaona`, y posteriormente la cuenta de Canva alcanzó límite temporal de créditos (*cooldown*).

---

## 4. Backlog de Prompts Canva (Reemplazo Opcional 1:1 al Restablecer Créditos)

Prompts listos para pegar en Canva (`NO text/letters/watermarks`, paleta `DESIGN.md`):

- **`anacaona-full-wrap.webp` (`LANDSCAPE_16_9`, `1600×900`)**
  > Wide 16:9 Japanese manga paperback full wrap book cover illustration: right half dramatic low-angle portrait of Taino warrior queen wearing a woven ceremonial Taino tunic and patterned sash (SFW, fully clothed), crimson hibiscus flower behind left ear and golden solar Guanin medallion over chest, center dark sumi spine band, left half misty moonlit Caribbean rainforest with calm dark negative space at bottom-left, crisp sumi ink and cel shading, no text.
- **`anacaona-back-cover.webp` (`PORTRAIT_2_3`, `800×1200`)**
  > Vertical 2:3 manga paperback back cover illustration in deep sumi ink night rainforest canopy with subtle golden spiral Guanin medallion motif at top and calm dark negative space in lower half, no text, no barcode.
- **`anacaona-selva-loc.webp` (`LANDSCAPE_16_9`, `1280×720`)**
  > Dark seinen manga background plate of colossal Caribbean ceiba trees in Jaragua rainforest under oblique monsoon rain and moonlight, high-contrast G-pen hatching and sumi ink wash, no characters, no text.
- **`anacaona-areito-lore.webp` (`PORTRAIT_3_4`, `900×1200`)**
  > Atmospheric Japanese manga illustration of a moonlit Taino stone batey court lit by torches with luminous calligraphic smoke spirals rising into deep sumi ink night sky and subtle crimson accents, no text.
- **`huracan-alisio-settei.webp` (`PORTRAIT_3_4`, `900×1200`)**
  > Shonen manga character reference sheet of bold skyship captain Capitana Alisio, amber eyes, brass flight goggles on forehead, cobalt air-captain coat, flowing crimson scarf, wrist barometer compass, crisp ink lineart on warm Genko #FAF8F4 paper, no text.
- **`huracan-archipielago-loc.webp` (`LANDSCAPE_16_9`, `1280×720`)**
  > Epic Japanese manga environment illustration of floating tropical archipelago islands with waterfalls pouring into clouds surrounded by towering cumulonimbus storms and crimson lightning streaks, no text.
- **`akai-ronin-settei.webp` (`PORTRAIT_3_4`, `900×1200`)**
  > Seinen samurai character sheet of lone ronin Akai in torn dark haori unsheathing a crimson-lacquered katana amidst falling autumn leaves, bold black sumi brushwork and #C8232C crimson slash accent on warm Genko #FAF8F4 paper, no text.
- **`kuro-settei.webp` (`PORTRAIT_3_4`, `900×1200`)**
  > Monochrome gekiga character sheet of swordsman Kuro standing under heavy rain beside a stone lantern, stark black sumi ink shadows and classic screentone shading on warm Genko #FAF8F4 paper, no text.
- **`flow-04-prepress-tankobon.webp` (`LANDSCAPE_16_9`, `1280×720`)**
  > Minimalist overhead studio illustration of a printed Japanese B6 Tankobon manga paperback with a crimson lacquer Obi wrap band #C8232C resting on cream Genko paper #F4F0E7 with subtle cyan #00AEEF trim and bleed crop marks, no text.
- **`login-atelier-plate.webp` (`PORTRAIT_3_4`, `960×1280`)**
  > Quiet atmospheric vertical illustration of a Tokyo mangaka drafting desk in warm morning light, blank Genko paper, G-pen nib, sumi ink bottle, wooden ruler, and crimson hanko stamp (#F4F0E7, #141316, #C8232C), no text.
- **`og-mangai-studio.png` (`LANDSCAPE_16_9`, `1200×630`)**
  > Museum-grade editorial composition of an open Japanese manga Tankobon volume, expressive sumi brush calligraphy stroke with crimson lacquer accent, and a G-pen nib on textured cream Genko paper #F4F0E7, no text.
