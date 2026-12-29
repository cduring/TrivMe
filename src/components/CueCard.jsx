export default function CueCard({ as = "div", className = "", ...props }) {
  const Element = as;

  return (
    <Element
      className={`rounded-card bg-cue text-ink shadow-cue [--focus:var(--color-ink)] ${className}`}
      {...props}
    />
  );
}
