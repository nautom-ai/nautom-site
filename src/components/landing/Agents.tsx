"use client";

import Image from "next/image";
import { agents } from "./examples";
import { Icon } from "./Shared";
import { Choices, updateExample, useExample } from "./Selection";

function readAgent(params: URLSearchParams) {
  const agent = agents.find((a) => a.id === params.get("agente")) ?? agents[0];
  const index = Number(params.get("escenario"));
  return { agent, index: agent.states[index] ? index : 0 };
}

export default function Agents() {
  const [{ agent, index }, setDemo] = useExample({ agent: agents[0], index: 0 }, readAgent);
  const { id, name, source, reference, rule, value, states } = agent;
  const [, request, context, result, decision, sourceValue] = states[index];
  function change(key: string, nextIndex = 0) {
    const next = agents.find((a) => a.id === key);
    if (!next) return;
    setDemo({ agent: next, index: nextIndex });
    updateExample("agentes", { agente: key, escenario: nextIndex ? String(nextIndex) : null });
  }
  return (
    <section className="demo" id="agentes" aria-labelledby="agents-title">
      <div className="wrap">
        <h2 id="agents-title">
          Agentes en acción<span>.</span>
        </h2>
        <Choices
          label="Elegí una tarea"
          choices={agents}
          selected={id}
          className="agent-nav"
          controls="example"
          onChange={change}
        />
        <div id="example">
          <div className="experiment">
            <div className="source">
              <div className="order">
                <span>{source}</span>
                <p>{request}</p>
              </div>
              <div className="file">
                <Icon>
                  <path d="M5 2h9l5 5v15H5zM14 2v5h5M8 13h8m-8 4h6" />
                </Icon>
                {reference}
              </div>
              <div className="item">
                <b>{rule}</b>
                <strong>{sourceValue ?? value}</strong>
              </div>
            </div>
            <div className="machine">
              <svg
                className="wires"
                viewBox="0 0 400 120"
                preserveAspectRatio="none"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
              >
                <path d="M0 16H42C82 16 58 60 106 60H278C323 60 308 16 348 16H400M0 60H400M0 104H42C82 104 58 60 106 60H278C323 60 308 104 348 104H400" />
                <path className="pulse" key={id + index} d="M0 60H400" />
              </svg>
              <Image src="/images/agentes/lector.webp" alt="" width={720} height={720} unoptimized />
            </div>
            <div className="quote" role="status" aria-atomic="true">
              <div className="receipt">
                <Image width={38} height={20} alt="Nautom" src="/isotipo-white-copper.svg" />
                Agente de {name.toLowerCase()}
              </div>
              <div className="result" key={id + index}>
                <p>{context}</p>
                <strong>{result}</strong>
                <span>{decision}</span>
              </div>
            </div>
          </div>
          <div className="controls">
            <fieldset aria-label="Probá otra situación">
              {states.map(([label], i) => (
                <label key={label}>
                  <input
                    type="radio"
                    name={id}
                    value={i}
                    checked={index === i}
                    onChange={() => change(id, i)}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </fieldset>
            <small>Simulación con datos ficticios</small>
          </div>
        </div>
      </div>
    </section>
  );
}
