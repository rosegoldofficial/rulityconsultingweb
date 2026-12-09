import { ICONS } from './data';

/** Wszystkie ikony jako <symbol> – raz na stronę; <Icon> odwołuje się do nich przez <use>. */
export function IconSprite() {
  const symbols = Object.entries(ICONS as Record<string, string>)
    .map(([name, inner]) => `<symbol id="i-${name}" viewBox="0 0 256 256">${inner.replaceAll('fill="#1a3c58"', '')}</symbol>`)
    .join('');
  return <svg aria-hidden width="0" height="0" style={{ position: 'absolute' }} dangerouslySetInnerHTML={{ __html: symbols }} />;
}
