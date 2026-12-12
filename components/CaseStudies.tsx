"use client";

import { useState } from "react";
import Image from "next/image";
import { caseStudies } from "@/lib/data";

export default function CaseStudies() {
  const [activeId, setActiveId] = useState(caseStudies[0].id);
  const active = caseStudies.find((c) => c.id === activeId) ?? caseStudies[0];

  return (
    <div>
      <div className="case-tabs" role="tablist" aria-label="Choisir une étude de cas">
        {caseStudies.map((study) => (
          <button
            key={study.id}
            type="button"
            role="tab"
            aria-selected={study.id === activeId}
            className={`case-tab${study.id === activeId ? " is-active" : ""}`}
            onClick={() => setActiveId(study.id)}
          >
            {study.tabLabel}
          </button>
        ))}
      </div>

      <article className={`case-card accent-${active.accent}`} key={active.id}>
        <div className="case-main">
          <p className="case-sector">{active.sector}</p>
          <h3>{active.client}</h3>
          <p className="case-period">Période : {active.period}</p>

          <div className="case-block">
            <h4>Le problème au départ</h4>
            <p>{active.problem}</p>
          </div>

          <div className="case-block">
            <h4>Ce qui a été fait</h4>
            <ul className="check-list">
              {active.actions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="case-side">
          <div className="results-table" aria-label="Résultats avant après">
            <div className="results-head">
              <span>Résultat</span><span>Avant</span><span>Après</span>
            </div>
            {active.results.map((row) => (
              <div className="results-row" key={row.label}>
                <span>{row.label}</span>
                <span>{row.before}</span>
                <strong>{row.after}</strong>
              </div>
            ))}
          </div>
          <p className="results-note">
            Remplissez uniquement avec des chiffres relevés dans Meta Business Suite,
            TikTok ou vos messages. Précisez la période, sinon le chiffre ne veut rien dire.
          </p>

          {active.image && (
            <div className="case-shot">
              <Image
                src={active.image}
                alt={active.imageAlt ?? active.client}
                fill
                sizes="(min-width: 900px) 360px, 90vw"
              />
            </div>
          )}
          <div className="screenshot-box" role="note" aria-label="Visuel du projet">
            <span className="screenshot-icon" aria-hidden="true">▣</span>
            <strong>Visuel réel du projet</strong>
            <p>{active.screenshotNote}</p>
          </div>
        </aside>
      </article>
    </div>
  );
}
