import { LINKEDIN_URL, SITE_URL } from "@/lib/site";
import { SERVICES } from "@/lib/services";

// /llms.txt (formato de llmstxt.org): resumen en Markdown del sitio para modelos de
// lenguaje. Resume la home y /about: si cambia el copy de qué hace Nautom o de los
// casos, revisalo en el mismo commit. La FAQ no se copia acá: se enlaza.
export const dynamic = "force-static";

const services = SERVICES.map(({ title, text }) => `- **${title}.** ${text}`).join("\n");

const body = `# Nautom

> Nautom construye infraestructura para agentes de IA en PyMEs argentinas. Conecta los sistemas del equipo y convierte las reglas del negocio en pruebas para detectar errores cuando cambia el software.

Juan Gómez Naar e Ignacio Ramognino fundaron Nautom en Buenos Aires en 2023. El estudio también desarrolla y opera productos para clientes y plataformas propias.

## Qué incluye el servicio

${services}

## Casos

- [Altis Viajes](${SITE_URL}/casos#c-alt) usa IA para extraer datos de itinerarios, facturas y liquidaciones. El viajero puede aceptar su propuesta en línea.
- [Impacto Positivo](${SITE_URL}/casos#c-imp) conecta la cobranza con la facturación mensual automática en Impacto+.
- [El Jumillano](${SITE_URL}/casos#c-jum) coordina unos 190 repartos diarios y asigna los reclamos a quien hizo cada ruta.
- [Peerforum](${SITE_URL}/casos#c-pul) usa Pulse para seguir la asistencia y participación de los miembros de sus foros.

## Páginas

- [Inicio](${SITE_URL}/) y [simulaciones](${SITE_URL}/#agentes) de cotizaciones, reservas, remitos, eventos y reuniones. Los datos de los ejemplos son ficticios.
- [Cómo trabajamos](${SITE_URL}/#como) muestra cómo se prueba una regla comercial.
- [Casos](${SITE_URL}/casos) reúne trabajos reales ilustrados con datos ficticios.
- [Productos](${SITE_URL}/productos) incluye Locker Company, Nautom Alojamientos y Nautom Gestión.
- [WhatsApp Business](${SITE_URL}/productos#whatsapp) explica cómo operamos las integraciones en nombre de cada negocio.
- [Preguntas frecuentes](${SITE_URL}/#preguntas) sobre el servicio, plazos, costos y herramientas.
- [Nosotros](${SITE_URL}/about) presenta a los cofundadores.
- [Contacto](${SITE_URL}/contact) permite revisar y enviar una consulta.

## Optional

- [Nautom en LinkedIn](${LINKEDIN_URL})
- [Política de privacidad](${SITE_URL}/privacidad)
- [Términos y condiciones](${SITE_URL}/terminos)
`;

export function GET() {
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
