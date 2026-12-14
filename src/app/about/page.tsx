import { Closing, TextLink } from "@/components/landing/Shared";
import { SERVICES } from "@/lib/services";

export default function About() {
  return (
    <div className="landing">
      <section className="wrap inside">
        <h1>
          Juan y Nacho<span>.</span>
        </h1>
        <p className="sub">
          Fundamos Nautom en Buenos Aires en 2023. Diseñamos y mantenemos sistemas junto a los equipos
          que los usan.
        </p>
        <div className="people">
          <section id="juan-gomez-naar">
            <h2>Juan Gómez Naar</h2>
            <p>Producto, arquitectura y relación con clientes.</p>
          </section>
          <section id="ignacio-ramognino">
            <h2>Ignacio Ramognino</h2>
            <p>Ingeniería, automatización e infraestructura.</p>
          </section>
        </div>
        <div className="jump">
          <TextLink href="/#como">Cómo trabajamos</TextLink>
          <TextLink href="/casos">Ver casos reales</TextLink>
        </div>
        <details id="servicios">
          <summary>Qué hacemos</summary>
          {SERVICES.map(({ title, text }) => (
            <p key={title}>
              <b>{title}.</b> {text}
            </p>
          ))}
        </details>
      </section>
      <Closing />
    </div>
  );
}
