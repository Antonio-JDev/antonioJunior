import { ImageResponse } from "next/og";
import { OgCard, ogSize } from "@/app/lib/og-card";
import { profile } from "@/app/lib/portfolio-data";

export const alt = `${profile.name} · ${profile.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <OgCard
      eyebrow="Disponível para vagas · Itajaí, SC"
      title={profile.name}
      subtitle="Back-end e AI Engineer · Node.js, TypeScript, Go, .NET"
      chips={["ERP", "SaaS multi-tenant", "RAG + pgvector", "MCP", "Docker"]}
    />,
    size,
  );
}
