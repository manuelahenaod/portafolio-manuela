const stack = [
  {
    group: "Frontend",
    techs: ["React", "Next.js", "TypeScript", "JavaScript"],
  },
  {
    group: "Backend",
    techs: ["Node.js", "Express", "APIs REST", "PostgreSQL"],
  },
  {
    group: "Herramientas",
    techs: ["Git / GitHub", "CI/CD", "Vitest", "Playwright", "IA / MCP"],
  },
];

export default function About() {
  return (
    <section
      id="sobre-mi"
      className="border-y border-border bg-surface py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <p className="mb-2.5 text-sm font-semibold tracking-[0.14em] uppercase grad-text">
          Sobre mí
        </p>
        <h2 className="mb-10 text-3xl font-bold tracking-tight">Perfil</h2>

        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="mb-4 text-muted">
              Soy desarrolladora full stack con amplio aprendizaje autodidacta y
              experiencia construyendo{" "}
              <strong className="font-semibold text-foreground">
                productos reales de punta a punta
              </strong>
              : frontend con React y Next.js, backend con Node.js y APIs REST
              sobre PostgreSQL.
            </p>
            <p className="mb-4 text-muted">
              Antes de programar trabajé en el{" "}
              <strong className="font-semibold text-foreground">
                área comercial
              </strong>
              , donde aprendí a analizar problemas, resolver incidencias y
              comunicarme con perfiles distintos — habilidades que aplico al
              entender qué necesita el usuario antes de escribir código.
            </p>
            <p className="text-muted">
              Hoy uso{" "}
              <strong className="font-semibold text-foreground">
                IA como parte habitual de mi flujo de trabajo
              </strong>{" "}
              para programar, refactorizar y escribir pruebas, y construyo
              proyectos propios en este cruce entre desarrollo e inteligencia
              artificial.
            </p>
          </div>

          <div>
            {stack.map((item) => (
              <div key={item.group} className="mb-5">
                <h4 className="mb-2.5 text-xs font-semibold tracking-[0.1em] text-muted uppercase">
                  {item.group}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {item.techs.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-chip px-2.5 py-1 text-xs text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
