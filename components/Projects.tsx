type Project = {
  name: string;
  tag: string;
  emoji: string;
  thumb: string;
  description: string;
  stack: string[];
  links: { label: string; href: string }[];
};

const projects: Project[] = [
  {
    name: "Dovia",
    tag: "Frontend",
    emoji: "💼",
    thumb: "from-[#3b1d7a] to-[#6d28d9]",
    description:
      "Portal de empleo inclusivo para personas con discapacidad (Argentina y Colombia): app de candidato y backoffice de empresas con pipeline kanban.",
    stack: ["Next.js", "React", "TypeScript", "Playwright", "GitHub Actions"],
    links: [{ label: "▶ Demo", href: "https://www.doviahr.com/" }],
  },
  {
    name: "Globalance",
    tag: "Backend",
    emoji: "💳",
    thumb: "from-[#4c1d95] to-[#a21caf]",
    description:
      "Billetera multidivisa (ARS/USD/EUR) para freelancers. API REST con transacciones atómicas, idempotencia y validaciones para consistencia de saldos.",
    stack: ["Node.js", "Express", "PostgreSQL", "OpenAPI", "Vitest"],
    links: [
      { label: "▶ Demo", href: "https://frontend-globalance-six.vercel.app/" },
      {
        label: "⌘ Código",
        href: "https://github.com/Globallink-Studio/Backend-Globalance",
      },
    ],
  },
  {
    name: "GitHub MCP Server",
    tag: "IA",
    emoji: "🤖",
    thumb: "from-[#581c87] via-[#7c3aed] to-[#d946ef]",
    description:
      "Servidor que permite a agentes de IA consultar repositorios de GitHub en lenguaje natural: leer archivos, buscar código y listar issues y PRs.",
    stack: ["TypeScript", "MCP", "GitHub API", "Node.js"],
    links: [
      {
        label: "⌘ Código",
        href: "https://github.com/manuelahenaod/Github-MCP-Server",
      },
    ],
  },
];

export default function Projects() {
  return (
    <section id="proyectos" className="mx-auto max-w-5xl px-6 py-24">
      <p className="mb-2.5 text-sm font-semibold tracking-[0.14em] uppercase grad-text">
        Portafolio
      </p>
      <h2 className="mb-3 text-3xl font-bold tracking-tight">
        Proyectos destacados
      </h2>
      <p className="mb-11 max-w-xl text-muted">
        Tres proyectos donde hice de punta a punta: problemas reales, decisiones
        técnicas y código en producción.
      </p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.name}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-accent"
          >
            {/* Barra degradada superior al hacer hover */}
            <span
              aria-hidden
              className="grad-bg absolute inset-x-0 top-0 h-0.5 opacity-0 transition-opacity group-hover:opacity-100"
            />

            <div
              className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${project.thumb} text-5xl`}
            >
              <span aria-hidden>{project.emoji}</span>
              <span className="absolute top-3 left-3 rounded-full bg-black/50 px-2.5 py-1 text-[0.7rem] font-semibold tracking-wider text-white uppercase">
                {project.tag}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="mb-2 text-xl font-semibold">{project.name}</h3>
              <p className="mb-5 flex-1 text-sm text-muted">
                {project.description}
              </p>

              <div className="mb-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-chip px-2.5 py-1 text-xs text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 text-sm font-semibold">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="grad-text"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
