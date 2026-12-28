import { Link } from "react-router-dom";
import Tag from "./Tag";

export default function Logo({ badge, to }) {
  const content = (
    <>
      <span className="font-display text-3xl leading-none tracking-sign text-spotlight">
        TRIVME
      </span>
      {badge && <Tag tone="live">{badge}</Tag>}
    </>
  );

  if (to)
    return (
      <Link to={to} aria-label="TrivMe home" className="flex items-center gap-2.5">
        {content}
      </Link>
    );
  return <div className="flex items-center gap-2.5">{content}</div>;
}
