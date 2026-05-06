# Happen Ventures Demo · Edgar Darío Arteaga

Página de portafolio de proyecto (showcase técnico) construida con React 19 + TypeScript + Vite.
Diseñada para ser ligera, accesible y desplegable en Vercel sin configuración adicional.

## Instalación

Requiere **Node.js >= 20**.

```bash
npm install
```

## Comandos

```bash
npm run dev        # Servidor de desarrollo (http://localhost:5173)
npm run build      # Build de producción → dist/
npm run preview    # Servir el build local para verificar
npm run typecheck  # Solo TypeScript, sin emitir
```

## Deploy en Vercel

El proyecto es 100% estático. En Vercel basta con:

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

No requiere variables de entorno.

## Documentación

Toda la documentación viva del proyecto vive en [`/docs`](./docs/index.md):

- [`docs/index.md`](./docs/index.md) — índice maestro
- [`docs/changelog_frontend.md`](./docs/changelog_frontend.md) — historial de cambios
- [`docs/architecture_decisions.md`](./docs/architecture_decisions.md) — decisiones técnicas
