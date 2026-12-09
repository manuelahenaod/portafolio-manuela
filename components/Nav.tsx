import Link from "next/link";
import type { Dictionary, Locale } from "@/app/[lang]/dictionaries";

type Props = {
  dict: Dictionary;
  lang: Locale;
};

const localeClass = (active: boolean) =>
  `rounded-md px-2 py-1 text-xs font-semibold transition-colors ${
    active ? "bg-chip text-foreground" : "text-muted hover:text-foreground"
  }`;

export default function Nav({ dict, lang }: Props) {
  const links = [
    { href: "#proyectos", label: dict.nav.projects },
    { href: "#sobre-mi", label: dict.nav.about },
    { href: "#contacto", label: dict.nav.contact },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#inicio" className="font-bold tracking-tight">
          manuelahenao<span className="text-accent">.dev</span>
        </a>

        <div className="flex items-center gap-4 text-sm md:gap-7">
          <div className="hidden gap-7 text-muted md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-foreground">
                {link.label}
              </a>
            ))}
          </div>

          {/* Selector de idioma */}
          <div
            role="group"
            aria-label={dict.nav.language}
            className="flex items-center gap-0.5 rounded-lg border border-border p-0.5"
          >
            <Link href="/es" hrefLang="es" className={localeClass(lang === "es")}>
              ES
            </Link>
            <Link href="/en" hrefLang="en" className={localeClass(lang === "en")}>
              EN
            </Link>
          </div>

          <a
            href="/CV-Manuela-Henao.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-border px-4 py-2 transition-colors hover:border-accent"
          >
            {dict.nav.cv}
          </a>
        </div>
      </div>
    </nav>
  );
}
