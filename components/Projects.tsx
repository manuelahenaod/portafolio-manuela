import type { Dictionary } from "@/app/[lang]/dictionaries";

type Visual = {
  emoji: string;
  thumb: string;
  stack: string[];
  links: { type: "demo" | "code"; href: string }[];
};

// Lo visual (emojis, degradados, stack, links) no cambia con el idioma
const visuals: Visual[] = [
  {
    emoji: "💼",
    thumb: "from-[#3b1d7a] to-[#6d28d9]",
    stack: ["Next.js", "React", "TypeScript", "Playwright", "GitHub Actions"],
    links: [{ type: "demo", href: "https://www.doviahr.com/" }],
  },
  {
    emoji: "💳",
    thumb: "from-[#4c1d95] to-[#a21caf]",
    stack: ["Node.js", "Express", "PostgreSQL", "OpenAPI", "Vitest"],
    links: [
      { type: "demo", href: "https://frontend-globalance-six.vercel.app/" },
      {
        type: "code",
        href: "https://github.com/Globallink-Studio/Backend-Globalance",
      },
    ],
  },
  {
    emoji: "🤖",
    thumb: "from-[#581c87] via-[#7c3aed] to-[#d946ef]",
    stack: ["TypeScript", "MCP", "GitHub API", "Node.js"],
    links: [
      {
        type: "code",
        href: "https://github.com/manuelahenaod/Github-MCP-Server",
      },
    ],
  },
];

export default function Projects({ dict }: { dict: Dictionary }) {
  return (
    <section id="proyectos" className="mx-auto max-w-5xl px-6 py-24">
      <p className="mb-2.5 text-sm font-semibold tracking-[0.14em] uppercase grad-text">
        {dict.projects.eyebrow}
      </p>
      <h2 className="mb-3 text-3xl font-bold tracking-tight">
        {dict.projects.title}
      </h2>
      <p className="mb-11 max-w-xl text-muted">
        {dict.projects.description}
      </p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {dict.projects.items.map((project, index) => {
          const visual = visuals[index];
          return (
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
                className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${visual.thumb} text-5xl`}
              >
                <span aria-hidden>{visual.emoji}</span>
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
                  {visual.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-chip px-2.5 py-1 text-xs text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 text-sm font-semibold">
                  {visual.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="grad-text"
                    >
                      {link.type === "demo"
                        ? dict.projects.demo
                        : dict.projects.code}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
