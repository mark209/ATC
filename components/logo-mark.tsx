type LogoMarkProps = {
  compact?: boolean;
};

export function LogoMark({ compact = false }: LogoMarkProps) {
  return (
    <div className="flex items-center gap-3" aria-label="ATC Systems & Solutions">
      <div className="grid h-8 w-8 grid-cols-5 items-center gap-0.5" aria-hidden="true">
        <span className="h-4 bg-[rgb(var(--foreground))]" />
        <span className="h-7 bg-[rgb(var(--foreground))]" />
        <span className="h-5 bg-[rgb(var(--foreground))]" />
        <span className="h-8 bg-[rgb(var(--foreground))]" />
        <span className="h-4 bg-[rgb(var(--foreground))]" />
      </div>
      {!compact && (
        <div className="leading-none">
          <div className="text-xl font-semibold tracking-[0.32em]">ATC</div>
          <div className="mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.33em] text-[rgb(var(--muted))]">
            Systems & Solutions
          </div>
        </div>
      )}
    </div>
  );
}
