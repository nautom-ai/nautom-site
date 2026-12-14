import Link from "next/link";
import type { ReactNode } from "react";
import { Label } from "./ui";

// El contenido y el ancla de WhatsApp Business se conservan para la verificación de Meta.
function ChatIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`flex-none ${className}`}
    >
      <path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

const waPoints = [
  {
    title: "Tu número, tu cuenta.",
    text: "Cada cliente conecta su propio número de WhatsApp Business. Gracias a la coexistencia, sigue usando la app en el celular como siempre.",
  },
  {
    title: "Avisos operativos.",
    text: "La plataforma envía mensajes de plantilla aprobados: confirmaciones, recordatorios, links personales y novedades de cada reserva o compra.",
  },
  {
    title: "Asistente + tu equipo.",
    text: "Un asistente responde las consultas de tus clientes en nombre de tu negocio y deriva a tu equipo cuando hace falta una persona.",
  },
  {
    title: "Datos solo para el servicio.",
    text: "Los datos se usan únicamente para prestarle el servicio a cada cliente. Nunca se venden ni se usan para publicidad ni para entrenar modelos propios.",
  },
];

const waNow = [
  {
    name: "Locker Company",
    domain: "the-locker-company.com",
    text: "Cada persona que compra un locker recibe por WhatsApp su número de locker, su código y su link personal, y un asistente deriva al staff cuando hace falta.",
  },
  {
    name: "Nautom Alojamientos",
    domain: "alojamientos.nautom.com",
    text: "En nombre de cada alojamiento que usa la plataforma, un asistente responde a los huéspedes, envía cotizaciones y registra reservas desde la cuenta de WhatsApp Business de ese alojamiento. El equipo ve y responde las conversaciones desde el panel o el celular.",
  },
];

function LegalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="text-ink underline decoration-1 underline-offset-[3px] hover:decoration-2"
    >
      {children}
    </Link>
  );
}

export default function WhatsAppBusiness() {
  return (
    <section className="on-light bg-surface pb-sec text-ink" aria-labelledby="wa-title">
      <div className="wrap">
        <div
          id="whatsapp"
          role="region"
          aria-labelledby="wa-title"
          className="mt-[clamp(32px,4vw,48px)] grid grid-cols-1 gap-x-[clamp(32px,4.4vw,64px)] gap-y-8 rounded border border-line bg-white p-[clamp(22px,3.2vw,44px)] [grid-template-areas:'head'_'now'_'points'_'data'] rail:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] rail:[grid-template-areas:'head_points'_'now_now'_'data_data']"
        >
          <div className="min-w-0 [grid-area:head]">
            <p className="flex items-center gap-2.5 text-accent-700">
              <ChatIcon />
              <Label as="span" tone="surface" copper>
                WhatsApp Business
              </Label>
            </p>
            <h3
              id="wa-title"
              className="mt-3.5 max-w-[26ch] font-mono text-[clamp(21px,1.9vw,25px)] leading-[1.22] font-bold tracking-[-0.015em] text-ink"
            >
              WhatsApp Business, dentro de los productos que operamos.
            </h3>
            <p className="mt-3.5 text-base leading-[1.6] text-ink-2">
              Nautom actúa como proveedor de tecnología: construimos y operamos la integración con
              la plataforma de WhatsApp Business en nombre de cada negocio, dentro de los productos
              que desarrollamos para ellos.
            </p>
          </div>

          <ul className="grid grid-cols-2 content-start gap-x-8 gap-y-7 [grid-area:points] max-sm:grid-cols-1 max-sm:gap-y-5">
            {waPoints.map(({ title, text }) => (
              <li key={title} className="min-w-0 border-t border-line pt-3.5">
                <h4 className="text-base leading-[1.55] font-semibold tracking-[-0.005em] text-ink">
                  {title}
                </h4>
                <p className="mt-1.5 text-[14.5px] leading-[1.6] text-ink-2">{text}</p>
              </li>
            ))}
          </ul>

          <div className="grid min-w-0 grid-cols-1 gap-x-[clamp(32px,4.4vw,64px)] gap-y-4 border-t border-line pt-[22px] [grid-area:now] rail:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <p className="max-w-[24ch] font-mono text-[17px] leading-[1.35] font-bold tracking-[-0.01em] text-ink">
              Lo integramos en Locker Company y Nautom Alojamientos.
            </p>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-4 max-sm:grid-cols-1">
              {waNow.map(({ name, domain, text }) => (
                <li key={name} className="min-w-0 text-[14.5px] leading-[1.55] text-ink-2">
                  <b className="mb-1 block font-mono text-[13px] font-bold text-accent-700">
                    {name}{" "}
                    <span className="block font-normal whitespace-nowrap text-[12px] text-ink-3">
                      {domain}
                    </span>
                  </b>
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <p className="min-w-0 border-t border-line pt-[18px] text-sm leading-[1.6] text-ink-2 [grid-area:data]">
            <b className="font-semibold text-ink">Qué datos tratamos.</b> El número de teléfono y el
            nombre de perfil de quien escribe o recibe mensajes, el contenido de los mensajes y su
            estado (enviado, entregado, leído o fallido). Cada negocio es responsable de los datos de
            sus clientes y nosotros los tratamos por su cuenta. Más detalle en la{" "}
            <LegalLink href="/privacidad">Política de privacidad</LegalLink>, cómo pedir la{" "}
            <LegalLink href="/privacidad#eliminacion">eliminación de datos</LegalLink> y los{" "}
            <LegalLink href="/terminos">Términos y condiciones</LegalLink>.
          </p>
        </div>
      </div>
    </section>
  );
}
