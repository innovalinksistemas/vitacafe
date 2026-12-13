# Vita Café

Sitio web de Vita Café (La Fortuna, Costa Rica), construido con [Astro](https://astro.build) y Tailwind CSS v4.

## Comandos

| Comando           | Acción                                   |
| ----------------- | ---------------------------------------- |
| `npm install`     | Instala dependencias                     |
| `npm run dev`     | Servidor local en `localhost:4321`       |
| `npm run build`   | Genera el sitio en `./dist/`             |
| `npm run preview` | Previsualiza el build                    |

## Estructura

```
src/
├── assets/                 Imágenes (optimizadas por astro:assets)
├── components/
│   ├── Header.astro        Navegación fija + menú móvil
│   ├── Footer.astro
│   ├── sections/           Secciones de la página (Hero, Cafeterias, Menu, Productos, Nosotros)
│   └── ui/                 Componentes reutilizables (SectionHeading)
├── data/                   Contenido editable: menú, productos, cafeterías, contacto
├── layouts/Layout.astro    <head>, SEO y estilos globales
├── lib/format.ts           Utilidades (formato de colones)
├── pages/index.astro
└── styles/global.css       Tokens de diseño (colores, tipografías) y botones
```

Para cambiar precios, productos, horarios o datos de contacto, edita los archivos de `src/data/`; no hace falta tocar el HTML.
