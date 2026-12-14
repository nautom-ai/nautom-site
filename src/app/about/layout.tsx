import type { Metadata } from "next";
import { OPEN_GRAPH_BASE, TWITTER_BASE } from "@/lib/site";

const description =
  "Conocé a los cofundadores de Nautom, el estudio de Buenos Aires que construye sistemas y agentes de IA para PyMEs.";

export const metadata: Metadata = {
  title: "Nosotros | Nautom",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "Nosotros | Nautom", description, url: "/about", ...OPEN_GRAPH_BASE },
  twitter: { ...TWITTER_BASE, title: "Nosotros | Nautom", description },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
