import type { Metadata } from "next";
import { Catalog } from "@/components/landing/Projects";
import { Closing } from "@/components/landing/Shared";
import WhatsAppBusiness from "@/components/home/Products";
import { OPEN_GRAPH_BASE, TWITTER_BASE } from "@/lib/site";

const title = "Productos digitales — Nautom";
const description =
  "Conocé Locker Company, Nautom Alojamientos y Nautom Gestión, y nuestras integraciones con WhatsApp Business.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/productos" },
  openGraph: { ...OPEN_GRAPH_BASE, title, description, url: "/productos" },
  twitter: { ...TWITTER_BASE, title, description },
};

export default function ProductsPage() {
  return (
    <>
      <div className="landing">
        <Catalog type="productos" />
      </div>
      <WhatsAppBusiness />
      <div className="landing">
        <Closing />
      </div>
    </>
  );
}
