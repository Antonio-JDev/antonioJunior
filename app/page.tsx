import { Hero } from "@/app/components/portfolio/Hero";
import {
  AiSection,
  ContactSection,
  ExperienceSection,
  ProjectsSection,
  SiteFooter,
  StackSection,
} from "@/app/components/portfolio/Sections";
import { SiteHeader } from "@/app/components/portfolio/SiteHeader";
import { caseStudies, profile } from "@/app/lib/portfolio-data";
import { siteUrl } from "@/app/lib/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  inLanguage: "pt-BR",
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}#pessoa`,
    name: profile.name,
    jobTitle: profile.role,
    description: profile.summary,
    image: `${siteUrl}${profile.photo}`,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Itajaí", addressRegion: "SC", addressCountry: "BR" },
    url: siteUrl,
    sameAs: [profile.github],
    alumniOf: { "@type": "CollegeOrUniversity", name: "Univali" },
    knowsAbout: ["Node.js", "TypeScript", "NestJS", "Go", "C#", ".NET", "PostgreSQL", "Docker", "RAG", "MCP"],
    workExample: caseStudies.map((c) => ({ "@type": "CreativeWork", name: c.name, url: `${siteUrl}/projetos/${c.slug}` })),
  },
};

export default function Home() {
  return (
    <div className="pf">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50">
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo">
        <Hero />
        <ProjectsSection />
        <AiSection />
        <ExperienceSection />
        <StackSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
    </div>
  );
}
