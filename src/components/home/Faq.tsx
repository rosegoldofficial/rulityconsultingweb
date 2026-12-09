import { Stagger, StaggerItem } from '../motion/Reveal';

export type FaqItem = { q: string; a: string };

/** FAQ na natywnym <details> – działa bez JS i jest czytelne dla Google. */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <Stagger className="divide-y divide-ice border-y border-ice">
      {items.map((f) => (
        <StaggerItem key={f.q}>
          <details className="group py-2" data-faq={f.q}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg font-semibold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="relative grid size-10 shrink-0 place-items-center rounded-full border border-ice transition-colors group-open:border-blue group-open:bg-blue group-open:text-white">
                <span className="absolute h-px w-3.5 bg-current" />
                <span className="absolute h-3.5 w-px bg-current transition-transform duration-300 group-open:rotate-90" />
              </span>
            </summary>
            <p className="max-w-3xl pb-6 leading-relaxed text-muted">{f.a}</p>
          </details>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
