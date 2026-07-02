export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3" aria-label="Verdant">
      <div className="relative grid size-10 place-items-center rounded-full bg-[var(--forest)] text-[var(--background)] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
        <span className="absolute left-[11px] top-[9px] h-6 w-3 origin-bottom -rotate-[24deg] rounded-full bg-current" />
        <span className="absolute right-[11px] top-[9px] h-6 w-3 origin-bottom rotate-[24deg] rounded-full bg-current" />
        <span className="absolute bottom-[8px] h-3 w-2 rounded-t-full bg-[var(--amber)]" />
      </div>
      {!compact ? (
        <div className="leading-none">
          <p className="text-[1.05rem] font-medium tracking-[-0.03em]">Verdant</p>
          <p className="mt-1 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[var(--muted)]">
            Bring Nature Home
          </p>
        </div>
      ) : null}
    </div>
  );
}
