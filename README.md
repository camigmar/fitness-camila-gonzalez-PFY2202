# Fit Cami 💪

App de seguimiento de entrenamientos. Lo hice para el ramo **Desarrollo Frontend II (PFY2202)** de Duoc UC.

La app lista entrenamientos con su título, duración y categoría (cardio, fuerza o flexibilidad), y permite ver el detalle de cada uno: sus ejercicios, las repeticiones y las calorías quemadas.

- **Repositorio:** https://github.com/camigmar/fitness-camila-gonzalez-PFY2202

Los datos son de ejemplo. No hay un backend real: las respuestas las entrega MSW (Mock Service Worker), que corre en el navegador y también en las pruebas.

- **API REST** (`/api/entrenamientos` y `/api/entrenamientos/:id`): la lista y los datos de cada entrenamiento.
- **API GraphQL** (`/graphql`, query `GetDetalleEntrenamiento`): ejercicios, repeticiones y calorías.

## Tecnologías

- **React** y **Vite**
- **React Router**: rutas de las páginas
- **Tailwind CSS**: estilos
- **Apollo Client**: consultas GraphQL
- **MSW**: backend simulado (REST y GraphQL)
- **Jest** y **React Testing Library**: pruebas unitarias e integradas
- **Cypress**: pruebas E2E

## Cómo correrlo

Necesitas Node.js instalado. En la carpeta del proyecto:

```bash
npm install   # instala las dependencias
npm run dev   # servidor de desarrollo
```

La app usa la ruta base `/fitness-camila-gonzalez-PFY2202/` (está en `vite.config.js`), así que con `npm run dev` la dirección es:

```
http://localhost:5173/fitness-camila-gonzalez-PFY2202/
```

## Pruebas

```bash
npm test                # pruebas con Jest
npm run test:coverage   # Jest con el informe de cobertura
npm run e2e             # levanta el servidor y corre Cypress
npm run cypress:open    # abre Cypress (con npm run dev corriendo en otra terminal)
```

## Publicar

`npm run deploy` genera la carpeta `dist` y la sube a la rama `gh-pages` para publicarla con GitHub Pages.

---

Camila González — Desarrollo Frontend II (PFY2202), Duoc UC.
