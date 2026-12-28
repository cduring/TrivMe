import BulbRow from "./BulbRow";

const frames = {
  default: "rounded-panel shadow-marquee",
  hero: "rounded-panel shadow-marquee-hero",
  slim: "rounded-panel shadow-marquee-slim",
};

// The gold-framed sign. Pass bulbs={0} for a frame without lights.
export default function Marquee({
  as = "section",
  frame = "default",
  bulbs = 18,
  className = "",
  children,
}) {
  const Element = as;

  return (
    <Element className={`bg-stage ${frames[frame]} ${className}`}>
      {bulbs > 0 && <BulbRow count={bulbs} className="justify-between self-stretch" />}
      {children}
    </Element>
  );
}
