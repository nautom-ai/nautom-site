import type { Metadata } from "next";
import { Catalog } from "@/components/landing/Projects";
import { Closing } from "@/components/landing/Shared";
import { OPEN_GRAPH_BASE, TWITTER_BASE } from "@/lib/site";

const title = "Casos — Nautom";
const description =
  "Sistemas en funcionamiento en Altis Viajes, Impacto Positivo, El Jumillano y Peerforum. Conocé qué construimos y cómo se usa.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/casos" },
  openGraph: { ...OPEN_GRAPH_BASE, title, description, url: "/casos" },
  twitter: { ...TWITTER_BASE, title, description },
};

export default function CasesPage() {
  return (
    <div className="landing">
      <Catalog type="casos" />
      <Closing />
    </div>
  );
}
