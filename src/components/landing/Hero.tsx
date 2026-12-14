import Image from "next/image";
import { Circuit, Icon, TextLink } from "./Shared";

const brands = [
  ["IVESS · El Jumillano", "ivess-logo-footer.svg", 78, 42],
  ["Peerforum", "peerforum.png", 110, 24],
  ["Integra Groupe", "integra.png", 72, 48],
  ["KeepSmiling", "keepsmiling.svg", 92, 30],
  ["YPF Gas", "ypf-gas2.png", 60, 42],
  ["Avenida Más", "avenida+_logo_dark.png", 79, 29],
  ["Visible", "visible.svg", 108, 23],
  ["Altis Viajes", "altis.png", 68, 68],
  ["Lecker", "lecker.svg", 96, 27],
  ["Impacto Positivo", "Impacto%20Positivo_IsoLogotipo-02.png", 105, 40],
] as const;

export default function Hero() {
  return (
    <>
      <section className="hero night" id="inicio" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="intro">
            <div className="signal">
              <Circuit />
              Infraestructura a medida
            </div>
            <h1 id="hero-title">
              Agentes de IA
              <br />
              para tu PyME<span>.</span>
            </h1>
            <p>
              Cotizan pedidos, toman reservas y leen remitos con tus sistemas y las reglas de tu negocio.
            </p>
            <div className="actions">
              <a className="button" href="#agentes">
                <Icon size={18}>
                  <path
                    d="M6 4a1 1 0 0 1 1.5-.86l13 8a1 1 0 0 1 0 1.72l-13 8A1 1 0 0 1 6 20Z"
                    fill="currentColor"
                    stroke="none"
                  />
                </Icon>{" "}
                Probar agentes
              </a>
              <TextLink href="#casos">Ver casos reales</TextLink>
            </div>
          </div>
          <figure className="model">
            <div className="diorama">
              <Image
                className="factory"
                width={1402}
                height={1122}
                preload
                unoptimized
                src="/images/agentes/distribuidora.webp"
                alt="Maqueta de una distribuidora de agua con las oficinas, el depósito y los camiones conectados por líneas de cobre."
              />
              <svg className="routes" viewBox="0 0 1402 1122" aria-hidden="true">
                <path d="M248 958V884Q248 873 262 870L526 827Q535 826 535 818V793Q535 782 509 772" />
                <path d="M272 966V895Q272 883 286 880L551 833Q562 831 562 819L562 809Q562 800 578 797L724 767Q751 760 732 748L694 728" />
                <path d="M1133 613L1218 640Q1239 647 1205 660Q1195 663 1195 678V717Q1195 728 1183 733L1125 755Q1115 759 1108 757" />
              </svg>
            </div>
          </figure>
        </div>
      </section>
      <section className="roster night" aria-label="Clientes">
        <div className="wrap">
          <p>Trabajamos con</p>
          <ul>
            {brands.map(([name, src, width, height]) => (
              <li key={name}>
                <Image
                  src={`/images/logos/${src}`}
                  width={width}
                  height={height}
                  alt={name}
                  unoptimized
                />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
