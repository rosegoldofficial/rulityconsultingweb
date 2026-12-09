import { PageHero } from '@/components/page/PageHero';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <PageHero crumbs={[{ name: 'Nie znaleziono', path: '/404/' }]} kicker="Błąd 404" title="Tej strony *tu nie ma.*" lead="Adres mógł się zmienić po odświeżeniu serwisu. Zacznij od strony głównej albo listy usług.">
      <div className="flex flex-wrap gap-3">
        <Button href="/">Strona główna</Button>
        <Button href="/uslugi/" variant="ghost-light">
          Usługi
        </Button>
      </div>
    </PageHero>
  );
}
