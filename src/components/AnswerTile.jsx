import LetterBadge from "./LetterBadge";
import Tag from "./Tag";

export default function AnswerTile({ letter, label, isPicked, isLocked, onPick }) {
  const surface = isPicked
    ? "bg-board-lit shadow-tile-picked"
    : `bg-board shadow-tile ${isLocked ? "max-lg:opacity-40" : "hover:bg-board-lit"}`;

  return (
    <button
      type="button"
      aria-pressed={isPicked}
      disabled={isLocked}
      onClick={onPick}
      className={`flex min-h-23 w-full items-center gap-4 rounded-card px-5 py-4 text-left transition enabled:cursor-pointer lg:gap-6 lg:px-8 ${surface}`}
    >
      <LetterBadge letter={letter} size="tile" />
      <span className="min-w-0 grow text-2xl leading-tight font-extrabold break-words text-white lg:text-[clamp(1.5rem,2.8vw,2.5rem)]">
        {label}
      </span>
      {isPicked && (
        <Tag tone="gold" className="max-lg:hidden">
          YOUR PICK
        </Tag>
      )}
    </button>
  );
}
