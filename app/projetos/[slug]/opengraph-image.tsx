import { ImageResponse } from "next/og";
import { OgCard, ogSize } from "@/app/lib/og-card";
import { caseStudies, getCaseStudy } from "@/app/lib/portfolio-data";

export const alt = "Estudo de caso · Antonio Junior";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  return new ImageResponse(
    <OgCard
      eyebrow={`Estudo de caso · ${c?.status ?? ""}`}
      title={c?.name ?? "Estudo de caso"}
      subtitle={c?.tagline ?? ""}
      chips={c?.stack ?? []}
    />,
    size,
  );
}
