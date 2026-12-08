# Plan de acción — Portafolio Manuela

Portafolio de una página con Next.js + Tailwind CSS, trabajado con **PRs cortos** (uno por sección).

## Setup (directo a main)

- [x] Scaffold Next.js + TypeScript + Tailwind
- [x] Commit inicial
- [ ] Push a GitHub (`manuelahenaod/portafolio-manuela`)

## PRs — uno por sección

| # | Rama | Contenido |
|---|------|-----------|
| 1 | `feature/layout-base` | `globals.css` (tema oscuro + colores), `layout.tsx` (metadata en español) y estructura de secciones vacías en `page.tsx` |
| 2 | `feature/nav-hero` | Navegación sticky con anclas + hero (badge de disponibilidad, título con gradiente, CTAs) |
| 3 | `feature/proyectos` | Sección de proyectos: 3 cards (Dovia, Globalance, GitHub MCP Server) con chips de stack y links |
| 4 | `feature/sobre-mi` | Sección "Sobre mí": perfil + stack agrupado (Frontend / Backend / Herramientas) |
| 5 | `feature/contacto-footer` | Sección de contacto (email, LinkedIn, GitHub, CV) + footer |
| 6 | `feature/responsive-seo` | Responsive móvil, metadata/SEO, favicon y README |

## Flujo por PR

1. `git checkout -b feature/<nombre>`
2. Cambio acotado + `git commit`
3. `git push -u origin feature/<nombre>`
4. Abrir el PR en GitHub (web) y mergear a `main`
5. `git checkout main && git pull` → siguiente PR

## Post-lanzamiento (opcional)

- Deploy en Vercel (`portafolio-manuela.vercel.app`)
- Reemplazar placeholders por links reales de demo/repo
