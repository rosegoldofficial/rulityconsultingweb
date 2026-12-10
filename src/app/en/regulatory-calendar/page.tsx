// Wygenerowane: trasa EN → widok wspólny dla obu języków
import { CalendarView, calendarMeta } from '@/views/Calendar';

const L = 'en' as const;
export const metadata = calendarMeta(L);

export default function Page() {
  return <CalendarView locale={L} />;
}
