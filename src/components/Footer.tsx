import { SHOWCASE_BUILD_HOURS } from '../site';

export function Footer() {
  const year = new Date().getFullYear();
  const hourLabel = SHOWCASE_BUILD_HOURS === 1 ? 'hour' : 'hours';
  return (
    <footer className="footer">
      Built and deployed by Darío Arteaga in {SHOWCASE_BUILD_HOURS} {hourLabel} · {year}
    </footer>
  );
}
