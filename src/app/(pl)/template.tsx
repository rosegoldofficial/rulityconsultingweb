/** Płynne przejście między podstronami (CSS – treść jest widoczna także bez JS). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-[page-in_0.7s_var(--ease-out-expo)_both]">{children}</div>;
}
