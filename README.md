# Portafolio — Manuela Henao Duque

Portafolio personal de una página desarrollado con **Next.js + TypeScript + Tailwind CSS**. Presenta mi perfil como desarrolladora full stack y tres proyectos reales: Dovia, Globalance y un GitHub MCP Server.

## Stack

- **Framework:** Next.js 16 (App Router) + React
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS v4
- **Optimización de imágenes:** `next/image`
- **Imagen para redes (Open Graph):** generada con `next/og`
- **CI/CD:** GitHub Actions (build + lint en cada push)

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

Abre [http://localhost:3000](http://localhost:3000).

## Estructura

```
app/
  layout.tsx          # Molde raíz: metadata, fuentes, estilos globales
  page.tsx            # Página única que compone las secciones
  globals.css         # Tema de colores (paleta morada) y utilidades
  icon.svg            # Favicon
  opengraph-image.tsx # Imagen generada para compartir en redes
components/
  Nav.tsx             # Navegación sticky con anclas
  Hero.tsx            # Sección inicial con foto
  Projects.tsx        # Tarjetas de proyectos
  About.tsx           # Perfil y stack
  Contact.tsx         # Links de contacto con iconos oficiales
  Footer.tsx          # Pie de página
public/
  CV-Manuela-Henao.pdf
  foto-perfil.jpeg
```

## Contacto

- **Email:** manuelahenaod19@gmail.com
- **LinkedIn:** [linkedin.com/in/manuelahenaod](https://www.linkedin.com/in/manuelahenaod/)
- **GitHub:** [github.com/manuelahenaod](https://github.com/manuelahenaod)
