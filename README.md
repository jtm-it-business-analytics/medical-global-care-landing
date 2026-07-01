# Medical Global Care — Landing Page

Centro de especialidades médicas y estética, Surco, Lima.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 (paleta de marca MGC via @theme)
- Framer Motion (animaciones cinematográficas)
- Fuentes: Playfair Display, Montserrat, Allura

## Desarrollo local

```bash
npm install
npm run dev
```

## Deploy a Vercel

1. Push este repo a GitHub
2. Importar en vercel.com → New Project → seleccionar el repo
3. Framework: Next.js (auto-detectado)
4. Sin variables de entorno requeridas para producción

## Assets pendientes

- [ ] `public/Logo_Medical_Global_Care.png` — logo oficial (a color, dorado sobre negro)
- [ ] Foto profesional de la Dra. Nieto (reemplazar placeholder en SobraDraNieto.tsx)
- [ ] Bio real de la Dra. Nieto (marcado con TODO en el código)
- [ ] OG image final: `npm run generate:og` (requiere el logo en public/)

## Generar OG image

```bash
npm run generate:og
```

Requiere `puppeteer` y el logo en `public/Logo_Medical_Global_Care.png`.

## Estructura de secciones

1. Hero — logo animado + slogan + CTA WhatsApp
2. Sobre la marca — descripción oficial
3. Especialidades — 5 servicios en grid
4. Por qué elegirnos — 3 pilares de marca
5. Sobre la Dra. Nieto — placeholder con TODO
6. Contacto — mapa + datos reales
7. CTA final — repetición del slogan
8. Footer

## Colores de marca

| Token | Hex | Uso |
|-------|-----|-----|
| mgc-black | #0D0D0D | Fondo base |
| mgc-gold | #D4AF6A | Color de marca |
| mgc-gold-deep | #9C7A3D | Degradados |
| mgc-cream | #F5EFE6 | Texto |
| mgc-sage | #8FA395 | Acento bienestar |

## Notas técnicas

Este proyecto usa Tailwind CSS v4. Los tokens de diseño se configuran
via `@theme` en `src/app/globals.css`. El archivo `tailwind.config.ts`
existe como referencia de los tokens de diseño pero no es cargado por Tailwind v4.

Las fuentes de Next.js (Playfair Display, Montserrat, Allura) usan las
variables CSS `--nf-playfair`, `--nf-montserrat` y `--nf-allura`
respectivamente, que son referenciadas desde el `@theme` de Tailwind.
