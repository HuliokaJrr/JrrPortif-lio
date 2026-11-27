
export default function ProjectCard({ project }) {
  return (
    <article className="project-card reveal">
      <a
        href={project.link}
        className="project-visual"
        aria-label={project.title}
      >
        <div className={`project-art ${project.art}`}>
          <span className="project-visual-number">
            {project.number}
          </span>

          <span className="project-symbol">
            {project.symbol}
          </span>

          <span className="project-visual-label">
            {project.visualLabel}
          </span>
        </div>

        <span className="project-status">
          {project.status}
        </span>
      </a>

      <div className="project-details">
        <div>
          <span className="project-category">
            {project.category}
          </span>

          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>

        <div className="project-bottom">
          <div className="project-tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <a
            href={project.link}
            className="project-link"
            aria-label={`View ${project.title}`}
          >
            ↗
          </a>
        </div>
      </div>
    </article>
  );
}
