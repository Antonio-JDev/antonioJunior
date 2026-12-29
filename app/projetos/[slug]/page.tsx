import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaGithub } from "react-icons/fa";
import { HiArrowLeft, HiArrowRight, HiArrowUpRight } from "react-icons/hi2";
import { SiteFooter, StatusBadge } from "@/app/components/portfolio/Sections";
import { SiteHeader } from "@/app/components/portfolio/SiteHeader";
import { Reveal } from "@/app/components/motion/Reveal";
import { caseStudies, getCaseStudy, profile } from "@/app/lib/portfolio-data";
import { siteUrl } from "@/app/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  const title = `${c.name}: estudo de caso`;
  const description = `${c.tagline}. ${c.problem}`.slice(0, 300);
  return {
    title,
    description,
    keywords: [c.name, ...c.stack, "estudo de caso", "Antonio Junior"],
    alternates: { canonical: `/projetos/${c.slug}` },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      siteName: "Antonio Junior · Portfólio",
      url: `/projetos/${c.slug}`,
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-[var(--pf-line)] py-10">
      <Reveal y={20} className="sm:grid sm:grid-cols-[13rem_1fr] sm:gap-10">
        <h2 className="pf-eyebrow mb-4 sm:mb-0 sm:pt-1">{title}</h2>
        <div>{children}</div>
      </Reveal>
    </section>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();

  const index = caseStudies.findIndex((x) => x.slug === c.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const pageUrl = `${siteUrl}/projetos/${c.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${pageUrl}#projeto`,
        name: c.name,
        headline: `${c.name}: estudo de caso`,
        description: c.tagline,
        url: pageUrl,
        sameAs: [c.repo],
        inLanguage: "pt-BR",
        keywords: c.stack.join(", "),
        image: c.images?.[0] ? `${siteUrl}${c.images[0].src}` : undefined,
        author: { "@type": "Person", name: profile.name, url: siteUrl },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Projetos", item: `${siteUrl}/#projetos` },
          { "@type": "ListItem", position: 3, name: c.name, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <div className="pf">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader />
      <main className="pf-container max-w-5xl pb-20 pt-10">
        <Link href="/#projetos" className="inline-flex items-center gap-1.5 text-sm text-[var(--pf-muted)] hover:text-[var(--pf-text)]">
          <HiArrowLeft aria-hidden /> Todos os projetos
        </Link>

        <header className="mt-8 pb-10">
          <div className="flex flex-wrap items-center gap-4">
            <StatusBadge status={c.status} />
            <span className="text-xs text-[var(--pf-faint)]">
              {c.context}
              {c.period ? ` · ${c.period}` : ""}
            </span>
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[var(--pf-text)] sm:text-5xl">{c.name}</h1>
          <p className="mt-3 max-w-3xl text-lg text-[var(--pf-muted)]">{c.tagline}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            {c.url ? (
              <a
                href={c.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--pf-accent)]"
              >
                {c.url.replace("https://", "")} <HiArrowUpRight aria-hidden />
              </a>
            ) : null}
            <a
              href={c.repo}
              target="_blank"
              rel="noreferrer"
              className="pf-btn pf-btn-ghost !py-2 text-sm"
            >
              <FaGithub aria-hidden /> Arquitetura e diagramas no GitHub <HiArrowUpRight aria-hidden />
            </a>
          </div>
        </header>

        {c.images?.length ? (
          <div className={`mb-10 grid gap-4 ${c.images.length > 1 ? "md:grid-cols-2" : ""}`}>
            {c.images.map((img, i) => (
              <Reveal key={img.src} delay={i * 0.12} y={24} className={i === 0 && c.images!.length > 2 ? "md:col-span-2" : ""}>
              <figure>
                <div className="pf-card pf-card-lift relative aspect-video overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    priority={i === 0}
                    sizes="(min-width: 768px) 480px, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-[var(--pf-faint)]">{img.alt}</figcaption>
              </figure>
              </Reveal>
            ))}
          </div>
        ) : null}

        <Block title="Meu papel">
          <p className="font-medium text-[var(--pf-text)]">{c.role}</p>
          <p className="mt-2 leading-relaxed text-[var(--pf-muted)]">{c.roleDetail}</p>
        </Block>

        <Block title="Problema">
          <p className="leading-relaxed text-[var(--pf-muted)]">{c.problem}</p>
        </Block>

        <Block title="Solução">
          <p className="leading-relaxed text-[var(--pf-muted)]">{c.solution}</p>
        </Block>

        <Block title="Arquitetura">
          <p className="mb-5 text-sm text-[var(--pf-faint)]">Serviços que compõem o sistema em produção.</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {c.architecture.map((s) => (
              <li key={s.name} className="pf-card px-4 py-3">
                <p className="pf-mono text-sm text-[var(--pf-text)]">{s.name}</p>
                <p className="mt-0.5 text-sm text-[var(--pf-muted)]">{s.detail}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Decisões técnicas">
          <ol className="space-y-6">
            {c.decisions.map((d, i) => (
              <li key={d.title} className="grid grid-cols-[2rem_1fr] gap-2">
                <span className="pf-mono text-sm text-[var(--pf-faint)]">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-medium text-[var(--pf-text)]">{d.title}</h3>
                  <p className="mt-1 leading-relaxed text-[var(--pf-muted)]">{d.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </Block>

        <Block title={c.status === "Em desenvolvimento" ? "Situação atual" : "Resultados"}>
          <ul className="space-y-3">
            {c.results.map((r) => (
              <li key={r} className="flex gap-3 text-[var(--pf-text)]">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--pf-accent)]" aria-hidden />
                {r}
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Stack">
          <ul className="flex flex-wrap gap-1.5">
            {c.stack.map((s) => (
              <li key={s} className="pf-chip">
                {s}
              </li>
            ))}
          </ul>
        </Block>

        <nav className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--pf-line)] pt-10">
          <a href={`mailto:${profile.email}`} className="pf-btn pf-btn-primary">
            Falar comigo sobre este projeto
          </a>
          <Link href={`/projetos/${next.slug}`} className="group inline-flex items-center gap-2 text-sm text-[var(--pf-muted)] hover:text-[var(--pf-text)]">
            Próximo: <span className="font-medium text-[var(--pf-text)]">{next.name}</span>
            <HiArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </nav>
      </main>
      <SiteFooter />
    </div>
  );
}
