# LOVE COCTELERÍA — Web Oficial 2027

Web profesional para **LOVE COCTELERÍA** (*«Alma, pasión y una pizca de sabor»*), desarrollada con Next.js (App Router), React, TypeScript y Tailwind CSS.

## Páginas incluidas

- `/` — Inicio (Sevilla y Andalucía, propuesta diferencial, Mojito Bar, Carta de Cócteles, Selfie Cocktail Bar, cobertura geográfica y FAQ)
- `/mojito-bar` — Stand especializado con 4 variedades de mojitos
- `/carta-de-cocteles` — Experiencia de 5 propuestas personalizables, ronda de chupitos y cóctel premium de anfitriones
- `/contacto` — Teléfono, WhatsApp directo (`+34 632 985 492`) y formulario de solicitud de presupuesto con preparación transparente para WhatsApp

## Desarrollo local

```bash
npm install
npm run dev
```

## Publicación y conexión de dominio propio

1. Sube la carpeta `love-cocteleria-web` a un repositorio de GitHub (o importa el proyecto directamente en Vercel).
2. En **Vercel** (recomendado para Next.js), selecciona `love-cocteleria-web` como **Root Directory**.
3. La URL base de producción es `https://love-cocteleria-web.vercel.app`. Cuando conectes un dominio propio, configura la variable de entorno `NEXT_PUBLIC_SITE_URL` para que las URLs canónicas, Open Graph, los datos JSON-LD, `sitemap.xml` y `robots.txt` apunten al dominio definitivo.
4. En **Settings → Domains** de Vercel, añade tu dominio propio y actualiza los registros DNS (`A` / `CNAME`) en tu proveedor de dominio según indique Vercel.
5. Sustituye las imágenes provisionales siguiendo [`FOTOS_PROVISIONALES.md`](FOTOS_PROVISIONALES.md).
