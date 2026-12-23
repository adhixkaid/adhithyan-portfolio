export default function SectionHeading({ eyebrow, title, accent, className = "" }) {
  return (
    <div className={className}>
      <div className="flex items-center gap-3">
        <span className="h-1.5 w-1.5 bg-primary" aria-hidden="true" />
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          {eyebrow}
        </span>
      </div>
      <h2 className="mt-6 font-heading text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-foreground">
        {title}
        {accent ? <span className="text-primary">{accent}</span> : null}
      </h2>
    </div>
  );
}