import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";

export default function Page() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />

        <Projects />

        <section id="sobre-mi" className="mx-auto max-w-5xl px-6 py-24">
          <p className="text-sm text-muted">// Sección: Sobre mí</p>
        </section>

        <section id="contacto" className="mx-auto max-w-5xl px-6 py-24">
          <p className="text-sm text-muted">// Sección: Contacto</p>
        </section>
      </main>
    </>
  );
}
