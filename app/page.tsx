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
import { profile } from "@/app/lib/portfolio-data";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  address: { "@type": "PostalAddress", addressLocality: "Itajaí", addressRegion: "SC", addressCountry: "BR" },
  url: "https://antonio-junior.vercel.app",
  sameAs: [profile.github],
  alumniOf: "Univali",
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
