import {
  ArrowRight, ArrowUpRight, ShieldCheck, Headset, Target,
  Code2, SearchCheck, Monitor, Laptop, Files, GraduationCap,
  Database, Map, Layers3, Lightbulb, SlidersHorizontal, Activity,
  CheckCircle2
} from "lucide-react";
import Header from "./components/Header";
import SectionTitle from "./components/SectionTitle";
import { company, services, consulting, platforms, training, values, approach } from "./data";

const serviceIcons = {
  code: Code2, search: SearchCheck, monitor: Monitor,
  laptop: Laptop, files: Files, graduation: GraduationCap,
};
const valueIcons = [Lightbulb, SlidersHorizontal, Activity, Target];

function App() {
  return (
    <>
      <Header />

      <main>
        {/* HERO : présentation immédiate de l'activité de TESHNET. */}
        <section className="hero" id="accueil">
          <div className="hero-grid" aria-hidden="true" />
          <div className="container hero-content">
            <div className="hero-copy">
              <span className="eyebrow"><span className="eyebrow-dot" /> Technologie · Conseil · Innovation</span>
              <h1>Des solutions technologiques <em>adaptées</em> à vos ambitions.</h1>
              <p className="hero-lead">
                TESHNET accompagne les organisations privées et publiques dans
                l’évolution de leurs systèmes d’information grâce à des solutions
                logicielles et un conseil adaptés à leurs besoins.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#expertises">Découvrir nos expertises <ArrowRight size={17} /></a>
                <a className="text-link" href="#apropos">En savoir plus <ArrowUpRight size={16} /></a>
              </div>
            </div>
            <div className="hero-aside">
              <div className="hero-mark">TN<span>.</span></div>
              <div className="hero-aside-line" />
              <p>La technologie au service de la performance des organisations.</p>
            </div>
          </div>
          <div className="hero-bottom container">
            <span>TECHNOLOGY SHARE NETWORK</span>
            <span className="scroll-cue"><span /> Explorer le site</span>
          </div>
        </section>

        {/* À PROPOS : positionnement et mission repris du document de présentation. */}
        <section className="section about-section" id="apropos">
          <div className="container about-grid">
            <div>
              <SectionTitle eyebrow="Qui sommes-nous ?" title="La technologie pensée autour de vos besoins." />
            </div>
            <div className="about-copy">
              <p className="lead">
                TESHNET est une entreprise aux capitaux camerounais spécialisée
                dans la fourniture de solutions technologiques software et le
                conseil en systèmes d’information.
              </p>
              <p>
                Notre offre s’adapte à l’écosystème de chaque client et à ses
                besoins exprimés ou latents. Elle peut prendre la forme d’une
                modernisation globale du Core Banking Platform (CBP) ou de
                modules distribués, conçus pour s’intégrer aux systèmes
                informatiques existants.
              </p>
              <div className="mission-note">
                <span className="note-icon"><Target size={20} /></span>
                <div>
                  <strong>Notre mission</strong>
                  <p>Participer au renforcement de l’écosystème du secteur de la finance au Cameroun et en Afrique centrale, par un accompagnement fiable, innovant et adapté.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="container promise-row">
            <div className="promise"><ShieldCheck /><div><strong>Sécurité de l’information</strong><span>Protection des informations et de la propriété intellectuelle des projets.</span></div></div>
            <div className="promise"><Headset /><div><strong>Support disponible 24h/7</strong><span>Une équipe locale et un accompagnement de proximité.</span></div></div>
            <div className="promise"><Layers3 /><div><strong>Solutions modulables</strong><span>Des réponses adaptées à l’environnement de chaque client.</span></div></div>
          </div>
        </section>

        {/* SERVICES : les six champs d'intervention listés dans la présentation. */}
        <section className="section services-section" id="expertises">
          <div className="container">
            <SectionTitle eyebrow="Ce que nous faisons" title="Nos domaines d’expertise" description="Des compétences complémentaires pour répondre aux enjeux technologiques et organisationnels." />
            <div className="service-grid">
              {services.map((service) => {
                const Icon = serviceIcons[service.icon];
                return (
                  <article className="service-card" key={service.number}>
                    <div className="service-card-top"><span>{service.number}</span><Icon size={23} strokeWidth={1.7} /></div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <span className="card-rule" />
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* EXPERTISES DÉTAILLÉES : tableaux reformulés en listes lisibles. */}
        <section className="section detail-section">
          <div className="container">
            <SectionTitle eyebrow="Nos compétences" title="Conseil, plateformes & formation" description="Trois axes d’intervention pour accompagner les organisations dans la gestion et l’évolution de leurs systèmes d’information." />
            <div className="detail-grid">
              <article className="detail-panel">
                <div className="detail-icon"><SearchCheck size={22} /></div>
                <h3>Conseil en systèmes d’information</h3>
                <p className="detail-intro">Une expertise pour aider les organisations à utiliser efficacement les données et microdonnées.</p>
                <ul>{consulting.map(([name, desc]) => <li key={name}><CheckCircle2 size={16} /><span><strong>{name}</strong><small>{desc}</small></span></li>)}</ul>
              </article>
              <article className="detail-panel">
                <div className="detail-icon"><Database size={22} /></div>
                <h3>Conception & mise en œuvre de plateformes</h3>
                <p className="detail-intro">Modélisation, collecte, gestion et analyse de données et microdonnées.</p>
                <ul>{platforms.map(([name, desc]) => <li key={name}><CheckCircle2 size={16} /><span><strong>{name}</strong><small>{desc}</small></span></li>)}</ul>
              </article>
              <article className="detail-panel">
                <div className="detail-icon"><Map size={22} /></div>
                <h3>Formations</h3>
                <p className="detail-intro">Préparer les apprenants à collecter, présenter, interpréter et analyser les données.</p>
                <ul>{training.map(([name, desc]) => <li key={name}><CheckCircle2 size={16} /><span><strong>{name}</strong><small>{desc}</small></span></li>)}</ul>
              </article>
            </div>
          </div>
        </section>

        {/* MÉTHODE : étapes de collaboration décrites dans le document. */}
        <section className="section approach-section" id="approche">
          <div className="container">
            <div className="approach-heading">
              <SectionTitle eyebrow="Notre méthode" title="Un accompagnement construit avec vous." description="Chaque intervention commence par la compréhension de votre environnement et de vos objectifs." />
            </div>
            <div className="approach-steps">
              {approach.map(([title, desc], index) => (
                <article className="approach-step" key={title}>
                  <span className="step-number">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
            <div className="security-strip">
              <ShieldCheck size={25} />
              <p><strong>La sécurité de l’information est une priorité.</strong> TESHNET veille à la sécurité des informations confidentielles et de la propriété intellectuelle liées aux projets.</p>
            </div>
          </div>
        </section>

        {/* VALEURS : les principes explicitement présentés dans le document. */}
        <section className="section values-section" id="valeurs">
          <div className="container values-layout">
            <div className="values-intro">
              <SectionTitle eyebrow="Ce qui nous anime" title="Nos valeurs" description="Des principes qui guident notre manière de concevoir, de conseiller et d’accompagner." />
            </div>
            <div className="values-list">
              {values.map(([title, desc], index) => {
                const Icon = valueIcons[index];
                return <article className="value-item" key={title}><Icon size={22} /><div><h3>{title}</h3><p>{desc}</p></div></article>;
              })}
            </div>
          </div>
          <div className="container value-system">
            <span className="eyebrow">Notre système de valeur</span>
            <div className="value-system-grid">
              <p><span>01</span> Un diagnostic approprié fondé sur une analyse minutieuse de l’existant et de l’environnement.</p>
              <p><span>02</span> Des propositions concrètes, implémentables et porteuses de valeur ajoutée.</p>
              <p><span>03</span> Un support disponible et proactif, attentif aux besoins des clients.</p>
            </div>
          </div>
        </section>

        {/* ORGANISATION : synthèse textuelle du schéma organisationnel fourni. */}
        <section className="section organization-section">
          <div className="container organization-grid">
            <SectionTitle eyebrow="Notre organisation" title="Des responsabilités complémentaires." description="L’organisation présentée par TESHNET articule la direction générale, la sécurité des systèmes d’information et la direction des systèmes d’information." />
            <div className="org-box">
              <div className="org-root">Directeur général</div>
              <div className="org-branches">
                <div className="org-branch"><strong>Responsable sécurité des SI</strong><span>Expert cybersécurité</span></div>
                <div className="org-branch"><strong>Directeur des systèmes d’information</strong><div className="org-subgrid"><span>Responsable infrastructure</span><span>Superviseur</span><span>Responsable applicatif</span><span>Chef de projet</span></div></div>
                <div className="org-branch"><strong>Secrétaire</strong></div>
              </div>
              <small>Schéma synthétique de l’organigramme présenté dans le document de l’entreprise.</small>
            </div>
          </div>
        </section>

        {/* CONTACT : seul numéro explicitement indiqué sur le papier à en-tête. */}
        <section className="contact-section" id="contact">
          <div className="container contact-content">
            <div>
              <span className="eyebrow">Parlons de votre projet</span>
              <h2>Construisons une solution adaptée à vos besoins.</h2>
              <p>Contactez TESHNET pour échanger sur vos enjeux technologiques et vos systèmes d’information.</p>
            </div>
            <a className="button button-light" href={`tel:${company.phone.replaceAll(" ", "")}`}>Appeler TESHNET <ArrowUpRight size={17} /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <img src="/teshnet-logo.png" alt="TESHNET.Inc" />
            <p>Solutions technologiques & conseil en systèmes d’information.</p>
          </div>
          <div className="footer-links"><strong>Navigation</strong><a href="#apropos">À propos</a><a href="#expertises">Expertises</a><a href="#approche">Notre approche</a><a href="#valeurs">Nos valeurs</a></div>
          <div className="footer-contact"><strong>Contact</strong><a href={`tel:${company.phone.replaceAll(" ", "")}`}>{company.phone}</a><span>{company.fullName}</span></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} TESHNET. Tous droits réservés.</span><span>{company.legal}</span></div>
      </footer>
    </>
  );
}

export default App;