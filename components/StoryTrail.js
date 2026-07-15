export default function StoryTrail({ label }) {
  return (
    <div className="pointer-events-none absolute left-1/2 top-0 hidden -translate-x-1/2 items-center gap-4 text-xs uppercase tracking-[0.28em] text-paper/40 lg:flex">
      <span className="h-px w-24 bg-paper/20" />
      {label}
      <span className="h-px w-24 bg-paper/20" />
    </div>
  );
}
