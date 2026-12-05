function ProjectCard({ project, media }) {
  return (
    <article
      id={`project-${project.id}`}
      className={`project-card${project.featured ? " project-card-featured" : ""}`}
      aria-labelledby={`title-${project.id}`}
    >
      {project.featured && (
        <figure className={`project-media project-media-${project.id}`}>
          {media ? (
            <img
              src={media.src}
              alt={media.alt}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="architecture-diagram">
              <p className="eyebrow">Schéma d’architecture simplifié</p>
              <ol>
                <li>
                  <span>Interface</span>
                  <strong>React · Expo</strong>
                </li>
                <li>
                  <span>Orchestration multi-agents</span>
                  <strong>LangGraph + Gemini</strong>
                </li>
                <li>
                  <span>Services & données</span>
                  <strong>Node.js · PostgreSQL</strong>
                </li>
              </ol>
              <p className="diagram-languages">
                العربية · Darija · Français · English
              </p>
            </div>
          )}
          <figcaption>
            {media ? media.caption : "NAJDDA · architecture du prototype"}
          </figcaption>
        </figure>
      )}
      <div className="project-content">
        <p className="eyebrow project-category">{project.category}</p>
        <h3 id={`title-${project.id}`}>{project.title}</h3>
        {project.event && <p className="project-event">{project.event}</p>}
        <p className="project-summary">{project.summary}</p>
        <ul className="tags project-tags" aria-label="Technologies">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <details className="project-details">
          <summary>
            Architecture & détails <span aria-hidden="true">+</span>
          </summary>
          <div>
            <p>{project.description}</p>
            <ul>
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {project.notice && (
              <p className="project-notice">{project.notice}</p>
            )}
          </div>
        </details>
        <div className="project-links">
          <a
            href={project.source}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Explorer le code de ${project.title}`}
          >
            Explorer le code <span aria-hidden="true">↗</span>
          </a>
          {project.video && (
            <a
              href={project.video}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Voir la démonstration vidéo de ${project.title}`}
            >
              Démo vidéo <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
