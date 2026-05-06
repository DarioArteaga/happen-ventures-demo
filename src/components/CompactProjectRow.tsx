import type { CSSProperties } from 'react';
import type { CompactProject } from '../data/projects';
import { ArrowUpRight } from './icons';

interface CompactProjectRowProps {
  project: CompactProject;
  delay?: number;
}

export function CompactProjectRow({ project, delay = 0 }: CompactProjectRowProps) {
  const style = { '--delay': `${delay}ms` } as CSSProperties;
  return (
    <div className="compact-row fade-up" style={style}>
      <div className="compact-row__head">
        <span className="compact-row__name">{project.name}</span>
        {project.link && (
          <a
            className="compact-row__link"
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{project.linkLabel ?? project.link}</span>
            <ArrowUpRight />
          </a>
        )}
      </div>
      <p className="compact-row__description">{project.description}</p>
      {project.stack && project.stack.length > 0 && (
        <div className="compact-row__stack">
          {project.stack.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
