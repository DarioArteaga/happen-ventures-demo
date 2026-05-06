import type { CSSProperties } from 'react';
import { ExternalLink } from './ExternalLink';
import { ArrowUpRight } from './icons';

export function Header() {
  return (
    <header className="header fade-up" style={{ '--delay': '0ms' } as CSSProperties}>
      <span className="header__label">AI &amp; LLM Engineer · Zacatecas, México</span>
      <h1 className="header__name">Edgar Darío Arteaga</h1>
      <p className="header__tagline">
        Construyo sistemas de IA <em>end-to-end</em> — desde el pipeline hasta el producto
        desplegado.
      </p>
      <nav className="header__links" aria-label="Enlaces de contacto">
        <ExternalLink href="https://www.linkedin.com/in/darioarteaga">
          linkedin.com/in/darioarteaga
        </ExternalLink>
        <ExternalLink href="https://github.com/DarioArteaga">
          github.com/DarioArteaga
        </ExternalLink>
        <a href="mailto:dario.arteaga92@gmail.com">
          <span>dario.arteaga92@gmail.com</span>
          <ArrowUpRight />
        </a>
      </nav>
    </header>
  );
}
