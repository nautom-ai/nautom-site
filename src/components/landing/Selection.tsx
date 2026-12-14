"use client";

import { useEffect, useState, type ReactNode } from "react";

// Solo guardamos opciones públicas de la demo. El estado del formulario nunca entra en la URL.
export function updateExample(section: string, fields: Record<string, string | null>) {
  const url = new URL(window.location.href);
  for (const [key, value] of Object.entries(fields)) {
    if (value === null) url.searchParams.delete(key);
    else url.searchParams.set(key, value);
  }
  url.hash = section;
  if (url.href !== location.href) window.history.replaceState(null, "", url);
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
