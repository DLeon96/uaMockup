# Traspaso a WordPress — Ciencia Abierta UA

Guía para llevar este diseño (proyecto React, que actúa como **especificación visual**) al sitio real
[cienciabierta.uantof.cl](https://cienciabierta.uantof.cl/).

## Diagnóstico del sitio actual

Detectado desde el HTML en vivo:

| Aspecto | Valor |
|---|---|
| Editor | **Gutenberg nativo** (bloques) — 651 clases `wp-block-*` |
| Tipo de tema | **Block theme / Full Site Editing** (`wp-site-blocks`, `template-part`, `global-styles`) |
| Tema activo | `semantica` |
| WordPress | 7.0 |
| Page builder | Ninguno (no hay Elementor, Divi, WPBakery) |
| ACF | Sin ACF Pro |
| Paleta del tema | slugs `base`, `base-2`, `accent`, `accent-2..5`, `contrast`, `contrast-2/3` |

## Por qué NO usamos ACF Flexible Content

ACF Flexible Content sirve para **temas a medida en PHP** y **requiere ACF Pro**. Este sitio es un
*block theme* editado con Gutenberg, donde el admin ya "arrastra y pega" secciones e imágenes. Meter ACF
ahí sería remar contra la corriente y añadir una dependencia de pago innecesaria.

## El camino correcto: Patrones de bloques + Estilos

Dos piezas, ambas nativas de WordPress y editables por un admin no técnico:

1. **Estilos globales (paleta)** — se define una vez la paleta azul institucional. Todos los bloques la usan.
2. **Patrones de bloques** — cada sección del diseño (hero, quiénes somos, FAIR, repositorios, etc.) se
   registra como un *patrón*. El admin lo inserta desde **+ → Patrones**, lo edita, lo reordena o lo borra.
   Es exactamente el flujo drag-and-drop que ya usan.

Lo que NO se traslada 1:1: efectos JS (partículas animadas, hover avanzados). Se sustituyen por imagen de
fondo estática o gradiente. El resto del diseño sí es reproducible con bloques nativos.

---

## Paso 1 — Aplicar la paleta azul institucional

**Sin código** (recomendado para el admin): `Apariencia → Editor → Estilos → Colores → Paleta`, y editar
los colores del tema con estos valores:

| Slug del tema | Color nuevo | Nombre | Uso |
|---|---|---|---|
| `accent` | `#0C5DC5` | Azul institucional UA | Botones, enlaces, acentos |
| `contrast` | `#03254C` | Azul navy UA | Títulos, texto fuerte |
| `accent-2` | `#185FA5` | Azul medio | Variantes |
| `accent-3` | `#4A8FE8` | Azul claro | Detalles |
| `accent-4` | `#E6F1FB` | Azul tint | Fondos suaves |
| `base` | `#FFFFFF` | Blanco | Fondo / texto sobre oscuro |
| `base-2` | `#F5F5F0` | Superficie | Fondos de sección |

**Con código** (child theme), equivalente en `theme.json`:

```json
{
  "version": 3,
  "settings": {
    "color": {
      "palette": [
        { "slug": "accent",   "color": "#0C5DC5", "name": "Azul institucional UA" },
        { "slug": "contrast", "color": "#03254C", "name": "Azul navy UA" },
        { "slug": "accent-2", "color": "#185FA5", "name": "Azul medio" },
        { "slug": "accent-3", "color": "#4A8FE8", "name": "Azul claro" },
        { "slug": "accent-4", "color": "#E6F1FB", "name": "Azul tint" },
        { "slug": "base",     "color": "#FFFFFF", "name": "Blanco" },
        { "slug": "base-2",   "color": "#F5F5F0", "name": "Superficie" }
      ]
    }
  }
}
```

---

## Paso 2 — Subir los assets a la Biblioteca de medios

Desde `src/imports/`: `UA_blanco.png`, `CienciaAbierta_blanco.png`, `campus_ua.jpg`, y `network_bg.svg`.

> **SVG:** WordPress bloquea SVG por defecto. Para `network_bg.svg` instalar el plugin **Safe SVG**, o
> exportarlo a PNG (1600×400). Si no, usar un gradiente azul plano como fondo del encabezado.

Tras subir cada uno, copiar su **URL** desde la Biblioteca de medios para reemplazar los marcadores
`REEMPLAZAR_URL_*` de abajo.

---

## Paso 3 — Hero (listo para pegar)

En una página nueva: menú `⋮ → Editor de código`, pegar este bloque, volver a `Editor visual`. Queda
totalmente editable. Reemplazar `REEMPLAZAR_URL_CAMPUS` por la URL de `campus_ua.jpg`.

```html
<!-- wp:cover {"url":"REEMPLAZAR_URL_CAMPUS","dimRatio":60,"overlayColor":"contrast","isUserOverlayColor":true,"minHeight":480,"contentPosition":"center left","align":"full","style":{"spacing":{"padding":{"top":"84px","bottom":"84px","left":"24px","right":"24px"}}}} -->
<div class="wp-block-cover alignfull has-custom-content-position is-position-center-left" style="padding-top:84px;padding-right:24px;padding-bottom:84px;padding-left:24px;min-height:480px">
  <span aria-hidden="true" class="wp-block-cover__background has-contrast-background-color has-background-dim-60 has-background-dim"></span>
  <img class="wp-block-cover__image-background" alt="Campus Universidad de Antofagasta" src="REEMPLAZAR_URL_CAMPUS" data-object-fit="cover"/>
  <div class="wp-block-cover__inner-container">
    <!-- wp:heading {"level":1,"textColor":"base","fontSize":"xx-large"} -->
    <h1 class="wp-block-heading has-base-color has-text-color has-xx-large-font-size">Ciencia Abierta</h1>
    <!-- /wp:heading -->
    <!-- wp:paragraph {"textColor":"base","fontSize":"large"} -->
    <p class="has-base-color has-text-color has-large-font-size">Universidad de Antofagasta</p>
    <!-- /wp:paragraph -->
    <!-- wp:paragraph {"textColor":"base","style":{"layout":{"selfStretch":"fit"}}} -->
    <p class="has-base-color has-text-color">La Ciencia Abierta representa una nueva forma de entender, producir y compartir el conocimiento, de manera más transparente, colaborativa y accesible a toda la comunidad. En este espacio encontrarás información, recursos y herramientas orientadas a promover una cultura científica abierta, inclusiva y comprometida con el bienestar social.</p>
    <!-- /wp:paragraph -->
    <!-- wp:buttons -->
    <div class="wp-block-buttons">
      <!-- wp:button {"backgroundColor":"accent","textColor":"base"} -->
      <div class="wp-block-button"><a class="wp-block-button__link has-base-color has-accent-background-color has-text-color has-background wp-element-button">Explorar recursos</a></div>
      <!-- /wp:button -->
      <!-- wp:button {"className":"is-style-outline","textColor":"base"} -->
      <div class="wp-block-button is-style-outline"><a class="wp-block-button__link has-base-color has-text-color wp-element-button">¿Qué es ciencia abierta?</a></div>
      <!-- /wp:button -->
    </div>
    <!-- /wp:buttons -->
  </div>
</div>
<!-- /wp:cover -->
```

---

## Paso 4 — Mapa de secciones → bloques nativos

Cada sección del diseño se arma con bloques de núcleo. Esto es lo que se convierte en patrones:

| Sección (React) | Bloques de Gutenberg | Notas |
|---|---|---|
| Hero | Cover + Heading + Paragraph + Buttons | Ver Paso 3 |
| ¿Quiénes somos? | Columns (2) → izq. Heading+Paragraph+Quote+Buttons / der. Columns 2×2 de Group+Icono+Heading+Paragraph | Las 4 tarjetas = grupos con `accent-4` de fondo |
| Principios FAIR | Group (fondo `accent`) → Heading + Columns (4) de Group con borde superior de color | Acentos por columna |
| Repositorios | Columns (2) de Group (Media&Text o Group con icono) | Badge = bloque con fondo de color |
| Herramientas | Columns (3) de Group con icono + Heading + Paragraph + enlace | |
| Noticias | Columns (2fr/1fr): destacada (Cover/Media&Text) + lista (3 Group) | Ideal: bloque **Query Loop** sobre posts reales |
| Conoce tu investigador | Columns (2): texto+lista / grilla de tarjetas | Video = bloque Embed |
| Enlaces de interés | Columns (2×2) de Group enlazable | |
| Footer | Template Part del tema | Logos + columnas de enlaces |

Recomendado para **Noticias** e **Investigadores**: usar **Query Loop** para que se llenen solos desde
entradas/CPT, en vez de tarjetas estáticas. Así el admin solo crea posts.

---

## Paso 5 — Registrar como patrones (opcional, con acceso al tema)

Para que aparezcan en `+ → Patrones`, crear un child theme de `semantica` con archivos en `/patterns/`:

```php
<?php
/**
 * Title: Hero Ciencia Abierta
 * Slug: ua/hero
 * Categories: featured
 */
?>
<!-- aquí el markup del Paso 3 -->
```

Sin acceso al tema, el método del Paso 3 (pegar markup) funciona igual y no requiere despliegue.

---

## Cómo edita el admin después

- **Texto:** clic en cualquier bloque y escribir.
- **Imagen:** clic en la imagen → Reemplazar.
- **Quitar sección:** seleccionar el bloque contenedor → `⋮ → Eliminar`.
- **Reordenar:** arrastrar desde la **Vista de lista** (icono de líneas arriba a la izquierda).
- **Color:** panel derecho → Color, usando la paleta del Paso 1.
