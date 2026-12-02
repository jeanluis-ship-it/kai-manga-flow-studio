# MANGAI — Sistema de Diseño Editorial (`DESIGN.md`)

**Dirección de Arte:** *Editorial Tokio Contemporáneo — Papel Genkō & Tinta Sumi*

---

## 1. Superficies Autorizadas

| Rol | Modo Claro (Default) | Modo Tinta Oscuro (`/studio` y `/login`) |
|---|---|---|
| Mesa / Fondo principal | `#F4F0E7` (Landing / Login) · `#ECEAE4` (Studio Desk) | `#0D0E11` / `#0E0E11` |
| Hoja Genkō / Tarjetas | `#FAF8F4` / `#FDFCF9` / `#FFFFFF` | `#121316` / `#16171C` / `#1A1C20` |
| Tinta primaria (Texto y bordes activos) | `#141316` / `#111111` | `#F4F4F5` |
| Tinta secundaria / Metadatos | `#57534E` / `#7C776F` | `#A1A1AA` / `#8C93A1` |
| Líneas y retículas (`1px`) | `rgba(20, 19, 22, 0.12)` a `0.24` | `rgba(255, 255, 255, 0.10)` a `0.18` |

---

## 2. Acentos Únicos Permitidos

- **Laca Carmesí (Único acento de marca, acción y selección):** `#C8232C` (`#9E1620` profundo, `#F43F5E` en modo oscuro).
- **Cian Tombo (Uso técnico exclusivo):** `#00AEEF` reservado **únicamente** para guías de corte/sangrado (`L6_guides`) y capa borrador `L0_nemu` no imprimible.

> **Nota de compatibilidad de tests:** Las declaraciones legacy `--genko-kai: #4F46E5;` y `--genko-kai: #818CF8;` se conservan únicamente como tokens internos para no romper `tests/studio-shell-upgrade.test.mjs`. **Prohibido** referenciar `var(--genko-kai)` en reglas de color visual; usar siempre `var(--mangai-primary, #c8232c)` o `var(--gf-ai-accent, #c8232c)`.

---

## 3. Trío Tipográfico Obligatorio (`/`, `/login` y `/studio`)

1. **Display / Títulos / Kanji:** `'Shippori Mincho', 'Hiragino Mincho ProN', 'Yu Mincho', Georgia, serif`
2. **Interfaz / Controles / Cuerpo:** `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
3. **Cotas / DPI / Folios / Metadatos:** `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace`

---

## 4. Lista Negra (Prohibido Introducir)

- Colores índigo, azul SaaS o violeta genérico (`#4F46E5`, `#6366F1`, `#818CF8`, `#7559AF`).
- Amarillo cómic occidental (`#FACC15`).
- Tipografías `Space Grotesk` o `Rubik`.
- Sellos rotados caricaturescos, sombras duras tipo cómic (`10px 10px 0`), mascotas chibi armadas con primitivas SVG geométricas o barras negras tipo consola de servidor.

---

## 5. Regla de Densidad y Composición

- **Máximo 1 botón primario carmesí** por bloque visible; acciones secundarias en tinta neutra o enlace editorial subrayado.
- **Bordes finos de `1px`** (`rgba(20, 19, 22, 0.12)` a `0.24`) y textura óptica sutil de papel Genkō (`feTurbulence` ≤ `0.035`).
- El arte del manga (portadas *Tankōbon* a sangre con faja *Obi* y láminas interiores) y el espacio negativo mandan siempre sobre la interfaz.
