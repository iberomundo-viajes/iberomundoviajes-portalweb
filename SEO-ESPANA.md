# SEO España — Iberomundo Viajes

Rama: `seo-iberomundo-espana-optimizacion` · Fecha: 2026-12-16 · Sin merge: revisar en PR #1 antes de publicar.

## Dirección unificada (NAP)
- Dirección única: **Calle Imagen 3, Puente de Vallecas, 28018 Madrid**.
- Aplicada en schema `TravelAgency` de Colombia, Ecuador, Perú, Bolivia, vuelos a plazos y páginas de rutas. La portada ya la usaba.

## Fase 1 — Técnica e indexación (implementada)
- `lang="es-ES"` y `hreflang="x-default"` en las páginas principales y de rutas.
- Canonical y robots correctos; `robots.txt` declara el sitemap.
- `sitemap.xml`: 13 URLs (6 principales + 7 rutas), `lastmod` 2026-12-16.

## Fase 2 — On-page y social (implementada)
- `og:image:alt` y `twitter:image:alt` en destino, plazos y rutas.
- Títulos y descripciones orientados a España, ruta y pago a plazos.

## Fase 3 — Datos estructurados (implementada)
- `TravelAgency` con `@id` `#agency`, dirección Imagen 3, teléfono +34 697 79 78 58, `areaServed` España y horario 10:00–23:00.
- `BreadcrumbList` y `FAQPage` en destino y rutas.

## Fase 4 — Enlazado interno (implementada)
- «Otros vuelos desde España a plazos» en Colombia, Ecuador, Perú y Bolivia.
- Cada ruta enlaza a su país, a las demás rutas —incluidas Bogotá y Medellín— y a vuelos a plazos. Colombia enlaza a Bogotá, Medellín y Cali.

## Fase 5 — Páginas de rutas, simulador, WhatsApp y móvil (implementada)
- Nuevas páginas: `vuelos-madrid-bogota.html`, `vuelos-madrid-medellin.html`, `vuelos-madrid-cali.html`, `vuelos-madrid-quito.html`, `vuelos-madrid-guayaquil.html`, `vuelos-madrid-lima.html` y `vuelos-madrid-santa-cruz.html`.
- Cada ruta incluye hero, simulador de cuota **sin recargo** con desglose mes a mes —cuota, pagado y pendiente; el total coincide con el precio— (precio y 3/6/9/12 meses, mismo criterio que la página de plazos) y **plan directo Iberomundo** con fecha de salida y calendario mes a mes cuyo último pago queda 45 días antes de la salida, con aviso si el primer pago ya venció, FAQ, enlazado interno y footer con Imagen 3.
- WhatsApp con mensaje prellenado por ruta, desde el simulador sin recargo con precio, plazo y cuota, y desde el plan directo con salida, primer pago y último pago (45 días antes).
- Móvil: diseño responsive, botones a ancho completo y barra fija inferior de WhatsApp solo en móvil (`sm:hidden`), también en la página de plazos.

## Pendiente antes / después del merge
1. Validar JSON-LD en Rich Results Test y Schema Markup Validator con la preview o tras desplegar.
2. Search Console y Bing Webmaster: reenviar sitemap y solicitar indexación de las 13 URLs.
3. Core Web Vitals; valorar recursos propios optimizados frente a Tailwind CDN e imágenes de Unsplash.
4. Google Business Profile y reseñas con la misma dirección Imagen 3; añadir `sameAs` social verificado.

## Verificación
- Revisar diff y checks de la PR #1; probar preview en móvil y escritorio: simulador, botones WhatsApp y barra fija.
- Tras el merge: comprobar rutas, sitemap y robots en vivo.
