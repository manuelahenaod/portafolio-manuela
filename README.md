# Portafolio — Manuela Henao Duque

Portafolio personal de una página desarrollado con **Next.js + TypeScript + Tailwind CSS**, **bilingüe (español / inglés)**. Presenta mi perfil como desarrolladora full stack y tres proyectos reales: Dovia, Globalance y un GitHub MCP Server.

## Stack

- **Framework:** Next.js 16 (App Router) + React
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS v4
- **Internacionalización (i18n):** rutas `/es` y `/en` con diccionarios JSON + detección de `Accept-Language`
- **Optimización de imágenes:** `next/image`
- **Imagen para redes (Open Graph):** generada con `next/og` (localizada por idioma)
- **CI/CD:** GitHub Actions (build + lint en cada push)

## Idiomas

- `/es` — versión en español (por defecto)
- `/en` — versión en inglés
- El sitio detecta el idioma del navegador en `/` y redirige al idioma correspondiente (`proxy.ts`)
- El selector **ES | EN** de la navegación cambia el idioma manteniendo la misma URL relativa

## Secciones

- **Hero** — presentación, ubicación (Medellín, Colombia), disponibilidad y CTAs
- **Proyectos** — Dovia (frontend), Globalance (backend) y GitHub MCP Server (IA), con links a demo y código
- **Sobre mí** — perfil y stack tecnológico agrupado
- **Contacto** — email, LinkedIn, GitHub y CV en PDF

## Correr localmente

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) (redirige a `/es` o `/en` según el idioma del navegador).

## Estructura

```
app/
  globals.css         # Tema de colores (paleta morada) y utilidades
  favicon.ico
  [lang]/             # Raíz por idioma (es | en)
    layout.tsx        # Molde raíz: metadata por idioma, fuentes, estilos
    page.tsx          # Página única que compone las secciones
    dictionaries.ts   # getDictionary / hasLocale (carga el JSON del idioma)
    dictionaries/     # (JSONs viven en /dictionaries)
    icon.svg          # Favicon
    opengraph-image.tsx # Imagen para compartir, localizada
dictionaries/
  es.json             # Todos los textos en español
  en.json             # Todos los textos en inglés
proxy.ts              # Redirige / → /es o /en según Accept-Language
components/
  Nav.tsx             # Navegación sticky con anclas y selector ES | EN
  Hero.tsx            # Sección inicial con foto
  Projects.tsx        # Tarjetas de proyectos
  About.tsx           # Perfil y stack
  Contact.tsx         # Links de contacto con iconos oficiales
  Footer.tsx          # Pie de página (textos desde el diccionario)
public/
  CV-Manuela-Henao.pdf
  foto-perfil.jpeg
```

## Contacto

- **Email:** manuelahenaod19@gmail.com
- **LinkedIn:** [linkedin.com/in/manuelahenaod](https://www.linkedin.com/in/manuelahenaod/)
- **GitHub:** [github.com/manuelahenaod](https://github.com/manuelahenaod)
