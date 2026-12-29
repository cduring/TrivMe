const tones = {
  gold: "bg-spotlight text-studio",
  ink: "bg-ink text-spotlight",
  correct: "bg-correct text-white",
  white: "bg-white text-correct",
  muted: "bg-rim text-soft",
  blank: "bg-cue-well text-ink",
};

const sizes = {
  sm: "size-8 rounded-lg text-label",
  md: "size-10 rounded-chip text-lg",
  tile: "size-13 rounded-field text-2xl lg:size-18 lg:rounded-tile lg:text-4xl",
  lg: "size-16 rounded-tile text-4xl lg:size-24 lg:rounded-card lg:text-5xl",
};

export default function LetterBadge({ letter, tone = "gold", size = "md" }) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center font-display leading-none ${tones[tone]} ${sizes[size]}`}
    >
      {letter}
    </span>
  );
}
