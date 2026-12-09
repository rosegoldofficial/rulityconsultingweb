import type { ReactNode } from 'react';

/** Nieskończony pasek przewijany w poziomie. Zatrzymuje się po najechaniu kursorem. */
export function Marquee({ children, className = '', reverse = false, speed = 40 }: { children: ReactNode; className?: string; reverse?: boolean; speed?: number }) {
  return (
    <div className={`marquee-mask group relative overflow-hidden ${className}`}>
      <div
        className="flex w-max items-center will-change-transform group-hover:[animation-play-state:paused]"
        style={{ animation: `marquee ${speed}s linear infinite`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        <div className="flex shrink-0 items-center gap-16 pr-16">{children}</div>
        <div className="flex shrink-0 items-center gap-16 pr-16" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
