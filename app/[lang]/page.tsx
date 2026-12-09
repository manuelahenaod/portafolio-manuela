import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { getDictionary, hasLocale } from "./dictionaries";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);

  return (
    <>
      <Nav dict={dict} lang={lang} />
      <main className="flex-1">
        <Hero dict={dict} />

        <Projects dict={dict} />

        <About dict={dict} />

        <Contact dict={dict} />
      </main>
      <Footer dict={dict} />
    </>
  );
}
