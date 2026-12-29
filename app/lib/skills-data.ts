import type { IconType } from "react-icons";
import {
  HiOutlineArrowsRightLeft,
  HiOutlineBeaker,
  HiOutlineCircleStack,
  HiOutlineCpuChip,
  HiOutlineDocumentMagnifyingGlass,
  HiOutlineMicrophone,
  HiOutlineQueueList,
  HiOutlineShieldCheck,
} from "react-icons/hi2";
import {
  SiClaude,
  SiCloudflare,
  SiDebian,
  SiDocker,
  SiDotnet,
  SiExpress,
  SiFastify,
  SiFfmpeg,
  SiFlutter,
  SiGithubactions,
  SiGo,
  SiGooglegemini,
  SiJest,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiOllama,
  SiPostgresql,
  SiPrisma,
  SiPrometheus,
  SiReact,
  SiReactquery,
  SiRedis,
  SiShadcnui,
  SiSocketdotio,
  SiSupabase,
  SiSwagger,
  SiTailwindcss,
  SiTraefikproxy,
  SiTypescript,
  SiVite,
  SiVitest,
  SiZod,
} from "react-icons/si";

export type SkillNode = {
  id: string;
  name: string;
  subtitle?: string;
  icon: IconType;
  active?: boolean;
  glow: string;
  iconColor?: string;
};

export type SkillCategory = {
  id: string;
  label: string;
  skills: SkillNode[];
};

// Só tecnologias que rodam em algum projeto do portfólio.
export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    label: "Back-end",
    skills: [
      { id: "nodejs", name: "Node.js", subtitle: "runtime", icon: SiNodedotjs, glow: "rgba(104, 160, 99, 0.45)", iconColor: "#68a063" },
      { id: "typescript", name: "TypeScript", subtitle: "strict", icon: SiTypescript, glow: "rgba(49, 120, 198, 0.5)", iconColor: "#3178c6" },
      { id: "nestjs", name: "NestJS", subtitle: "Grappy", icon: SiNestjs, glow: "rgba(234, 57, 112, 0.42)", iconColor: "#ea3970" },
      { id: "fastify", name: "Fastify", subtitle: "GEMLink · contábil", icon: SiFastify, glow: "rgba(255, 255, 255, 0.28)", iconColor: "#f4f4f5" },
      { id: "express", name: "Express", subtitle: "S3E System PRO", icon: SiExpress, glow: "rgba(255, 255, 255, 0.28)", iconColor: "#f4f4f5" },
      { id: "go", name: "Go", subtitle: "TheLive", icon: SiGo, glow: "rgba(0, 173, 216, 0.48)", iconColor: "#00add8" },
      { id: "grpc", name: "gRPC", subtitle: "Protobuf", icon: HiOutlineArrowsRightLeft, glow: "rgba(79, 140, 255, 0.45)", iconColor: "#4f8cff" },
      { id: "dotnet", name: "C# / .NET", subtitle: "Gateway Fiscal", icon: SiDotnet, glow: "rgba(81, 43, 212, 0.5)", iconColor: "#8f74ff" },
      { id: "socketio", name: "Socket.io", subtitle: "tempo real", icon: SiSocketdotio, glow: "rgba(255, 255, 255, 0.28)", iconColor: "#f4f4f5" },
      { id: "zod", name: "Zod", subtitle: "validação", icon: SiZod, glow: "rgba(52, 103, 179, 0.45)", iconColor: "#6b9bff" },
    ],
  },
  {
    id: "frontend",
    label: "Front-end",
    skills: [
      { id: "react", name: "React", subtitle: "v18+", icon: SiReact, glow: "rgba(97, 218, 251, 0.5)", iconColor: "#61dafb" },
      { id: "nextjs", name: "Next.js", subtitle: "App Router", icon: SiNextdotjs, glow: "rgba(255, 255, 255, 0.32)", iconColor: "#f4f4f5" },
      { id: "tanstack", name: "TanStack", subtitle: "Start · Router · Query", icon: SiReactquery, glow: "rgba(255, 65, 84, 0.42)", iconColor: "#ff4154" },
      { id: "tailwind", name: "Tailwind CSS", subtitle: "v4", icon: SiTailwindcss, glow: "rgba(56, 189, 248, 0.48)", iconColor: "#38bdf8" },
      { id: "shadcn", name: "shadcn/ui", subtitle: "Radix", icon: SiShadcnui, glow: "rgba(255, 255, 255, 0.28)", iconColor: "#fafafa" },
      { id: "vite", name: "Vite", subtitle: "bundler", icon: SiVite, glow: "rgba(189, 147, 249, 0.48)", iconColor: "#bd93f9" },
      { id: "flutter", name: "Flutter", subtitle: "app do Grappy", icon: SiFlutter, glow: "rgba(2, 175, 237, 0.45)", iconColor: "#02afed" },
    ],
  },
  {
    id: "data",
    label: "Dados",
    skills: [
      { id: "postgresql", name: "PostgreSQL", subtitle: "RLS · migrations", icon: SiPostgresql, glow: "rgba(51, 103, 145, 0.5)", iconColor: "#6b9fd1" },
      { id: "pgvector", name: "pgvector", subtitle: "HNSW", icon: HiOutlineCircleStack, glow: "rgba(79, 140, 255, 0.45)", iconColor: "#4f8cff" },
      { id: "prisma", name: "Prisma", subtitle: "ORM", icon: SiPrisma, glow: "rgba(45, 212, 191, 0.42)", iconColor: "#2dd4bf" },
      { id: "redis", name: "Redis", subtitle: "cache · filas", icon: SiRedis, glow: "rgba(220, 56, 45, 0.45)", iconColor: "#dc382d" },
      { id: "bullmq", name: "BullMQ", subtitle: "jobs", icon: HiOutlineQueueList, glow: "rgba(242, 182, 76, 0.4)", iconColor: "#f2b64c" },
      { id: "supabase", name: "Supabase", subtitle: "Edge Functions", icon: SiSupabase, glow: "rgba(62, 207, 142, 0.45)", iconColor: "#3ecf8e" },
      { id: "mongodb", name: "MongoDB", subtitle: "este portfólio", icon: SiMongodb, glow: "rgba(71, 162, 72, 0.48)", iconColor: "#47a248" },
    ],
  },
  {
    id: "ai",
    label: "IA",
    skills: [
      { id: "ollama", name: "Ollama", subtitle: "LLM local", icon: SiOllama, glow: "rgba(255, 255, 255, 0.28)", iconColor: "#f4f4f5" },
      { id: "gemini", name: "Gemini", subtitle: "fallback", icon: SiGooglegemini, glow: "rgba(66, 133, 244, 0.45)", iconColor: "#8ab4f8" },
      { id: "mcp", name: "MCP Server", subtitle: "IA ↔ sistemas", icon: HiOutlineCpuChip, glow: "rgba(79, 140, 255, 0.45)", iconColor: "#4f8cff" },
      { id: "rag", name: "RAG", subtitle: "busca híbrida", icon: HiOutlineDocumentMagnifyingGlass, glow: "rgba(60, 207, 145, 0.4)", iconColor: "#3ccf91" },
      { id: "whisper", name: "Whisper", subtitle: "áudio self-hosted", icon: HiOutlineMicrophone, glow: "rgba(255, 255, 255, 0.24)", iconColor: "#e2e8f0" },
      { id: "claude-code", name: "Claude Code", subtitle: "dia a dia", icon: SiClaude, glow: "rgba(217, 119, 87, 0.45)", iconColor: "#d97757" },
    ],
  },
  {
    id: "infra",
    label: "Infra",
    skills: [
      { id: "docker", name: "Docker", subtitle: "Compose", icon: SiDocker, glow: "rgba(36, 150, 237, 0.5)", iconColor: "#2496ed" },
      { id: "traefik", name: "Traefik", subtitle: "TLS automático", icon: SiTraefikproxy, glow: "rgba(36, 161, 193, 0.45)", iconColor: "#24a1c1" },
      { id: "nginx", name: "Nginx", subtitle: "proxy", icon: SiNginx, glow: "rgba(0, 150, 57, 0.45)", iconColor: "#22b35b" },
      { id: "cloudflare", name: "Cloudflare", subtitle: "Full (strict)", icon: SiCloudflare, glow: "rgba(243, 128, 32, 0.45)", iconColor: "#f38020" },
      { id: "debian", name: "VPS Linux", subtitle: "Debian · Ubuntu", icon: SiDebian, glow: "rgba(215, 10, 83, 0.4)", iconColor: "#e2457a" },
      { id: "gha", name: "GitHub Actions", subtitle: "CI", icon: SiGithubactions, glow: "rgba(32, 136, 255, 0.45)", iconColor: "#2088ff" },
      { id: "prometheus", name: "Prometheus", subtitle: "métricas", icon: SiPrometheus, glow: "rgba(230, 82, 44, 0.42)", iconColor: "#e6522c" },
      { id: "ffmpeg", name: "FFmpeg", subtitle: "multistream", icon: SiFfmpeg, glow: "rgba(0, 120, 0, 0.42)", iconColor: "#3ccf91" },
    ],
  },
  {
    id: "qa",
    label: "Qualidade",
    skills: [
      { id: "jest", name: "Jest", subtitle: "unitários", icon: SiJest, glow: "rgba(153, 66, 91, 0.45)", iconColor: "#c2557a" },
      { id: "vitest", name: "Vitest", subtitle: "unitários", icon: SiVitest, glow: "rgba(180, 255, 57, 0.38)", iconColor: "#b4ff39" },
      { id: "playwright", name: "Playwright", subtitle: "E2E", icon: HiOutlineBeaker, glow: "rgba(45, 173, 80, 0.42)", iconColor: "#45ba4b" },
      { id: "swagger", name: "Swagger", subtitle: "OpenAPI", icon: SiSwagger, glow: "rgba(132, 189, 0, 0.42)", iconColor: "#85bd00" },
      { id: "mtls", name: "mTLS · OAuth2", subtitle: "API Itaú", icon: HiOutlineShieldCheck, glow: "rgba(79, 140, 255, 0.45)", iconColor: "#4f8cff" },
    ],
  },
];

export function splitSkillsForOrbit(skills: SkillNode[]) {
  const midpoint = Math.ceil(skills.length / 2);
  return {
    left: skills.slice(0, midpoint),
    right: skills.slice(midpoint),
  };
}

export function getArcOffset(index: number, total: number, side: "left" | "right"): number {
  if (total <= 1) return 0;

  const center = (total - 1) / 2;
  const distFromCenter = Math.abs(index - center);
  const maxDist = Math.max(center, 1);
  const edgeFactor = distFromCenter / maxDist;
  const towardCenter = 0.55 * (1 - edgeFactor);
  const towardEdge = 1.45 * edgeFactor;

  if (side === "left") {
    return towardCenter - towardEdge;
  }

  return towardEdge - towardCenter;
}
