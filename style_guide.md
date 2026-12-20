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
- La carta NO es clicable en su totalidad. La imagen solo sirve para explorar la galería (nunca navega) y el único enlace al detalle (`/piezas/[slugAndId]`) es el título, con un icono `ArrowUpRight` decorativo (`aria-hidden`) a su derecha dentro del mismo `Link`. Un solo enlace por destino: nada de enlaces duplicados dentro de la carta.
- El color del título cambia solo cuando el propio enlace recibe hover o foco, no cuando se pasa el mouse por la carta.
- Orden del cuerpo: título, descripción breve (opcional, máx. 2 líneas), medidas (opcional) y precio. Sin etiquetas visibles: las `tags` son datos para filtros y búsqueda, y no se muestran en la carta.
- Corazón y flechas del carrusel visibles solo con hover/foco en dispositivos con hover (siempre visibles en táctil; el corazón siempre si está guardada). En la ficha de pieza, las flechas siempre visibles.
- Foto de carta `aspect-square`; hero y ficha de pieza `aspect-[4/3]`. Cero zoom (`scale`) de fotos al hover.

## Ficha de pieza (`/piezas/[slugAndId]`)

- Página propia, no modal. Galería a la izquierda (`aspect-[4/3]`); a la derecha, título (`h1`, serif), precio y, solo si existen, descripción y medidas; después el botón "Consultar por esta pieza". Enlace "Volver a las piezas" arriba.
- Los datos opcionales que faltan no se renderizan: sin "N/A" ni textos inventados en producción.

## Iconografía

- `lucide-react` para iconos de UI; SVG inline reservado solo para marca del header, sociales del footer e iconos de campos de formulario.
- Los iconos decorativos llevan `aria-hidden="true"`.

## Prohibiciones

- Cero ilustraciones SVG o placeholders ilustrados: solo fotos reales.
- Cero pill badges para metadatos (etiquetas en texto plano).
- Cero bordes de acento izquierdo (`border-l-4`).
- Cero CSS fuera de `src/app/globals.css`.
- Cero modales para la ficha de pieza: es una ruta propia.
- Cero enlaces duplicados al mismo destino dentro de una carta.