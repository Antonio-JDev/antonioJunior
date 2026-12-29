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
      subtitle="Full-Stack · Node.js, TypeScript, Go, .NET e IA aplicada"
      chips={["ERP", "SaaS multi-tenant", "RAG + pgvector", "MCP", "Docker"]}
    />,
    size,
  );
}
