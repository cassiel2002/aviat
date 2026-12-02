# Aviat — sitio web

Sitio de **Aviat, Centro Quirúrgico y de Medicina Ambulatoria** (Benjamín de la Vega 21, La Rioja).
Next.js 16 (App Router) + TypeScript + Tailwind CSS 4, exportado como sitio estático.

## Desarrollo

```bash
npm ci
npm run dev      # http://localhost:3000
npm run lint
npm run build    # genera el sitio estático en dist/
```

## Publicación

`npm run build` deja HTML/CSS/JS en `dist/`. Se sube el contenido de esa carpeta al hosting.

- Publicado en la raíz de un dominio (ej. `aviat2.riojadev.com.ar`): `npm run build`.
- Publicado en una subcarpeta (ej. `cassdev.com.ar/aviat`): `BASE_PATH=/aviat npm run build`.

## Dónde se edita el contenido

Todo el contenido (horarios, WhatsApp, áreas, especialidades, fotos, servicios) está en
`src/lib/config.ts`. Las fotos se sirven desde Cloudinary con optimización automática (`cld()`).

## Diseño

- Colores y tipografías del sitio publicado: azul `#1b4360`, verdes `#6b9a1f` / `#a8d44a` / `#557d17`,
  Montserrat (títulos) y Open Sans (texto), autoalojadas en `src/fonts/` (OFL-1.1).
- Animaciones simples y clásicas: fundidos y ascensos cortos al aparecer (`data-reveal` +
  `RevealObserver`), fundido entre páginas (View Transitions en `app/template.tsx`) y respuesta
  al toque en botones. Todo respeta `prefers-reduced-motion`.
