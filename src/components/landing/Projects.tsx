import { Alias } from "@/components/home/ui";
import { CaseSelector } from "./Selection";
import { Arrow, Icon, TextLink } from "./Shared";

const check = (
  <Icon size={18}>
    <path d="m4 12 5 5L20 6" />
  </Icon>
);
const plane = (
  <Icon size={27}>
    <path d="m3 10 6 1 3-9h2l-1 9h7a2 2 0 0 1 0 3h-7l1 8h-2l-3-8H6l-3 2H2l1-3-1-3Z" />
  </Icon>
);
const calendar = (
  <Icon size={22}>
    <rect x="4" y="6" width="16" height="15" rx="2" />
    <path d="M4 11h16M8 3v6M16 3v6M8 15h1m3 0h1m3 0h1M8 18h1m3 0h1" />
  </Icon>
);
function Stop({ x, y }: { x: number; y: number }) {
  return (
    <circle cx={x} cy={y} r="7" fill="var(--color-surface)" stroke="var(--copper)" strokeWidth="4" />
  );
}

// Ejemplos gráficos con datos de muestra. No se incluyen pantallas de clientes.
const visuals = {
  viaje: (
    <div className="boarding">
      <div className="pass-top">
        <span>Itinerario</span>
        {plane}
        <span>Ida y vuelta</span>
      </div>
      <div className="flight">
        <div>
          <b>AEP</b>Buenos Aires
        </div>
        <span>{plane}</span>
        <div>
          <b>BRC</b>Bariloche
        </div>
      </div>
      <div className="flight-info">
        <span>
          Ida<b>18 nov</b>
        </span>
        <span>
          Vuelta<b>24 nov</b>
        </span>
        <span>
          Estadía<b>6 noches</b>
        </span>
      </div>
      <div className="stub">
        <i></i>
        {check} Datos extraídos
      </div>
    </div>
  ),
  cobro: (
    <div className="paper-trail">
      <div className="voucher">
        <div className="doc-head">{check} Cobranza</div>
        <b>$ 24.000</b>
        <small>Pago registrado</small>
      </div>
      <div className="invoice">
        <div className="doc-head">
          Factura <span>01</span>
        </div>
        <div>Servicio mensual</div>
        <div className="sum">
          Total <b>$ 24.000</b>
        </div>
        <strong>Emitida</strong>
      </div>
    </div>
  ),
  ruta: (
    <div className="dispatch">
      <div className="map">
        <svg viewBox="0 0 400 145" aria-hidden="true" fill="none">
          <path
            className="roads"
            d="M0 43L400 119M0 5L400 81M0 81L333 145M0 119L135 145M167 0L400 44 M31 0L2 145 M93 0L64 145M155 0L126 145 M217 0L188 145M279 0L250 145 M341 0L312 145 M403 0L374 145"
          />
          <path
            d="M49 144L68 51Q69 44 76 45L209 71Q216 72 218 65L224 34Q226 27 234 29L346 51"
            stroke="var(--copper)"
            strokeWidth="5"
          />
          <Stop x={90} y={48} />
          <Stop x={216} y={70} />
          <Stop x={346} y={51} />
        </svg>
        <span>Ruta 12</span>
      </div>
      <div className="run">
        <div>
          <small>Plan del día</small>
          <s>Chofer A</s>
        </div>
        <Arrow />
        <div>
          <small>Reparto realizado</small>
          <b>Chofer B</b>
        </div>
      </div>
      <div className="assignment">{check} Reclamo asignado al chofer B</div>
    </div>
  ),
  foro: (
    <div className="attendance">
      <div className="doc-head">
        Asistencia <span>Últimos seis encuentros</span>
      </div>
      {["111011", "110000", "011111", "111101"].map((row, i) => (
        <div key={i} className={i === 1 ? "att-row highlight" : "att-row"}>
          <span>Miembro {"ABCD"[i]}</span>
          {[...row].map((v, j) => (
            <i
              key={j}
              role="img"
              className={v === "1" ? "" : "absent"}
              aria-label={v === "1" ? "Presente" : "Ausente"}
            />
          ))}
        </div>
      ))}
      <div className="legend">
        <i></i>Presente <i className="absent"></i>Ausente
      </div>
    </div>
  ),
  locker: (
    <div className="ticket">
      <div className="doc-head">
        Festival <span>Sector B</span>
      </div>
      <div className="bank">
        {[56, 57, 58, 59, 60].map((n) => (
          <span key={n} className={n === 58 ? "lit" : ""}>
            {n}
          </span>
        ))}
      </div>
      <p>{check} Pago confirmado · Locker 58 asignado</p>
    </div>
  ),
  agenda: (
    <div className="calendar">
      <div className="doc-head">
        {calendar} Mayo <span>Reservas</span>
      </div>
      <div className="week">
        {[6, 7, 8, 9, 10, 11, 12].map((n) => (
          <span key={n}>{n}</span>
        ))}
        <b>Doble · 2 noches</b>
        <em>Limpieza</em>
      </div>
    </div>
  ),
  caja: (
    <div className="balance">
      <small>Saldo al cierre</small>
      <b>$ 86.000</b>
      <svg viewBox="0 0 400 105" aria-hidden="true">
        <path d="M0 20H400M0 50H400M0 80H400" stroke="var(--color-line)" strokeDasharray="4 5" />
        <path
          d="M5 90L71 60 136 75 210 37 272 50 334 26 392 10"
          stroke="var(--color-primary-mid)"
          strokeWidth="4"
          fill="none"
        />
        <Stop x={392} y={10} />
      </svg>
      <div>
        <span>
          Saldo inicial<b>$ 50.000</b>
        </span>
        <span>
          Ingresos<b>+ $ 48.000</b>
        </span>
        <span>
          Egresos<b>− $ 12.000</b>
        </span>
      </div>
    </div>
  ),
};
type Project = {
  id: keyof typeof visuals;
  anchor: string;
  name: string;
  title: string;
  description: string;
  detail?: string;
};
const cases: Project[] = [
  {
    id: "viaje",
    anchor: "c-alt",
    name: "Altis Viajes",
    title: "Del PDF a la propuesta.",
    description:
      "La IA lee el itinerario. La agencia arma una propuesta que el viajero puede aceptar desde un enlace.",
    detail:
      "La agencia también extrae datos de facturas y liquidaciones de operadores y sigue el saldo de cada viaje.",
  },
  {
    id: "cobro",
    anchor: "c-imp",
    name: "Impacto Positivo",
    title: "La factura sale sola.",
    description:
      "Impacto+ conecta la cobranza con la facturación mensual de una operación con más de 2.000 servicios activos.",
    detail: "El equipo gestiona visitas, precios y pendientes de facturación en el mismo sistema.",
  },
  {
    id: "ruta",
    anchor: "c-jum",
    name: "El Jumillano",
    title: "¿Quién hizo el reparto?",
    description: "Si cambia el chofer, el sistema asigna el reclamo a quien hizo la ruta ese día.",
    detail:
      "En unos 190 repartos diarios, el sistema cruza las rutas con las fichadas y frena la liquidación si hay diferencias por revisar.",
  },
  {
    id: "foro",
    anchor: "c-pul",
    name: "Peerforum",
    title: "¿Quién dejó de venir?",
    description: "Pulse cruza asistencia y participación para que el equipo sepa a qué miembros llamar.",
    detail:
      "El equipo puede ver las confirmaciones de cada foro y organizar el seguimiento según el riesgo de baja.",
  },
];
const products: Project[] = [
  {
    id: "locker",
    anchor: "p-loc",
    name: "Locker Company",
    title: "Del QR al locker.",
    description: "El público escanea, paga y recibe el número y el código del locker por WhatsApp.",
  },
  {
    id: "agenda",
    anchor: "p-alo",
    name: "Nautom Alojamientos",
    title: "Un calendario para el equipo.",
    description:
      "El asistente atiende consultas por WhatsApp. El equipo coordina las reservas y la limpieza desde el mismo sistema.",
  },
  {
    id: "caja",
    anchor: "p-ges",
    name: "Nautom Gestión",
    title: "La caja del día.",
    description:
      "El equipo ve el saldo de cada cuenta, sigue el flujo de fondos y concilia movimientos con el banco.",
  },
];

function Showcase({ project, preview = false }: { project: Project; preview?: boolean }) {
  const { id, anchor, title, name, description, detail } = project;
  const Heading = preview ? "h3" : "h2";
  return (
    <article id={preview ? undefined : anchor} className="showcase">
      <div className="copy">
        <p className="maker">{name}</p>
        <Heading>
          {title.slice(0, -1)}
          <span>{title.slice(-1)}</span>
        </Heading>
        <p>{description}</p>
        {preview ? (
          <TextLink href={`/casos#${anchor}`}>Ver el caso</TextLink>
        ) : (
          detail && <p className="more">{detail}</p>
        )}
      </div>
      <figure className={`stage ${id}`}>
        {visuals[id]}
        <figcaption>Recreación con datos ficticios</figcaption>
      </figure>
    </article>
  );
}

export function CaseExamples() {
  return (
    <CaseSelector
      cases={cases.map((project) => ({
        id: project.id,
        name: project.name,
        view: <Showcase project={project} preview />,
      }))}
    />
  );
}

export function Catalog({ type }: { type: "casos" | "productos" }) {
  const showCases = type === "casos";
  const projects = showCases ? cases : products;
  return (
    <section id={type} className="wrap catalog">
      <Alias id={showCases ? "cases" : "products"} />
      <h1>
        {showCases ? "Casos reales" : "Productos"}
        <span>.</span>
      </h1>
      <nav className="jump" aria-label="Ir a un proyecto">
        {projects.map((p) => (
          <TextLink key={p.id} href={"#" + p.anchor}>
            {p.name}
          </TextLink>
        ))}
      </nav>
      {projects.map((project) => (
        <Showcase key={project.id} project={project} />
      ))}
    </section>
  );
}
