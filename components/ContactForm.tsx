"use client";

import { useMemo, useState } from "react";
import { profile } from "@/lib/data";

export default function ContactForm() {
  const [business, setBusiness] = useState("");
  const [network, setNetwork] = useState("Facebook");
  const [need, setNeed] = useState("Gestion régulière de mes pages");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const draft = useMemo(() => {
    const lines = [
      `Bonjour Maria, je vous contacte depuis votre portfolio.`,
      business.trim() ? `Mon ONG : ${business.trim()}.` : null,
      `Réseau prioritaire : ${network}.`,
      `Mon besoin : ${need}.`,
      message.trim() ? `Précisions : ${message.trim()}` : null,
      `Merci de me dire comment vous pouvez m’aider, à Brazzaville ou à distance.`,
    ].filter(Boolean);
    return lines.join("\n");
  }, [business, network, need, message]);

  const whatsappHref = `${profile.whatsappLink}?text=${encodeURIComponent(draft)}`;

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="contact-grid">
      <div className="contact-infos">
        <div className="contact-line">
          <span>WhatsApp</span>
          <strong>
            <a href={profile.whatsappLink} target="_blank" rel="noreferrer">
              {profile.whatsapp}
            </a>
          </strong>
        </div>
        <div className="contact-line">
          <span>Email</span>
          <strong>{profile.email}</strong>
        </div>
        <div className="contact-line">
          <span>Zone d’intervention</span>
          <strong>Brazzaville &amp; à distance</strong>
        </div>
        <div className="contact-line">
          <span>Délai de réponse</span>
          <strong>{profile.responseTime}</strong>
        </div>
        <div className="contact-line">
          <span>Disponibilité</span>
          <strong>{profile.availability}</strong>
        </div>
        <p className="contact-note">
          Votre ONG organise un événement, lance une campagne ou cherche des
          partenaires ? Dites-moi en deux phrases votre cause et qui vous voulez
          toucher. Je vous réponds avec une première idée, sans vous engager.
        </p>
      </div>

      <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
        <label>
          Votre ONG
          <input
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            placeholder="Ex. ONG d’insertion des jeunes — événement à Brazzaville…"
            autoComplete="organization"
          />
        </label>

        <label>
          Réseau à travailler en priorité
          <select value={network} onChange={(e) => setNetwork(e.target.value)}>
            <option>Facebook</option>
            <option>TikTok</option>
            <option>LinkedIn</option>
            <option>Plusieurs réseaux</option>
            <option>Je ne sais pas encore</option>
          </select>
        </label>

        <fieldset>
          <legend>De quoi avez-vous besoin ?</legend>
          <div className="need-options">
            {[
              "Gestion régulière de mes pages",
              "Calendrier + visuels",
              "Vidéos courtes (TikTok / Facebook)",
              "Publicité Meta",
              "Modération des messages",
              "Autre / à discuter",
            ].map((option) => (
              <label key={option} className={`need-option${need === option ? " is-active" : ""}`}>
                <input
                  type="radio"
                  name="need"
                  value={option}
                  checked={need === option}
                  onChange={() => setNeed(option)}
                />
                {option}
              </label>
            ))}
          </div>
        </fieldset>

        <label>
          Votre message
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ex. Notre prochain événement est dans un mois et notre page est inactive depuis deux mois…"
            rows={4}
          />
        </label>

        <div className="draft-box" aria-live="polite">
          <span>Votre message, prêt à envoyer :</span>
          <pre>{draft}</pre>
        </div>

        <div className="form-actions">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="btn btn-coral"
          >
            Envoyer sur WhatsApp →
          </a>
          <button type="button" className="btn btn-ghost" onClick={copyDraft}>
            {copied ? "Message copié ✓" : "Copier le message"}
          </button>
          <p>
            Le message ci-dessus s’ouvre tout prêt dans WhatsApp, au{" "}
            {profile.whatsapp}.
          </p>
        </div>
      </form>
    </div>
  );
}
