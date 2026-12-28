const tones = {
  board: "bg-board text-spotlight",
  gold: "bg-spotlight text-studio",
};

const sizes = {
  sm: "size-8 text-sm",
  md: "size-10 text-base",
};

export default function Avatar({ name, tone = "board", size = "md" }) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full font-display leading-none uppercase ${tones[tone]} ${sizes[size]}`}
    >
      {name?.trim()[0] ?? "?"}
    </span>
  );
}
