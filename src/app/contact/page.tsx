"use client";

import { useRef, useState, type FormEvent } from "react";
import { Arrow } from "@/components/landing/Shared";

type Status = "editing" | "review" | "sending" | "sent" | "error";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("editing");
  const review = useRef<HTMLHeadingElement>(null);
  const message = useRef<HTMLTextAreaElement>(null);
  const sending = useRef(false);

  function editField(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.currentTarget;
    e.currentTarget.setCustomValidity(value.trim() ? "" : "Completá este campo.");
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "editing") {
      setStatus("review");
      requestAnimationFrame(() => review.current?.focus());
      return;
    }
    if (sending.current || status === "sent") return;
    sending.current = true;
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus(response.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  return (
    <div className="landing">
      <section className="wrap inside split">
        <div>
          <h1>
            Contanos
            <br />
            tu caso<span>.</span>
          </h1>
          <p className="sub">
            ¿Qué tarea le saca tiempo a tu equipo? Coordinamos una charla de 30 minutos para ver si tiene
            sentido automatizarla.
          </p>
        </div>
        {status === "sent" ? (
          <p role="status" className="sub">
            Gracias por escribirnos. Recibimos tu consulta.
          </p>
        ) : (
          <form className="form" method="post" onSubmit={submit}>
            <div hidden={status !== "editing"}>
              <p>Podés revisar el mensaje antes de enviarlo.</p>
              <label htmlFor="name">Nombre</label>
              <input
                required
                id="name"
                name="name"
                autoComplete="name"
                value={form.name}
                onChange={editField}
              />
              <label htmlFor="email">Email</label>
              <input
                required
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={editField}
              />
              <label htmlFor="message">¿Cómo lo resuelven hoy?</label>
              <textarea
                required
                ref={message}
                id="message"
                name="message"
                rows={4}
                value={form.message}
                onChange={editField}
                placeholder="Por ejemplo, cada mañana cruzamos dos planillas…"
              />
              <button className="button" type="submit">
                Revisar mensaje <Arrow />
              </button>
            </div>
            {status !== "editing" && (
              <div id="draft">
                <h2 ref={review} tabIndex={-1}>
                  Tu borrador
                </h2>
                <p>
                  {form.name}
                  {"\n"}
                  {form.email}
                  {"\n\n"}
                  {form.message}
                </p>
                {status === "error" && (
                  <p role="alert">No pudimos enviar el mensaje. Revisá los datos o volvé a intentar.</p>
                )}
                <div className="actions">
                  <button className="button" type="submit" disabled={status === "sending"}>
                    {status === "sending" ? "Enviando…" : "Enviar consulta"}
                  </button>
                  <button
                    type="button"
                    disabled={status === "sending"}
                    onClick={() => {
                      setStatus("editing");
                      requestAnimationFrame(() => message.current?.focus());
                    }}
                  >
                    Seguir editando
                  </button>
                </div>
              </div>
            )}
          </form>
        )}
      </section>
    </div>
  );
}
