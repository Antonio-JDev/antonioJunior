import Link from "next/link";
import { profile } from "@/app/lib/portfolio-data";

const nav = [
  { href: "/#projetos", label: "Projetos" },
  { href: "/#ia", label: "IA aplicada" },
  { href: "/#experiencia", label: "Experiência" },
  { href: "/#stack", label: "Stack" },
  { href: "/#contato", label: "Contato" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--pf-line)] bg-[rgba(9,11,15,0.82)] backdrop-blur-md">
      <div className="pf-container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="pf-mono text-sm font-medium tracking-tight text-[var(--pf-text)]">
          antonio<span className="text-[var(--pf-accent)]">.</span>junior
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-[var(--pf-muted)] transition-colors hover:text-[var(--pf-text)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a href={profile.cv} download className="pf-btn pf-btn-ghost !py-2 text-sm">
          Baixar CV
        </a>
      </div>
      <nav
        aria-label="Seções"
        className="pf-container flex gap-5 overflow-x-auto pb-3 text-sm text-[var(--pf-muted)] md:hidden"
      >
        {nav.map((item) => (
          <Link key={item.href} href={item.href} className="shrink-0 hover:text-[var(--pf-text)]">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
