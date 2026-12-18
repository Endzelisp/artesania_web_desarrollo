# Style Guide — Artesanía en Cerámica y Madera

Referencia visual mínima. Los valores exactos viven en el código: lee
`src/app/globals.css` (tokens `gres-*`, `.organic-card`, sombras) y
`src/app/layout.tsx` (fuentes) antes de crear estilos nuevos, y copia los
patrones de un componente existente como referencia.

## Identidad

- Editorial artesanal cálido, cerámica gres y madera. Sin estética SaaS/tech ni acentos neón.
- Copy visible, `aria-label`, validaciones y metadata 100% en español natural y cálido.
- Material restraint: los tonos tierra y la serif enmarcan la fotografía real sin competir con ella.

## Color y tipografía

- Proporción 60-30-10 con tokens `gres-*`: 60% neutro (`gres-bg`), 30% superficies (`gres-surface`, `gres-border`), 10% acentos (`gres-glaze`, `gres-cobalt`, `gres-heart`).
- Sin paletas genéricas (`slate-*`, `gray-*`) ni hex arbitrarios fuera de la paleta (excepto los dos degradados cálidos de los contenedores de imagen).
- Dos familias exactas: `font-serif` (Lora) para títulos, `font-sans` (Plus Jakarta Sans) para cuerpo/UI.

## Tarjetas de catálogo (`.organic-card`)

- Sin borde ni fondo en reposo; al `:hover`/`:focus-within` (solo dentro de `@media (hover: hover)`) aparecen `bg-gres-bg`, borde `gres-border` y `shadow-ceramic-hover`.
- Corazón y flechas del carrusel visibles solo con hover/foco en dispositivos con hover (siempre visibles en táctil; el corazón siempre si está guardada). En el modal, flechas siempre visibles.
- Foto de carta `aspect-square`; hero y modal `aspect-[4/3]`. Cero zoom (`scale`) de fotos al hover.

## Iconografía

- `lucide-react` para iconos de UI; SVG inline reservado solo para marca del header, sociales del footer e iconos de campos de formulario.

## Prohibiciones

- Cero ilustraciones SVG o placeholders ilustrados: solo fotos reales.
- Cero pill badges para metadatos (etiquetas en texto plano).
- Cero bordes de acento izquierdo (`border-l-4`).
- Cero CSS fuera de `src/app/globals.css`.
