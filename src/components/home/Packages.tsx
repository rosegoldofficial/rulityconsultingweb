import Link from 'next/link';
import { PACKAGES } from '@/lib/packages';
import { Stagger, StaggerItem } from '../motion/Reveal';
import { Icon, ArrowUpRight } from '../icons/Icon';

export function Packages({ compact = false }: { compact?: boolean }) {
  return (
    <Stagger className="grid gap-4 lg:grid-cols-3">
      {PACKAGES.map((p) => (
        <StaggerItem
          key={p.id}
          className={`spotlight group relative flex flex-col overflow-hidden rounded-[28px] border p-8 transition-transform duration-500 hover:-translate-y-1 ${
            p.featured ? 'bg-ink-gradient spotlight-dark border-ink text-white shadow-[0_40px_80px_-35px_rgb(26_60_88/0.8)] lg:-mt-6 lg:mb-6' : 'border-ice bg-white text-ink'
          }`}
        >
          {p.featured && <div className="grid-lines absolute inset-0 opacity-60" aria-hidden />}
          <div className="relative flex items-center justify-between">
            <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] ${p.featured ? 'bg-white/10 text-kicker' : 'bg-paper text-blue'}`}>
              <span className="size-1.5 rounded-full bg-current" /> Pakiet {p.name}
            </span>
            {p.featured && <span className="rounded-full bg-blue px-3 py-1 text-xs font-semibold">Najczęściej wybierany</span>}
          </div>
          <p className={`relative mt-8 font-serif text-[2.6rem] leading-none ${p.featured ? 'text-white' : 'text-ink'}`}>Zapytaj o cenę</p>
          <p className={`relative mt-3 text-sm ${p.featured ? 'text-ice' : 'text-muted'}`}>{p.audience}</p>
          <div className={`relative mt-6 flex items-center gap-3 rounded-2xl px-4 py-3 ${p.featured ? 'bg-white/[0.07]' : 'bg-paper'}`}>
            <Icon name="termin" size={22} className={p.featured ? 'text-white' : 'text-ink'} fill={p.featured ? 'rgb(147 185 245 / 0.45)' : undefined} />
            <span className="text-sm">
              Odpowiedź merytoryczna <strong className="font-semibold">{p.response}</strong>
            </span>
          </div>
          {!compact && (
            <ul className="relative mt-7 flex-1 space-y-3">
              {p.features.map((f) => (
                <li key={f} className={`flex gap-3 text-[0.95rem] leading-snug ${p.featured ? 'text-ice' : 'text-muted'}`}>
                  <Icon name="tak" size={20} className={`mt-px shrink-0 ${p.featured ? 'text-white' : 'text-blue'}`} fill={p.featured ? 'rgb(147 185 245 / 0.45)' : undefined} />
                  {f}
                </li>
              ))}
            </ul>
          )}
          <Link
            href="/kontakt/"
            data-track={`package_${p.id}`}
            className={`relative mt-8 inline-flex items-center justify-between rounded-full px-6 py-3.5 font-semibold transition-colors ${p.featured ? 'bg-white text-ink hover:bg-kicker' : 'bg-ink text-white hover:bg-blue'}`}
          >
            Zapytaj o pakiet {p.name}
            <ArrowUpRight size={18} className="transition-transform group-hover:rotate-45" />
          </Link>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
