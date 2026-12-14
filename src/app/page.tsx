import type { Metadata } from "next";
import Hero from "@/components/landing/Hero";
import Agents from "@/components/landing/Agents";
import Rule from "@/components/landing/Rule";
import { CaseExamples } from "@/components/landing/Projects";
import { Closing } from "@/components/landing/Shared";
import Questions from "@/components/landing/Questions";
import { Alias } from "@/components/home/ui";
import { faqJsonLd } from "@/lib/faq";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="landing">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Alias id="que-hacemos" />
      <Agents />
      <Alias id="caso" />
      <Alias id="cases" />
      <CaseExamples />
      <Alias id="como-trabajamos" />
      <Alias id="forma" />
      <Alias id="how" />
      <Rule />
      <Alias id="faq" />
      <Questions />
      <Closing />
    </div>
  );
}
