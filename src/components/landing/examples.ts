type Agent = {
  id: string;
  name: string;
  source: string;
  reference: string;
  rule: string;
  value: string;
  states: [
    label: string,
    request: string,
    context: string,
    result: string,
    decision: string,
    sourceValue?: string,
  ][];
};

// Escenarios didácticos. No corresponden a empresas, precios o conversaciones reales.
export const agents = [
  {
    id: "ventas",
    name: "Cotizaciones",
    source: "Pedido por WhatsApp",
    reference: "Lista de precios",
    rule: "Caja de 6 unidades",
    value: "$ 12.000",
    states: [
      [
        "72 unidades",
        "¿Me cotizás 72 unidades?",
        "12 cajas × $ 12.000",
        "$ 144.000",
        "Borrador listo para revisar.",
      ],
      [
        "75 unidades",
        "¿Me cotizás 75 unidades?",
        "El proveedor solo vende cajas cerradas.",
        "¿72 o 78?",
        "Pide confirmación antes de cotizar.",
      ],
      [
        "Sin precio",
        "¿Me cotizás 72 unidades?",
        "Falta el precio de la caja.",
        "Sin cotizar",
        "Le pide la lista vigente a Ventas.",
        "Sin precio",
      ],
    ],
  },
  {
    id: "reservas",
    name: "Reservas",
    source: "Consulta de un huésped",
    reference: "Calendario del hotel",
    rule: "Habitación doble",
    value: "Disponible",
    states: [
      [
        "Con lugar",
        "¿Tienen lugar para dos del 8 al 10 de mayo?",
        "8 al 10 de mayo · 2 noches",
        "Doble libre",
        "Tengo una doble para dos noches. ¿Querés que te la reserve?",
      ],
      [
        "Sin lugar",
        "¿Tienen lugar para dos del 15 al 17 de mayo?",
        "15 al 17 de mayo · Sin disponibilidad",
        "Hotel completo",
        "¿Podés cambiar las fechas o preferís hablar con recepción?",
        "Ocupada",
      ],
    ],
  },
  {
    id: "remitos",
    name: "Remitos",
    source: "Remito escaneado",
    reference: "Recepción de mercadería",
    rule: "Unidad de ingreso",
    value: "Cajas",
    states: [
      [
        "Copia legible",
        "Perfiles × 24 cajas. Herrajes × 08 cajas.",
        "24 de perfiles + 8 de herrajes",
        "32 cajas",
        "Prepara el ingreso para que lo valide el depósito.",
      ],
      [
        "Cifra borrosa",
        "Perfiles × 24 cajas. Herrajes × 0? cajas.",
        "24 cajas de perfiles identificadas.",
        "Falta un dato",
        "Deja el total pendiente y pide revisar los herrajes.",
      ],
    ],
  },
  {
    id: "eventos",
    name: "Eventos",
    source: "Consulta en un festival",
    reference: "Registro de alquiler",
    rule: "Sector B",
    value: "Locker 58",
    states: [
      [
        "Ubicación",
        "Pagué el locker. ¿Dónde lo encuentro?",
        "Alquiler confirmado",
        "Sector B",
        "Tu locker es el 58. Entrá por el acceso principal y seguí los carteles del sector B.",
      ],
      [
        "Puerta trabada",
        "Estoy en el locker y no puedo abrir la puerta.",
        "Comparte el número, el sector y la consulta.",
        "Pasa al equipo",
        "Una persona del evento recibe el pedido de ayuda.",
      ],
    ],
  },
  {
    id: "informes",
    name: "Reuniones",
    source: "Notas de una reunión",
    reference: "Informe de seguimiento",
    rule: "Sección",
    value: "Acuerdos",
    states: [
      [
        "Con acuerdo",
        "Ventas entrega la planilla de pedidos el viernes.",
        "Responsable · Ventas",
        "Para el viernes",
        "Anota la entrega en el borrador del informe.",
      ],
      [
        "Solo una idea",
        "Podríamos armar una planilla. Hay que hablarlo.",
        "Todavía no hay un compromiso.",
        "Por definir",
        "Deja la idea en discusión, sin asignar plazos.",
        "Propuestas",
      ],
    ],
  },
] satisfies Agent[];
