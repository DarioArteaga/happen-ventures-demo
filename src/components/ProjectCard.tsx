import type { CSSProperties } from 'react';
import type { FeaturedProject } from '../data/projects';
import { ArrowUpRight, Chevron } from './icons';

const COLOR_VAR: Record<FeaturedProject['badgeColor'], string> = {
  green: 'var(--green)',
  blue: 'var(--blue)',
  accent: 'var(--accent)',
};

interface ProjectCardProps {
  project: FeaturedProject;
  delay?: number;
}

export function ProjectCard({ project, delay = 0 }: ProjectCardProps) {
  const cardStyle = {
    '--card-accent': COLOR_VAR[project.badgeColor],
    '--delay': `${delay}ms`,
  } as CSSProperties;

  return (
    <article className="project-card fade-up" style={cardStyle}>
      <div className="project-card__head">
        <span className="project-card__badge">{project.badge}</span>
        <h3 className="project-card__title">{project.title}</h3>
      </div>

      <div className="project-card__description">
        {project.description.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {project.bullets && project.bullets.length > 0 && (
        <ul className="project-card__bullets" aria-label="Lo que resuelve">
          {project.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      )}

      {project.workflows && project.workflows.length > 0 && (
        <ul className="project-card__bullets" aria-label="Workflows incluidos">
          {project.workflows.map((w, i) => (
            <li key={i}>
              <strong>{w.name}:</strong> {w.description}
            </li>
          ))}
        </ul>
      )}

      {project.architecture && (
        <p
          className="project-card__metrics"
          style={{ borderTop: 'none', paddingTop: 0 }}
          aria-label="Arquitectura"
        >
          {project.architecture}
        </p>
      )}

      <div className="project-card__stack" aria-label="Stack técnico">
        {project.stack.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>

      {project.note && <p className="project-card__note">{project.note}</p>}

      {project.decisions && project.decisions.length > 0 && (
        <div className="project-card__decisions">
          {project.decisions.map((d, i) => (
            <details key={i} className="decision">
              <summary>
                <span>{d.title}</span>
                <Chevron className="decision__chevron" />
              </summary>
              <div className="decision__body">
                <p>{d.body}</p>
              </div>
            </details>
          ))}
        </div>
      )}

      {project.metrics && (
        <p className="project-card__metrics">{project.metrics}</p>
      )}

      {project.demoAccess && (
        <section className="project-card__demo" aria-label="Acceso al demo" role="region">
          <h4 className="project-card__demo-title">Demo en vivo</h4>
          <p className="project-card__demo-warning">{project.demoAccess.infraWarning}</p>
          <dl className="project-card__demo-credentials">
            <dt>Usuario</dt>
            <dd className="project-card__demo-value">{project.demoAccess.username}</dd>
            <dt>Contraseña</dt>
            <dd className="project-card__demo-value">{project.demoAccess.password}</dd>
          </dl>
        </section>
      )}

      {project.link && project.link !== '#' && (
        <a
          className="project-card__link"
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{project.linkLabel ?? 'Visitar proyecto'}</span>
          <ArrowUpRight />
        </a>
      )}
    </article>
  );
}
