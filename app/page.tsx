import Image from "next/image";
import Nav from "@/components/Nav";
import CaseStudies from "@/components/CaseStudies";
import Gallery from "@/components/Gallery";
import ContactForm from "@/components/ContactForm";
import {
  profile,
  experiences,
  sectors,
  advantages,
  services,
  processSteps,
  skills,
  testimonials,
} from "@/lib/data";

function SectionTag({ children }: { children: string }) {
  return <p className="section-tag">{children}</p>;
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <Nav />

      <main>
        {/* 1 — ACCUEIL */}
        <section id="accueil" className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-badge">
                <span aria-hidden="true">●</span> {profile.title} · {profile.city}
              </p>
              <h1>
                Vos réseaux sociaux,
                <span className="hl-coral"> enfin réguliers.</span>
              </h1>
              <p className="hero-promise">{profile.promise}</p>
              <p className="hero-intro">{profile.heroIntro}</p>

              <div className="hero-ctas">
                <a href="#contact" className="btn btn-coral btn-large">
                  Discuter de mon projet <span aria-hidden="true">→</span>
                </a>
                <a href="#cas" className="btn btn-ghost btn-large">
                  Voir des exemples de projets
                </a>
              </div>

              <ul className="hero-proof" aria-label="Expériences de Maria Bakekolo">
                {experiences.map((exp) => (
                  <li key={exp.place}>
                    {exp.role} — {exp.place}
                  </li>
                ))}
              </ul>
            </div>

            <div className="hero-photo" aria-label="Emplacement photo de Maria Bakekolo">
              <div className="photo-card">
                <div className="photo-real">
                  <Image
                    src="/Maria.jpeg"
                    alt="Maria Bakekolo, community manager freelance à Brazzaville"
                    fill
                    priority
                    sizes="(min-width: 1000px) 420px, (min-width: 640px) 60vw, 100vw"
                  />
                </div>
                <div className="photo-caption">
                  <strong>Maria BAKEKOLO</strong>
                  <span>Community Manager freelance &amp; Social Media Manager — Brazzaville &amp; à distance</span>
                  <span>{profile.fullName}</span>
                </div>
              </div>

              <div className="sticker sticker-top" aria-hidden="true">
                ONG uniquement
              </div>
              <div className="mini-post mini-post-a" aria-hidden="true">
                <strong>Affiche événement</strong>
                <span>Date + lieu bien visibles</span>
              </div>
              <div className="mini-post mini-post-b" aria-hidden="true">
                <strong>Vidéo · 0:28</strong>
                <span>Orientation des jeunes</span>
              </div>
            </div>
          </div>

          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              {[...sectors, ...sectors, ...sectors, ...sectors].map((s, i) => (
                <span key={i}>{s} <i>✳</i></span>
              ))}
            </div>
          </div>
        </section>

        {/* 2 — À PROPOS (100 mots max) */}
        <section id="apropos" className="section section-soft">
          <div className="container about-grid">
            <div>
              <SectionTag>À propos</SectionTag>
              <h2>Sourire, rigueur,<br />et des pages qui vivent.</h2>
              <div className="about-traits">
                <span>À l’écoute</span>
                <span>Organisée</span>
                <span>Directe et bienveillante</span>
                <span>[à compléter : trait précis]</span>
              </div>
            </div>
            <div className="about-text">
              <p className="about-lead">
                Maria est community manager freelance et social media
                manager à Brazzaville, et aussi à distance. Elle travaille
                uniquement avec des ONG.
              </p>
              <p>
                Elle les aide à publier régulièrement sans y passer leurs
                soirées. Son travail : prévoir les contenus, créer des
                affiches d’événements et d’appels à partenaires, monter des
                vidéos courtes et répondre à la communauté.
              </p>
              <p>
                Sa conviction est simple : mieux vaut trois publications
                utiles par semaine que dix publications au hasard.
              </p>
              <p className="about-note">
                Formation : {profile.formationPlaceholder}
              </p>

              <h3 className="experience-title">Mon parcours</h3>
              <ul className="experience-list">
                {experiences.map((exp) => (
                  <li key={exp.place}>
                    <strong>{exp.role}</strong>
                    <span>
                      {exp.place} · {exp.period}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="signature">— {profile.fullName}</p>
            </div>
          </div>
        </section>

        {/* 3 — SERVICES */}
        <section id="services" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <SectionTag>Services</SectionTag>
                <h2>Ce que vous recevez,<br />concrètement.</h2>
              </div>
              <p>
                Pas de longues théories. Chaque mois, vous savez ce qui sera
                publié, quand, et ce que cela vous a rapporté.
                Tarifs : <strong>[à compléter — ou « sur devis »]</strong>.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article key={service.number} className={`service-card accent-${service.accent}`}>
                  <span className="service-number" aria-hidden="true">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <p className="service-get">{service.youGet}</p>
                </article>
              ))}
            </div>

            <div className="advantages">
              {advantages.map((a) => (
                <div className="advantage" key={a.title}>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </div>
              ))}
            </div>

            <div className="process">
              <h3 className="process-title">Comment on démarre</h3>
              <ol className="process-grid">
                {processSteps.map((step) => (
                  <li key={step.step}>
                    <span className="process-step" aria-hidden="true">{step.step}</span>
                    <h4>{step.title}</h4>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 4 — ÉTUDES DE CAS */}
        <section id="cas" className="section section-green">
          <div className="container">
            <div className="section-head light-head">
              <div>
                <SectionTag>Études de cas</SectionTag>
                <h2>Des projets réels,<br />des chiffres vérifiables.</h2>
              </div>
              <div className="head-note">
                <strong>Trois expériences réelles avec des ONG.</strong>
                <p>
                  Pour chaque projet : le problème au départ, les actions menées,
                  les résultats avant / après et la période. Les chiffres viendront
                  des relevés réels de Maria — aucun n’est inventé ici.
                </p>
              </div>
            </div>

            <CaseStudies />
          </div>
        </section>

        {/* 5 — GALERIE */}
        <section id="galerie" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <SectionTag>Galerie de contenus</SectionTag>
                <h2>À quoi ressemble<br />le travail, en vrai ?</h2>
              </div>
              <p>
                De vraies affiches et vidéos réalisées par Maria pour des ONG
                et des causes emploi/insertion : SEOPC, Molakisy Center, JiBC
                et Jeunes-Emploi-Congo. Touchez une carte pour voir le visuel
                en grand — ou lancer la vidéo.
              </p>
            </div>

            <Gallery />
          </div>
        </section>

        {/* 6 — COMPÉTENCES */}
        <section id="competences" className="section section-soft">
          <div className="container">
            <SectionTag>Compétences & outils</SectionTag>
            <h2>Réseaux maîtrisés,<br />outils au quotidien.</h2>

            <div className="skills-grid">
              <div className="skill-box">
                <h3>Réseaux sociaux</h3>
                <ul className="pill-list">
                  {skills.networks.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
                <p className="skill-note">TikTok pour les vidéos courtes, Facebook pour la communauté et les publicités, LinkedIn pour l’image professionnelle.</p>
              </div>

              <div className="skill-box">
                <h3>Outils utilisés</h3>
                <ul className="pill-list pills-green">
                  {skills.tools.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <p className="skill-note">Canva pour les visuels, CapCut pour les vidéos courtes, Meta Business Suite pour publier et lire les résultats.</p>
              </div>

              <div className="skill-box skill-box-wide">
                <h3>Savoir-faire</h3>
                <ul className="check-list columns">
                  {skills.knowHow.map((k) => (
                    <li key={k}>{k}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 7 — TÉMOIGNAGES */}
        <section id="temoignages" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <SectionTag>Témoignages</SectionTag>
                <h2>Ce que disent les ONG partenaires.</h2>
              </div>
              <p>
                À publier uniquement avec des citations réelles, relues et
                approuvées par les ONG concernées.
              </p>
            </div>

            <div className="testimonials-grid">
              {testimonials.map((t, i) => (
                <figure className="testimonial" key={i}>
                  <span className="quote-mark" aria-hidden="true">“</span>
                  <blockquote>{t.quote}</blockquote>
                  <figcaption>
                    <strong>{t.author}</strong>
                    <span>{t.role}</span>
                    <span>{t.project}</span>
                  </figcaption>
                </figure>
              ))}
              <div className="testimonial testimonial-empty">
                <strong>Il vous manque un premier témoignage ?</strong>
                <p>
                  Après une première mission, demandez simplement :
                  « Qu’est-ce qui a changé pour votre ONG depuis que l’on publie ensemble ? »
                  Gardez la réponse exacte, avec la permission de l’ONG.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8 — CONTACT */}
        <section id="contact" className="section section-contact">
          <div className="container">
            <SectionTag>Contact</SectionTag>
            <h2>On parle de vos pages ?</h2>
            <p className="contact-intro">
              Racontez-moi votre ONG en quelques mots : votre cause, vos publics,
              votre prochain événement. Je vous réponds avec une première idée de
              contenu et les prochaines étapes — sans engagement.
            </p>

            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-left">
              <p className="footer-contact-line">
                <a href={`mailto:${profile.email}`} className="footer-email">
                  {profile.email}
                </a>
                <span aria-hidden="true">|</span>
                <a
                  href={profile.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-phone"
                >
                  +242 {profile.whatsapp}
                </a>
              </p>
              <address className="footer-address">
                Brazzaville &amp; à distance
                <br />
                République du Congo
              </address>
              <div className="footer-brand">
                <span className="footer-logo-mark" aria-hidden="true">M.</span>
                <span className="footer-brand-text">
                  <strong>Maria BAKEKOLO</strong>
                  <small>
                    Community Manager &amp; Social Media Manager — ONG uniquement
                  </small>
                </span>
              </div>
            </div>

            <nav className="footer-socials" aria-label="Réseaux sociaux de Maria Bakekolo">
              <a
                href={profile.facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Maria Bakekolo sur Facebook"
                title="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                href={profile.tiktokUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Maria Bakekolo sur TikTok, ${profile.tiktokHandle}`}
                title={`TikTok ${profile.tiktokHandle}`}
              >
                <TikTokIcon />
              </a>
              {profile.linkedinUrl ? (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Maria Bakekolo sur LinkedIn"
                  title="LinkedIn"
                >
                  <LinkedInIcon />
                </a>
              ) : (
                <span
                  className="footer-social-soon"
                  title="LinkedIn — [à compléter : URL du profil]"
                  aria-label="LinkedIn : profil à compléter"
                >
                  <LinkedInIcon />
                </span>
              )}
            </nav>
          </div>

          <div className="footer-bottom">
            <p>
              © {year} {profile.fullName} — Communication pour ONG uniquement.
            </p>
            <p className="footer-note">
              Chiffres de projets et témoignages à compléter avant diffusion.
            </p>
          </div>
        </div>
      </footer>

      {/* Bouton mobile fixe, pratique sur téléphone */}
      <a
        href={profile.whatsappLink}
        target="_blank"
        rel="noreferrer"
        className="floating-cta"
      >
        WhatsApp — Parlons-en →
      </a>
    </>
  );
}
