function ProjectCard({ project, media }) {
  return (
    <article
      id={`project-${project.id}`}
      className={`project-card${project.featured ? " project-card-featured" : ""}`}
      aria-labelledby={`title-${project.id}`}
    >
      {project.featured && (
        <img className="project-art" src={`projects/${project.id}-pixel.svg`} width="360" height="144" alt="" loading="lazy" />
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
            {media && (
              <figure>
                <a href={media.src} target="_blank" rel="noopener noreferrer">
                  <img src={media.src} alt={media.alt} loading="lazy" />
                </a>
                <figcaption>{media.caption}</figcaption>
              </figure>
            )}
            {project.id === "najdda" && (
              <figure>
                <figcaption>NAJDDA · Architecture simplifiée</figcaption>
                <ol>
                  <li>Interface · React et Expo</li>
                  <li>Orchestration multi-agents · LangGraph et Gemini</li>
                  <li>Services et données · Node.js et PostgreSQL</li>
                </ol>
              </figure>
            )}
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
