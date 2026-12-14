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

function SectionHeading({ number, label, title }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">
        <span>{number} /</span> {label}
      </p>
      <h2>{title}</h2>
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
            <div className="studio">
              <img src="casablanca.svg" width="1152" height="344" fetchPriority="high"
                alt="Mon bureau en pixel art face à la mosquée Hassan II et à l’Atlantique au crépuscule" />
            </div>
            <p className="eyebrow hero-name">{profile.location}</p>
            <h1 id="hero-title">Aymane <span>Kourbisse</span></h1>
            <p className="hero-role">Développeur IA <span>+</span> Web <span>+</span> Mobile</p>
            <p className="hero-description">
              En <strong>Master d’Excellence en IA</strong>, je cherche un stage ou une alternance en IA appliquée.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Mes projets <span aria-hidden="true">↓</span></a>
              <a className="button" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
              <a className="button" href="#contact">Contact <span aria-hidden="true">↗</span></a>
            </div>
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
              label="Sélection"
              title={<span id="projects-title">Mes projets</span>}
            />
          </Reveal>
          <div className="featured-projects">
            {projects
              .filter((project) => project.featured)
              .map((project, index) => (
                <Reveal
                  key={project.id}
                  delay={index * 60}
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
                label="À propos"
                title={<span id="about-title">Mon parcours</span>}
              />
              <div className="about-profile">
                <img src="profile-portrait.webp" alt="Portrait d’Aymane KOURBISSE" width="144" height="192" loading="lazy" />
                <p>{profile.description}</p>
              </div>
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
              title={<span id="skills-title">Mes outils</span>}
            />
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
              <h2 id="contact-title">Restons en contact</h2>
              <p className="contact-intro">
                Une idée de projet ou une offre de stage ou d’alternance en IA ? Écris-moi.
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
