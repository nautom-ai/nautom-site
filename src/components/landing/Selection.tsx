"use client";

import { useEffect, useState, type ReactNode } from "react";

// Todos los ejemplos comparten la misma entrada del historial. WebKit limita sus
// escrituras, así que agrupamos los arrastres y dejamos margen para la navegación.
const recentWrites: number[] = [];
let pending: { from: string; url: URL; timer: number } | undefined;

function cancelPending() {
  if (!pending) return;
  window.clearTimeout(pending.timer);
  pending = undefined;
  window.removeEventListener("pagehide", cancelPending);
  window.removeEventListener("popstate", cancelPending);
  window.removeEventListener("hashchange", cancelPending);
}

// Solo guardamos opciones públicas de la demo. El estado del formulario nunca entra en la URL.
export function updateExample(
  section: string,
  fields: Record<string, string | null>,
  mode: "discrete" | "continuous" = "discrete",
) {
  const from = location.href;
  const url = pending?.from === from ? pending.url : new URL(from);
  cancelPending();
  for (const [key, value] of Object.entries(fields)) {
    if (value === null) url.searchParams.delete(key);
    else url.searchParams.set(key, value);
  }
  url.hash = section;
  if (url.href === from) return;

  function save() {
    cancelPending();
    if (location.href !== from) return;
    try {
      // Conservamos la entrada de Next para que no procese el cambio como otra navegación.
      window.history.replaceState(window.history.state, "", url);
    } catch (error) {
      // Si el navegador restringe el historial, el simulador sigue funcionando en memoria.
      if (!(error instanceof DOMException && error.name === "SecurityError")) throw error;
    }
    recentWrites.push(performance.now());
  }

  const now = performance.now();
  while (recentWrites.length && recentWrites[0] < now - 15_000) recentWrites.shift();
  if (mode === "discrete" && recentWrites.length < 30) {
    save();
    return;
  }

  pending = { from, url, timer: window.setTimeout(save, 500) };
  window.addEventListener("pagehide", cancelPending);
  window.addEventListener("popstate", cancelPending);
  window.addEventListener("hashchange", cancelPending);
}

export function useExample<T>(fallback: T, read: (params: URLSearchParams) => T) {
  const [value, setValue] = useState(fallback);
  useEffect(() => {
    const sync = () => setValue(read(new URLSearchParams(location.search)));
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [read]);
  return [value, setValue] as const;
}

type Choice = { id: string; name: string };
export function Choices({
  choices,
  selected,
  onChange,
  label,
  controls,
  className,
}: {
  choices: readonly Choice[];
  selected: string;
  onChange: (key: string) => void;
  label: string;
  controls: string;
  className: string;
}) {
  return (
    <div role="group" className={className} aria-label={label}>
      {choices.map(({ id, name }, i) => (
        <button
          key={id}
          type="button"
          aria-pressed={selected === id}
          aria-controls={controls}
          onClick={() => onChange(id)}
          onKeyDown={(e) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            e.preventDefault();
            const dest = (i + (e.key === "ArrowLeft" ? -1 : 1) + choices.length) % choices.length;
            const group = e.currentTarget.parentElement;
            group?.querySelectorAll("button")[dest].focus({ preventScroll: true });
            onChange(choices[dest].id);
          }}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

const readCase = (params: URLSearchParams) => params.get("caso");

export function CaseSelector({ cases }: { cases: (Choice & { view: ReactNode })[] }) {
  const [key, select] = useExample(null, readCase);
  const active = cases.find((c) => c.id === key) ?? cases[0];
  return (
    <section id="casos" className="wrap band">
      <div className="section-top">
        <h2>
          Casos reales<span>.</span>
        </h2>
        <Choices
          choices={cases}
          selected={active.id}
          controls="case-view"
          className="browse"
          label="Elegí un caso"
          onChange={(caso) => {
            select(caso);
            updateExample("casos", { caso });
          }}
        />
      </div>
      <div aria-live="polite" id="case-view">
        {active.view}
      </div>
    </section>
  );
}
