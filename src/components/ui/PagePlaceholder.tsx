/** Temporary page body, replaced in Steps 2 to 4. */
export function PagePlaceholder({ title, note, children }: { title: string; note: string; children?: React.ReactNode }) {
  return (
    <div className="min-h-[80svh] bg-ink pb-24 pt-40">
      <div className="gutter wrap">
        <h1 className="display text-[clamp(2.4rem,7vw,7rem)] leading-[1.1]">{title}</h1>
        <p className="label mt-8 opacity-60">{note}</p>
        <div className="ruler mt-16" aria-hidden />
        {children}
      </div>
    </div>
  );
}
