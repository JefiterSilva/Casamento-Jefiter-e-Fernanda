const links = [
  { href: "#inicio", label: "Início" },
  { href: "#local", label: "Local" },
  { href: "#cronograma", label: "Cronograma" },
  { href: "#dress-code", label: "Dress code" },
  { href: "#presente", label: "Presente" },
  { href: "#presenca", label: "Presença" },
];

type SiteHeaderProps = {
  monogram: string;
};

export function SiteHeader({ monogram }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur-md">
      <nav
        aria-label="Secções do convite"
        className="mx-auto max-w-5xl px-4 py-3"
      >
        <a
          href="#inicio"
          className="mb-1 block text-center font-script text-3xl leading-none text-sage-deep md:hidden"
        >
          {monogram}
        </a>
        <ul className="mx-auto flex max-w-80 flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[0.68rem] tracking-[0.16em] text-sage-deep uppercase sm:max-w-none sm:gap-x-6 sm:text-xs">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-block py-1 transition-colors hover:text-ink focus-visible:text-ink focus-visible:outline-none"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
