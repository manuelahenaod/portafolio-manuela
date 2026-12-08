import Image from "next/image";

export default function Hero() {
  return (
    <header id="inicio" className="relative overflow-hidden py-28">
      {/* Glows morados de fondo */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-44 -right-32 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.25),transparent_65%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-56 -left-40 h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(217,70,239,0.16),transparent_65%)]"
      />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-10 px-6 md:flex-row md:justify-between">
        <div className="w-full md:flex-1">
          <span className="mb-6 inline-block rounded-full border border-border bg-chip px-3.5 py-1.5 text-xs text-muted">
            <span className="mr-2 text-[#a78bfa]">●</span>
            Medellín, Colombia — Disponible para nuevas oportunidades
          </span>

          <h1 className="mb-5 text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
            Hola, soy <span className="grad-text">Manuela Henao</span>
            <br />
            Desarrolladora Full Stack
          </h1>

          <p className="mb-9 max-w-xl text-lg text-muted">
            Construyo aplicaciones web con React, Node.js y TypeScript. Codeo con
            intención: productos que resuelven problemas reales, uniendo diseño,
            infraestructura e IA desde la primera línea.
          </p>

          <div className="flex flex-wrap gap-3.5">
            <a
              href="#proyectos"
              className="grad-bg rounded-xl px-6 py-3.5 font-semibold text-white shadow-[0_6px_24px_rgba(168,85,247,0.35)] transition-transform hover:-translate-y-0.5"
            >
              Ver proyectos
            </a>
            <a
              href="#contacto"
              className="rounded-xl border border-border px-6 py-3.5 font-semibold transition-all hover:-translate-y-0.5 hover:border-accent"
            >
              Contactarme
            </a>
          </div>
        </div>

        <Image
          src="/foto-perfil.jpeg"
          alt="Foto de Manuela Henao"
          width={288}
          height={288}
          priority
          className="h-48 w-48 shrink-0 rounded-full border-2 border-accent/40 object-cover md:h-72 md:w-72"
        />
      </div>
    </header>
  );
}
