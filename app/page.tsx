import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";

export default function Page() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />

        <Projects />

        <About />

        <section id="contacto" className="mx-auto max-w-5xl px-6 py-24">
          <p className="text-sm text-muted">// Sección: Contacto</p>
        </section>
      </main>
    </>
  );
}
