import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaWhatsapp } from "react-icons/fa";
import { caseStudies, highlights, profile } from "@/app/lib/portfolio-data";
import { Reveal } from "@/app/components/motion/Reveal";

export function Hero() {
  const live = caseStudies.filter((c) => c.status === "Em produção");

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pf-grid-bg pointer-events-none absolute inset-0" />
      <div className="pf-container relative grid gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16">
        <Reveal y={24}>
          <p className="pf-mono inline-flex items-center gap-2 text-xs text-[var(--pf-muted)]">
            <span className="size-2 rounded-full bg-[var(--pf-ok)]" aria-hidden />
            {profile.availability}
          </p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-[var(--pf-text)] sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-lg text-[var(--pf-text)] sm:text-xl">
            {profile.role} <span className="text-[var(--pf-faint)]">·</span>{" "}
            <span className="text-[var(--pf-muted)]">{profile.focus}</span>
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--pf-muted)] sm:text-lg">{profile.summary}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/#projetos" className="pf-btn pf-btn-primary">
              Ver estudos de caso
            </Link>
            <a href={profile.cv} download className="pf-btn pf-btn-ghost">
              Baixar currículo (PDF)
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="pf-btn pf-btn-ghost !px-3">
              <FaGithub className="text-lg" />
            </a>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="pf-btn pf-btn-ghost !px-3">
              <FaWhatsapp className="text-lg" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15} x={28} y={0} className="pf-card overflow-hidden">
          <div className="relative aspect-[5/4] bg-gradient-to-b from-[#16203a] to-[var(--pf-surface)]">
            <Image
              src={profile.photo}
              alt={`Foto de ${profile.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 420px, 90vw"
              className="object-contain object-bottom"
            />
          </div>
          <div className="border-t border-[var(--pf-line)] p-5">
            <p className="pf-mono text-xs uppercase tracking-wider text-[var(--pf-faint)]">Em produção agora</p>
            <ul className="mt-3 space-y-2">
              {live.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/projetos/${c.slug}`}
                    className="flex items-center justify-between gap-3 text-sm text-[var(--pf-muted)] hover:text-[var(--pf-text)]"
                  >
                    <span className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-[var(--pf-ok)]" aria-hidden />
                      {c.name}
                    </span>
                    <span className="truncate text-xs text-[var(--pf-faint)]">{c.context}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <div className="pf-container relative pb-16">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[var(--pf-line)] bg-[var(--pf-line)] lg:grid-cols-4">
          {highlights.map((h, i) => (
            <Reveal key={h.label} delay={0.25 + i * 0.08} y={16} className="bg-[var(--pf-bg)] p-5">
              <dt className="text-sm text-[var(--pf-muted)]">{h.label}</dt>
              <dd className="mt-1 text-2xl font-semibold tracking-tight text-[var(--pf-text)] sm:text-3xl">{h.value}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
