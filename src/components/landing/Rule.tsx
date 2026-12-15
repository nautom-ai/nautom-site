"use client";

import { Circuit, TextLink } from "./Shared";
import { updateExample, useExample } from "./Selection";

const listPrice = 100;
const cost = 90;
const limit = (100 * (listPrice - cost)) / listPrice;

function readDiscount(params: URLSearchParams) {
  const n = Number(params.get("descuento") ?? 15);
  return Number.isInteger(n) && n >= 0 && n <= 30 ? n : 15;
}
export default function Rule() {
  const [discount, setDiscount] = useExample(15, readDiscount);
  const price = (listPrice * (100 - discount)) / 100;
  const valid = price >= cost;
  return (
    <section id="como" className="night band">
      <div className="wrap split">
        <div>
          <h2>
            También programamos con agentes<span>.</span>
          </h2>
          <p className="sub">
            Escribimos las reglas de tu negocio y las convertimos en pruebas. Así el agente puede
            detectar si un cambio rompe alguna.
          </p>
          <TextLink href="/about">Conocé al equipo</TextLink>
        </div>
        <div className="testbench">
          <div className="bench-head">
            <Circuit /> Prueba de una regla <small>Simulación</small>
          </div>
          <h3>Descuento mayorista</h3>
          <p>Probá un descuento sin vender por debajo del costo.</p>
          <div className="slider">
            <label htmlFor="rebate">Descuento</label>
            <output htmlFor="rebate">{discount} %</output>
          </div>
          <input
            id="rebate"
            type="range"
            min="0"
            max="30"
            step="1"
            value={discount}
            aria-valuetext={discount + " por ciento"}
            aria-describedby="limits"
            onChange={(e) => {
              setDiscount(e.currentTarget.valueAsNumber);
              updateExample("como", { descuento: e.currentTarget.value }, "continuous");
            }}
          />
          <div id="limits">
            <span>
              Precio de lista <b>$ {listPrice}</b>
            </span>
            <span>
              Costo <b>$ {cost}</b>
            </span>
          </div>
          <div className={valid ? "outcome valid" : "outcome"} role="status">
            <span className="lamp" />
            <div>
              <b>{valid ? "Prueba superada" : "Cambio frenado"}</b>
              <p>
                El precio final de $ {price}{" "}
                {valid
                  ? "cubre el costo."
                  : `queda por debajo del costo. El descuento máximo es ${limit} %.`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
