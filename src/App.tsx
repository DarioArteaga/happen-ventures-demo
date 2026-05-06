import type { CSSProperties } from 'react';
import { Header } from './components/Header';
import { SectionLabel } from './components/SectionLabel';
import { ProjectCard } from './components/ProjectCard';
import { CompactProjectRow } from './components/CompactProjectRow';
import { Footer } from './components/Footer';
import { compactProjects, featuredProjects } from './data/projects';

export function App() {
  return (
    <main className="page" aria-label="Showcase de proyectos">
      <Header />

      <section
        className="section fade-up"
        aria-label="Featured projects"
        style={{ '--delay': '120ms' } as CSSProperties}
      >
        <SectionLabel label="Featured Projects" />
        {featuredProjects.map((p, i) => (
          <ProjectCard key={p.id} project={p} delay={180 + i * 90} />
        ))}
      </section>

      <section
        className="section fade-up"
        aria-label="More work"
        style={{ '--delay': '500ms' } as CSSProperties}
      >
        <SectionLabel label="More Work" />
        <div className="compact-list">
          {compactProjects.map((p, i) => (
            <CompactProjectRow key={p.name} project={p} delay={540 + i * 50} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
