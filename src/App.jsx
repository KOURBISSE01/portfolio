import Header from "./components/Header";
import Reveal from "./components/Reveal";
import ProjectCard from "./components/ProjectCard";
import MarqueeBanner from "./components/MarqueeBanner";
import Icon from "./components/Icon";
import { profile, achievements, skillGroups, projects } from "./data/portfolio";

const PROJECT_MEDIA = {
  nutrivision: {
    src: "projects/nutrivision.webp",
    alt: "Capture de la démonstration de NutriVision, assistant nutritionnel IA",
    caption: "Capture de la démonstration du projet",
  },
  lunapole: {
    src: "projects/lunapole.webp",
    alt: "Carte du pôle Sud lunaire issue du projet LUNAPOLE",
    caption:
      "Carte d’illumination du pôle Sud lunaire · profil démo (365,25 jours)",
  },
};

function SectionHeading({ number, label, title, children }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">
        <span>{number} /</span> {label}
      </p>
      <h2>{title}</h2>
      {children && <p className="section-intro">{children}</p>}
    </div>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Aller au contenu
      </a>
      <Header />
      <main id="main">
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="hero-grid container">
            <Reveal className="hero-copy">
              <p className="eyebrow hero-name">
                {profile.name} <span>· Casablanca, Maroc</span>
              </p>
              <h1 id="hero-title">
                Du modèle<span>à l’application.</span>
              </h1>
              <p className="hero-role">
                Développeur <strong>IA & applications</strong>
              </p>
              <p className="hero-description">
                Machine Learning, GenAI et systèmes multi-agents. Je relie les
                données, les modèles et les interfaces pour construire des
                solutions utiles.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  Explorer mes projets <span aria-hidden="true">↗</span>
                </a>
                <a className="button button-secondary" href="#contact">
                  Me contacter <span aria-hidden="true">↗</span>
                </a>
              </div>
              <p className="availability">
                <span className="status-dot" aria-hidden="true" /> À la
                recherche d’un stage ou d’une alternance en IA
              </p>
            </Reveal>
            <Reveal className="hero-portrait" delay={160}>
              <div className="portrait-orbit" aria-hidden="true" />
              <div className="portrait-image">
                <img
                  src="profile-portrait.webp"
                  alt="Portrait d’Aymane KOURBISSE"
                  width="720"
                  height="960"
                  fetchPriority="high"
                />
              </div>
              <span className="portrait-tag portrait-tag-top">
                <Icon name="brain" /> AI Agents
              </span>
              <span className="portrait-tag portrait-tag-side">
                <Icon name="code" /> Web & mobile
              </span>
              <div className="portrait-caption">
                <span className="status-dot" aria-hidden="true" />
                <span>
                  Étudiant en <strong>Master d’Excellence en IA</strong>
                </span>
              </div>
              <span className="portrait-coordinate" aria-hidden="true">
                IA · WEB · MOBILE
              </span>
            </Reveal>
          </div>
          <div
            className="hero-highlights container"
            aria-label="Hackathons et expériences marquantes"
          >
            {achievements.map((item) => (
              <a
                key={item.projectId}
                href={`#project-${item.projectId}`}
                className="highlight-link"
                aria-label={`${item.eyebrow} : ${item.title}. ${item.description}`}
              >
                <span className="eyebrow">{item.eyebrow}</span>
                <strong>{item.title}</strong>
                <span className="highlight-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </section>

        <MarqueeBanner />

        <section
          id="projects"
          className="section container"
          aria-labelledby="projects-title"
        >
          <Reveal>
            <SectionHeading
              number="01"
              label="Projets sélectionnés"
              title={
                <span id="projects-title">
                  Construire. Expérimenter.
                  <br />
                  <span className="accent-text">Résoudre.</span>
                </span>
              }
            >
              De la vision par ordinateur à l’exploration lunaire : des projets
              dont tu peux explorer le code et l’architecture.
            </SectionHeading>
          </Reveal>
          <div className="featured-projects">
            {projects
              .filter((project) => project.featured)
              .map((project, index) => (
                <Reveal
                  key={project.id}
                  className={`featured-wrapper featured-wrapper-${index}`}
                  delay={index === 0 ? 0 : 80}
                >
                  <ProjectCard
                    project={project}
                    media={PROJECT_MEDIA[project.id]}
                  />
                </Reveal>
              ))}
          </div>
          <div className="archive-heading">
            <h3>Autres explorations</h3>
            <span>Data, automatisation & applications</span>
          </div>
          <div className="project-archive">
            {projects
              .filter((project) => !project.featured)
              .map((project, index) => (
                <Reveal key={project.id} delay={(index % 2) * 60}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
          </div>
        </section>

        <section
          id="about"
          className="about-section"
          aria-labelledby="about-title"
        >
          <div className="container about-grid">
            <Reveal>
              <SectionHeading
                number="02"
                label="Parcours"
                title={
                  <span id="about-title">
                    Curieux de comprendre.
                    <br />
                    <span className="accent-text">Motivé pour créer.</span>
                  </span>
                }
              />
              <p className="about-description">{profile.description}</p>
              <div className="community-note">
                <Icon name="zap" />
                <p>
                  Responsable de la cellule IT au{" "}
                  <strong>Club des Jeunes Motivés</strong>. J’aime travailler en
                  équipe et relier l’IA, le web et le mobile.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <ol className="education-list" aria-label="Formation">
                <li>
                  <span className="education-marker" aria-hidden="true" />
                  <p className="eyebrow">Formation actuelle</p>
                  <h3>Master d’Excellence en IA</h3>
                  <p>Première année · Intelligence Artificielle</p>
                  <span className="education-badge">En cours</span>
                </li>
                <li>
                  <span className="education-marker" aria-hidden="true" />
                  <p className="eyebrow">Diplôme obtenu</p>
                  <h3>Licence d’Excellence en IA</h3>
                  <p>Faculté des Sciences Ben M’Sik · Casablanca</p>
                </li>
                <li>
                  <span className="education-marker" aria-hidden="true" />
                  <p className="eyebrow">Fondations</p>
                  <h3>DEUG en développement logiciel</h3>
                  <p>Programmation et développement d’applications</p>
                </li>
              </ol>
            </Reveal>
          </div>
        </section>

        <section
          id="skills"
          className="section container"
          aria-labelledby="skills-title"
        >
          <Reveal>
            <SectionHeading
              number="03"
              label="Stack technique"
              title={
                <span id="skills-title">
                  Les outils derrière
                  <br />
                  <span className="accent-text">les idées.</span>
                </span>
              }
            >
              Une approche transversale : préparer les données, concevoir les
              modèles et développer l’application qui les rend accessibles.
            </SectionHeading>
          </Reveal>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <Reveal key={group.title} delay={(index % 2) * 70}>
                <article className="skill-card">
                  <div className="skill-heading">
                    <Icon name={group.icon} />
                    <h3>{group.title}</h3>
                  </div>
                  <ul className="tags">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="contact-section"
          aria-labelledby="contact-title"
        >
          <div className="container">
            <Reveal>
              <p className="eyebrow">
                <span>04 /</span> Et la suite ?
              </p>
              <h2 id="contact-title">
                Ton prochain projet.
                <br />
                <span className="accent-text">Notre prochain échange.</span>
              </h2>
              <p className="contact-intro">
                Un stage, une alternance ou une opportunité en développement IA
                & applications ? Parlons de ce que nous pourrions construire
                ensemble.
              </p>
              <a className="contact-email" href={`mailto:${profile.email}`}>
                <span>{profile.email}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <div className="contact-bottom">
                <p>
                  <span className="status-dot" aria-hidden="true" />{" "}
                  {profile.location}
                </p>
                <div className="social-links">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <footer className="site-footer container">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>
          Adapté de{" "}
          <a
            href="https://github.com/zickrian/motionfolio"
            target="_blank"
            rel="noopener noreferrer"
          >
            MotionFolio
          </a>{" "}
          · MIT
        </p>
        <a className="back-to-top" href="#home">
          Retour en haut <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </>
  );
}
