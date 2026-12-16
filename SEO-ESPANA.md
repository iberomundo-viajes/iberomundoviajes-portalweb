# SEO España — Iberomundo Viajes

Rama: `seo-iberomundo-espana-optimizacion` · Fecha: 2026-12-16 · Sin merge: revisar en PR antes de publicar.

## Fase 1 — Técnica e indexación (implementada)
- `lang="es-ES"` en portada, Colombia, Ecuador, Perú, Bolivia y vuelos a plazos.
- `hreflang="x-default"` junto a `hreflang="es-ES"` en las páginas de destino y plazos (la portada ya lo tenía).
- Canonical y robots ya correctos; sin cambios.
- `sitemap.xml`: `lastmod` actualizado a 2026-12-16 en las 6 URLs.
- `robots.txt` ya permite todo y declara el sitemap; sin cambios.

## Fase 2 — On-page y social (implementada)
- `og:image:alt` y `twitter:image:alt` en Colombia, Ecuador, Perú, Bolivia y plazos; `twitter:image:alt` en portada.
- Títulos y descripciones ya orientados a España («desde España», «a plazos», maleta); se mantienen para no perder posicionamiento.

## Fase 3 — Datos estructurados (implementada)
- Nodo `TravelAgency` con `@id` `https://www.iberomundoviajes.com/#agency` (el mismo de la portada) en el `@graph` de Colombia, Ecuador, Perú, Bolivia y plazos: teléfono +34 697 79 78 58, `areaServed` España, dirección de Madrid y horario lunes a domingo 10:00–23:00.
- Se mantienen `BreadcrumbList` y `FAQPage` existentes.

## Fase 4 — Enlazado interno (implementada)
- Sección «Otros vuelos desde España a plazos» antes del footer en Colombia, Ecuador, Perú y Bolivia, enlazando a los otros tres destinos y a `/vuelos-a-plazos-fliinow.html` con textos ancla descriptivos.

## Pendiente antes / después del merge
1. NAP: unificar dirección. El schema de portada usa «C. de los Reyes, 5, Oficina 8, Centro, 28015 Madrid» y los footers/FAQ usan «Calle Imagen 3, Puente de Vallecas, 28018 Madrid». Confirmar la correcta y aplicarla en web, schema y Google Business Profile.
2. Validar JSON-LD en Rich Results Test y Schema Markup Validator tras desplegar.
3. Search Console y Bing Webmaster: reenviar sitemap y solicitar indexación de las 6 URLs; revisar cobertura e hreflang.
4. Rendimiento: medir Core Web Vitals; valorar sustituir Tailwind CDN e imágenes de Unsplash por recursos propios optimizados (WebP/AVIF, width/height).
5. Contenido: páginas por ruta (Madrid–Cali, Madrid–Quito, Madrid–Guayaquil, Madrid–Lima, Madrid–Santa Cruz) si se quiere captar esas búsquedas sin canibalizar las de país.
6. Autoridad: reseñas reales, perfiles sociales enlazados con `sameAs` y enlaces locales de España.

## Verificación
- Revisar el diff del PR archivo a archivo.
- Tras el merge y despliegue: comprobar código fuente (es-ES, x-default, TravelAgency), sitemap y robots en vivo.
