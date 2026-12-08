const links = [
  { href: "#proyectos", label: "Proyectos" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#contacto", label: "Contacto" },
];

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#inicio" className="font-bold tracking-tight">
          manuelahenao<span className="text-accent">.dev</span>
        </a>

        <div className="flex items-center gap-7 text-sm">
          <div className="hidden gap-7 text-muted md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-foreground">
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="/CV-Manuela-Henao.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-border px-4 py-2 transition-colors hover:border-accent"
          >
            CV ↓
          </a>
        </div>
      </div>
    </nav>
  );
}
