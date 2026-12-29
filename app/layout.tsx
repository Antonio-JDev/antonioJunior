import type { Metadata } from "next";
import { Geist, Geist_Mono, Onest } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
  display: "swap",
});

import { siteUrl } from "@/app/lib/site";
const title = "Antonio Junior · Desenvolvedor Back-end e AI Engineer";
const description =
  "Desenvolvedor Back-end e AI Engineer (full-stack) em Itajaí, SC. Node.js, TypeScript, Go, .NET e IA aplicada (RAG, tool calling, MCP). Estudos de caso de ERP, SaaS multi-tenant, integração bancária com mTLS e emissão fiscal em produção.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s · Antonio Junior" },
  description,
  keywords: [
    "desenvolvedor back-end",
    "desenvolvedor back-end pleno",
    "AI engineer",
    "desenvolvedor full-stack",
    "Node.js",
    "TypeScript",
    "NestJS",
    "Go",
    ".NET",
    "RAG",
    "pgvector",
    "MCP",
    "PostgreSQL",
    "Docker",
    "Itajaí",
    "Santa Catarina",
  ],
  authors: [{ name: "Antonio Junior dos Santos", url: siteUrl }],
  robots: { index: true, follow: true },
  verification: { google: "GLeZcHfOEnPEiOEVj93GQRGgz56aQU6OnE0NIEVbmQc" },
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Antonio Junior · Portfólio",
    title,
    description,
  },
  alternates: { canonical: "/" },
  icons: { icon: [{ url: "/favicon.ico", sizes: "any" }] },
  twitter: { card: "summary_large_image", title, description },
  formatDetection: { telephone: false, email: false, address: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} ${onest.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
