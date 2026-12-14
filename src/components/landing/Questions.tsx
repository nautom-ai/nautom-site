"use client";

import { useEffect } from "react";
import { FAQ_ITEMS } from "@/lib/faq";
import { Icon } from "./Shared";
import { updateExample, useExample } from "./Selection";

const readQuestion = (params: URLSearchParams) => params.get("pregunta");

// Enlaces históricos de la portada que ahora tienen una página propia.
const destinations = new Map([
  ["#productos", "/productos"],
  ["#products", "/productos"],
  ["#whatsapp", "/productos#whatsapp"],
  ["#equipo", "/about"],
  ["#about", "/about"],
]);

export default function Questions() {
  const [selected, setSelected] = useExample(null, readQuestion);
  useEffect(() => {
    const redirect = () => {
      const url = destinations.get(location.hash);
      if (url) location.replace(url);
    };
    redirect();
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, []);
  return (
    <section className="band wrap split" id="preguntas" aria-labelledby="faq-title">
      <h2 id="faq-title">
        Antes de <br />
        empezar<span>.</span>
      </h2>
      <div className="questions">
        {FAQ_ITEMS.map(({ q, a }, i) => {
          const id = `faq-${i + 1}`;
          return (
            <details key={q} name="faq" id={id} open={id === selected}>
              <summary
                onClick={(e) => {
                  e.preventDefault();
                  const next = selected === id ? null : id;
                  setSelected(next);
                  updateExample("preguntas", { pregunta: next });
                }}
              >
                {q}
                <Icon>
                  <path d="M5 12h14M12 5v14" />
                </Icon>
              </summary>
              <p>{a}</p>
            </details>
          );
        })}
      </div>
    </section>
  );
}
