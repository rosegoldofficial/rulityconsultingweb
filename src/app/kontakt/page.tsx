import { PageHero } from '@/components/page/PageHero';
import { Reveal } from '@/components/motion/Reveal';
import { Icon, ArrowUpRight } from '@/components/icons/Icon';
import { ContactForm } from '@/components/page/ContactForm';
import { COMPANY, CONTACT_PERSON, LINKS, tel } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Kontakt – bezpłatna konsultacja',
  description: 'Skontaktuj się z Rulity Consulting: +48 573 569 071, biuro@rulity.pl, ul. Chełmońskiego 22/1, Poznań. Umów bezpłatną konsultację.',
  path: '/kontakt/',
});

export default function ContactPage() {
  return (
    <>
      <PageHero crumbs={[{ name: 'Kontakt', path: '/kontakt/' }]} kicker="Kontakt" title="Porozmawiajmy o *Twojej sprzedaży.*" lead="Pierwsza konsultacja jest bezpłatna. Zadzwoń, napisz albo zostaw wiadomość – odezwiemy się z propozycją terminu." />
      <section className="relative z-10 -mt-12 pb-24 lg:-mt-16" data-section="contact">
        <div className="mx-auto grid max-w-[1320px] gap-5 px-6 lg:grid-cols-[1fr_1.3fr] lg:px-10">
          <Reveal className="space-y-5">
            <div className="rounded-[28px] border border-ice bg-white p-8 shadow-[0_30px_70px_-40px_rgb(26_60_88/0.5)]">
              <p className="kicker text-blue">Biuro</p>
              <div className="mt-6 space-y-5">
                {COMPANY.phones.map((p) => (
                  <a key={p} href={tel(p)} className="group flex items-center gap-4 text-xl font-semibold text-ink hover:text-blue">
                    <Icon name="telefon" size={28} /> {p}
                  </a>
                ))}
                <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-4 text-xl font-semibold text-ink hover:text-blue">
                  <Icon name="email" size={28} /> {COMPANY.email}
                </a>
                <div className="flex gap-4 text-ink">
                  <Icon name="kraj" size={28} className="shrink-0" />
                  <span>
                    <span className="block font-semibold">{COMPANY.legalName}</span>
                    {COMPANY.street}, {COMPANY.postal} {COMPANY.city}
                    <a href="https://www.google.com/maps/search/?api=1&query=Che%C5%82mo%C5%84skiego+22%2F1+60-756+Pozna%C5%84" target="_blank" rel="noopener" className="mt-2 flex items-center gap-1 text-sm font-semibold text-blue">
                      Wyznacz trasę <ArrowUpRight size={14} />
                    </a>
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-ink-gradient relative overflow-hidden rounded-[28px] p-8 text-white">
              <div className="grid-lines absolute inset-0 opacity-60" aria-hidden />
              <p className="kicker relative text-kicker">Opiekun klientów</p>
              <div className="relative mt-5 flex items-center gap-4">
                <span className="grid size-16 place-items-center rounded-full bg-white/10 font-serif text-2xl">MF</span>
                <div>
                  <p className="text-lg font-semibold">{CONTACT_PERSON.name}</p>
                  <p className="text-sm text-ice">{CONTACT_PERSON.role}</p>
                </div>
              </div>
              <div className="relative mt-6 space-y-2 text-sm">
                {CONTACT_PERSON.phones.map((p) => (
                  <a key={p} href={tel(p)} className="flex items-center gap-3 hover:text-kicker">
                    <Icon name="telefon" size={18} fill="rgb(147 185 245 / 0.45)" /> {p}
                  </a>
                ))}
                <a href={`mailto:${CONTACT_PERSON.email}`} className="flex items-center gap-3 hover:text-kicker">
                  <Icon name="email" size={18} fill="rgb(147 185 245 / 0.45)" /> {CONTACT_PERSON.email}
                </a>
              </div>
              <a href={LINKS.calendly} target="_blank" rel="noopener" className="relative mt-7 flex items-center justify-between rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink hover:bg-kicker" data-track="contact_calendly">
                Wybierz termin w kalendarzu <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="rounded-[28px] border border-ice p-6 text-xs leading-relaxed text-muted">
              KRS {COMPANY.krs} · NIP {COMPANY.nip} · REGON {COMPANY.regon}
              <br />
              {COMPANY.court} · kapitał zakładowy {COMPANY.capital}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
