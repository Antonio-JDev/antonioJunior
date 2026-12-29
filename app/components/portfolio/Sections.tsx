import Image from "next/image";
import Link from "next/link";
import { SkillsHub } from "@/app/components/SkillsHub";
import { Reveal, Stagger, StaggerItem } from "@/app/components/motion/Reveal";
import { HiArrowUpRight, HiArrowRight } from "react-icons/hi2";
import {
  aiPractice,
  caseStudies,
  experience,
  otherProjects,
  profile,
  type CaseStudy,
} from "@/app/lib/portfolio-data";

function SectionHead({ id, eyebrow, title, intro }: { id: string; eyebrow: string; title: string; intro?: string }) {
  return (
    <Reveal className="max-w-2xl">
      <p className="pf-eyebrow">{eyebrow}</p>
      <h2 id={`${id}-titulo`} className="mt-3 text-3xl font-semibold tracking-tight text-[var(--pf-text)] sm:text-4xl">
        {title}
      </h2>
      {intro ? <p className="mt-4 text-base leading-relaxed text-[var(--pf-muted)]">{intro}</p> : null}
    </Reveal>
  );
}

export function StatusBadge({ status }: { status: CaseStudy["status"] }) {
  const dot = status === "Em produção" ? "bg-[var(--pf-ok)]" : status === "Funcional" ? "bg-[var(--pf-accent)]" : "bg-[var(--pf-warn)]";
  return (
    <span className="pf-mono inline-flex items-center gap-1.5 text-xs text-[var(--pf-muted)]">
      <span className={`size-1.5 rounded-full ${dot}`} aria-hidden />
      {status}
    </span>
  );
}

export function ProjectsSection() {
  return (
    <section id="projetos" aria-labelledby="projetos-titulo" className="pf-section">
      <div className="pf-container">
        <SectionHead
          id="projetos"
          eyebrow="Estudos de caso"
          title="Sistemas reais, com usuários reais."
          intro="O código é dos clientes e fica privado. Em cada estudo de caso está o problema, o meu papel, a arquitetura, as decisões técnicas e o resultado."
        />
        <Stagger className="mt-12 grid gap-4 md:grid-cols-2" stagger={0.1}>
          {caseStudies.map((c) => (
            <StaggerItem key={c.slug} className="flex">
            <Link href={`/projetos/${c.slug}`} className="pf-card pf-card-lift group flex w-full flex-col overflow-hidden">
              {c.cover ? (
                <div className="relative aspect-[16/8] border-b border-[var(--pf-line)] bg-[var(--pf-surface-2)]">
                  <Image
                    src={c.cover.src}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 560px, 100vw"
                    className="object-cover object-top opacity-90 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
                  />
                </div>
              ) : (
                <div
                  aria-hidden
                  className="relative flex aspect-[16/8] items-center justify-center overflow-hidden border-b border-[var(--pf-line)] bg-[var(--pf-surface-2)]"
                >
                  <div className="pf-grid-bg absolute inset-0" />
                  <span className="pf-mono relative text-2xl tracking-tight text-[var(--pf-faint)]">
                    {c.stack.slice(0, 2).join(" · ")}
                  </span>
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between gap-3">
                <StatusBadge status={c.status} />
                <span className="truncate text-xs text-[var(--pf-faint)]">{c.context}</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-[var(--pf-text)]">{c.name}</h3>
              <p className="mt-1 text-sm text-[var(--pf-muted)]">{c.tagline}</p>
              <p className="mt-4 text-sm text-[var(--pf-text)]">
                <span className="text-[var(--pf-faint)]">Meu papel: </span>
                {c.role}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {c.stack.slice(0, 6).map((s) => (
                  <li key={s} className="pf-chip">
                    {s}
                  </li>
                ))}
              </ul>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-[var(--pf-accent)]">
                Ler estudo de caso
                <HiArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
              </div>
            </Link>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal>
        <h3 className="mt-16 text-sm font-medium text-[var(--pf-muted)]">Outros projetos</h3>
        <ul className="mt-4 divide-y divide-[var(--pf-line)] border-y border-[var(--pf-line)]">
          {otherProjects.map((p) => (
            <li key={p.name} className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr_auto] sm:items-baseline sm:gap-6">
              <span className="font-medium text-[var(--pf-text)]">{p.name}</span>
              <span className="text-sm text-[var(--pf-muted)]">{p.detail}</span>
              <span className="pf-mono text-xs text-[var(--pf-faint)]">{p.stack}</span>
            </li>
          ))}
        </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function AiSection() {
  return (
    <section id="ia" aria-labelledby="ia-titulo" className="pf-section">
      <div className="pf-container grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionHead
            id="ia"
            eyebrow="IA aplicada"
            title="LLMs dentro do sistema, com controle."
            intro="Não é chatbot de demonstração. É IA consultando dados de produção, com permissões, guardrails e modelo rodando no servidor da empresa."
          />
          <Reveal delay={0.1}>
          <p className="mt-6 border-l-2 border-[var(--pf-accent)] pl-4 text-sm leading-relaxed text-[var(--pf-muted)]">
            {profile.aiStatement}
          </p>
          </Reveal>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {aiPractice.map((a, i) => (
            <li key={a.title} className="flex">
              <Reveal delay={(i % 2) * 0.08 + Math.floor(i / 2) * 0.06} className="pf-card pf-card-lift w-full p-5">
                <h3 className="font-medium text-[var(--pf-text)]">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--pf-muted)]">{a.detail}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section id="experiencia" aria-labelledby="experiencia-titulo" className="pf-section">
      <div className="pf-container">
        <SectionHead id="experiencia" eyebrow="Trajetória" title="Experiência e formação" />
        <ol className="mt-12 space-y-px overflow-hidden rounded-xl border border-[var(--pf-line)] bg-[var(--pf-line)]">
          {experience.map((e, i) => (
            <li key={e.title + e.org} className="bg-[var(--pf-bg)]">
              <Reveal delay={i * 0.06} x={-20} y={0} className="grid gap-2 p-6 sm:grid-cols-[12rem_1fr] sm:gap-8">
                <span className="pf-mono text-sm text-[var(--pf-faint)]">{e.period}</span>
                <div>
                  <p className="font-medium text-[var(--pf-text)]">
                    {e.title} <span className="text-[var(--pf-muted)]">· {e.org}</span>
                  </p>
                  <p className="mt-1 text-sm text-[var(--pf-muted)]">{e.detail}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function StackSection() {
  return (
    <section id="stack" aria-labelledby="stack-titulo" className="pf-section">
      <div className="pf-container">
        <SectionHead
          id="stack"
          eyebrow="Stack"
          title="Ferramentas que já coloquei em produção"
          intro="Só entra aqui o que roda em algum dos sistemas acima."
        />
        <Reveal className="mt-12" delay={0.1} scale={0.97}>
          <SkillsHub />
        </Reveal>
      </div>
    </section>
  );
}

export function ContactSection() {
  const links = [
    { label: "E-mail", value: profile.email, href: `mailto:${profile.email}` },
    { label: "WhatsApp", value: profile.phone, href: profile.whatsapp },
    { label: "GitHub", value: "Antonio-JDev", href: profile.github },
    { label: "Currículo", value: "PDF", href: profile.cv },
  ];
  return (
    <section id="contato" aria-labelledby="contato-titulo" className="pf-section">
      <div className="pf-container grid gap-10 lg:grid-cols-2 lg:items-end">
        <SectionHead
          id="contato"
          eyebrow="Contato"
          title="Vamos conversar sobre a sua vaga."
          intro={`${profile.location}. ${profile.availability}.`}
        />
        <ul className="divide-y divide-[var(--pf-line)] border-y border-[var(--pf-line)]">
          {links.map((l, i) => (
            <li key={l.label}>
              <Reveal delay={i * 0.07} x={20} y={0}>
              <a
                href={l.href}
                {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                {...(l.label === "Currículo" ? { download: true } : {})}
                className="group flex items-center justify-between gap-4 py-4"
              >
                <span className="text-sm text-[var(--pf-faint)]">{l.label}</span>
                <span className="flex items-center gap-2 text-[var(--pf-text)] group-hover:text-[var(--pf-accent)]">
                  {l.value}
                  <HiArrowUpRight aria-hidden />
                </span>
              </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--pf-line)] py-8">
      <div className="pf-container flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--pf-faint)]">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="pf-mono">Next.js · TypeScript · Tailwind CSS</span>
      </div>
    </footer>
  );
}
