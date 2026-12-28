import { Link } from "react-router-dom";

const base =
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full text-center no-underline transition duration-150 disabled:cursor-not-allowed disabled:opacity-60";

const press = "active:translate-y-1 active:shadow-none";

const variants = {
  primary: "bg-spotlight font-extrabold text-studio hover:bg-spotlight-soft",
  play: "bg-spotlight font-display text-studio hover:bg-spotlight-soft",
  buzzer: `bg-buzzer font-display text-white shadow-buzzer hover:bg-buzzer-dark ${press}`,
  outline:
    "font-semibold text-cue inset-ring-2 inset-ring-rim hover:bg-backstage",
  tile: "font-semibold text-white inset-ring-2 inset-ring-tile-text hover:bg-board-lit",
  danger:
    "font-semibold text-danger inset-ring-2 inset-ring-danger-line hover:bg-danger-line/40",
  plain: "bg-white font-extrabold text-ink hover:bg-cue",
  ink: "bg-ink font-extrabold text-spotlight hover:bg-studio",
  cueOutline:
    "font-semibold text-ink inset-ring-2 inset-ring-cue-edge hover:bg-cue-well",
  cueDanger: "font-semibold text-buzzer-dark hover:bg-cue-well",
};

const sizes = {
  sm: "min-h-11 px-4.5 text-sm",
  md: "min-h-12 px-5.5 text-label",
  lg: "min-h-14 px-7 text-md",
  xl: "min-h-16 px-9 text-xl",
  xxl: "min-h-19 px-10 text-xl md:text-2xl",
};

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  to,
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) return <Link to={to} className={classes} {...props} />;
  return <button type="button" className={classes} {...props} />;
}
