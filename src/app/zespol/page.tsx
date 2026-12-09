import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Stagger, StaggerItem } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/icons/Icon';
import { Sygnet } from '@/components/ui/Logo';
import { CONTACT_PERSON, tel } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Zespół',
  description: 'Poznaj zespół Rulity Consulting – prawników i specjalistów od e-commerce, EPR i ochrony marki z biura w Poznaniu.',
  path: '/zespol/',
});

// UWAGA: osoby oznaczone `example: true` to przykładowe wpisy (lorem ipsum) do podmiany na prawdziwe dane i zdjęcia.
const TEAM = [
  { name: CONTACT_PERSON.name, role: CONTACT_PERSON.role, initials: 'MF', bio: 'Odpowiada za rozwój kancelarii i relacje z klientami. Pierwszy kontakt w sprawie konsultacji i pakietów współpracy.', email: CONTACT_PERSON.email, phone: CONTACT_PERSON.phones[0], tags: ['Relacje z klientami', 'Pakiety', 'Ekspansja'] },
  { name: 'Wojciech Norek', role: 'Prawnik – stanowisko do uzupełnienia', initials: 'WN', bio: 'Prowadzi sprawy klientów: wzory umów i rozwiązywanie sporów. Wymieniony z nazwiska w rekomendacji MW Shops Group.', tags: ['Umowy', 'Spory'] },
  { name: 'Imię Nazwisko', role: 'Radca prawny (przykład)', initials: 'IN', bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', tags: ['Ochrona marki', 'Marketplace'], example: true },
  { name: 'Imię Nazwisko', role: 'Specjalistka ds. EPR (przykład)', initials: 'IN', bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco.', tags: ['EPR', 'Raportowanie'], example: true },
  { name: 'Imię Nazwisko', role: 'Aplikant radcowski (przykład)', initials: 'IN', bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse.', tags: ['Regulaminy', 'Compliance'], example: true },
  { name: 'Imię Nazwisko', role: 'Asystentka działu prawnego (przykład)', initials: 'IN', bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Excepteur sint occaecat cupidatat non proident.', tags: ['Rejestracje', 'Terminy'], example: true },
];

const VALUES = [
  { icon: 'konsultacja', t: 'Mówimy językiem biznesu', d: 'Bez zbędnych paragrafów. Dostajesz konkretną rekomendację i wiesz, co zrobić dalej.' },
  { icon: 'termin', t: 'Pilnujemy terminów', d: 'Odpowiadamy w czasie określonym w pakiecie: od 24 do 72 godzin.' },
  { icon: 'rynki-ue', t: 'Znamy praktykę platform', d: 'Amazon, Allegro, Kaufland, eMAG, Temu – wiemy, czego oczekują i jak z nimi rozmawiać.' },
  { icon: 'przedstawiciel', t: 'Jeden opiekun', d: 'W pakietach Core i Pro masz stałą osobę, która zna Twoją firmę.' },
];

export default function TeamPage() {
  return (
    <>
      <PageHero crumbs={[{ name: 'Zespół', path: '/zespol/' }]} kicker="Zespół" title="Ludzie, którzy *znają e-commerce.*" lead="Prawnicy i specjaliści z biura na poznańskim Grunwaldzie. Pracujemy dla klientów z Polski i z zagranicy." />
      <section className="py-24" data-section="team">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((p, i) => (
              <StaggerItem key={i} className="spotlight group relative overflow-hidden rounded-[28px] border border-ice bg-white">
                <div className="bg-ink-gradient relative aspect-[5/4] overflow-hidden">
                  <div className="grid-lines absolute inset-0 opacity-70" aria-hidden />
                  <Sygnet variant="white" className="absolute -bottom-10 -right-6 h-56 w-auto rotate-[14.88deg] opacity-10 transition-transform duration-700 group-hover:rotate-[20deg]" />
                  <span className="absolute left-7 top-7 grid size-24 place-items-center rounded-full border border-white/20 bg-white/10 font-serif text-4xl text-white backdrop-blur">{p.initials}</span>
                  <span className="absolute bottom-6 left-7 text-xs text-kicker">Miejsce na zdjęcie</span>
                  {p.example && <span className="absolute right-5 top-5 rounded-full bg-gold/90 px-3 py-1 text-xs font-semibold text-white">Przykład – do podmiany</span>}
                </div>
                <div className="p-7">
                  <p className="text-xl font-bold text-ink">{p.name}</p>
                  <p className="text-sm font-medium text-blue">{p.role}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{p.bio}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink">
                        {t}
                      </span>
                    ))}
                  </div>
                  {(p.email || p.phone) && (
                    <div className="mt-6 space-y-1.5 border-t border-ice pt-5 text-sm">
                      {p.phone && (
                        <a href={tel(p.phone)} className="flex items-center gap-2 text-ink hover:text-blue">
                          <Icon name="telefon" size={18} /> {p.phone}
                        </a>
                      )}
                      {p.email && (
                        <a href={`mailto:${p.email}`} className="flex items-center gap-2 text-ink hover:text-blue">
                          <Icon name="email" size={18} /> {p.email}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <section className="bg-paper-gradient py-24" data-section="values">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading number="01" kicker="Jak pracujemy" title="Zasady, których się trzymamy" aside={<Button href="/kariera/" variant="ghost">Dołącz do zespołu</Button>} />
          <Stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <StaggerItem key={v.t} className="rounded-[24px] border border-ice bg-white p-7">
                <Icon name={v.icon} size={44} className="text-ink" />
                <p className="mt-6 text-lg font-bold text-ink">{v.t}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
