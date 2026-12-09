import { ViewTransition } from 'react';

/**
 * Przejście między podstronami (View Transitions API, React 19.3):
 * stara treść odpływa w górę, nowa odsłania się kurtyną od dołu.
 * Przeglądarki bez obsługi API po prostu podmieniają stronę.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
