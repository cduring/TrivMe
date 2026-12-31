import { ANSWER_LETTERS } from "../utils/constants";
import AnswerTile from "./AnswerTile";
import Kicker from "./Kicker";

export default function TriviaQuestionDisplay({
  title,
  question,
  selectedAnswer,
  isAnswerLocked,
  onAnswerSelect,
}) {
  const { text, options, points } = question;

  return (
    <>
      <div className="flex flex-col gap-3.5 pt-1">
        <Kicker className="text-base! max-lg:hidden">{title}</Kicker>
        <h1 className="max-w-300 text-question leading-[1.1] font-extrabold break-words">
          {text}
        </h1>
      </div>

      <div className="flex flex-1 flex-col justify-end gap-3 lg:grid lg:auto-rows-fr lg:grid-cols-2 lg:gap-5">
        {options.map((option, i) => (
          <AnswerTile
            key={i}
            letter={ANSWER_LETTERS[i]}
            label={option}
            isPicked={selectedAnswer === i}
            isLocked={isAnswerLocked}
            onPick={() => onAnswerSelect(i)}
          />
        ))}
      </div>

      <div className="flex min-h-17 items-center justify-between gap-6 rounded-tile bg-stage px-7 max-lg:hidden">
        <p className="text-md text-soft">
          {isAnswerLocked
            ? "Locked in. The answer shows when everyone's in or time runs out."
            : "Lock in an answer before the clock hits zero."}
        </p>
        <p className="shrink-0 font-display text-lg text-spotlight">
          Worth {points} points
        </p>
      </div>

      <div className="flex min-h-21 flex-col justify-center text-center lg:hidden">
        {isAnswerLocked ? (
          <div className="rounded-tile bg-spotlight p-4 text-studio">
            <p className="font-display text-xl">Locked in</p>
            <p className="text-label font-semibold">
              The answer shows when everyone's in or time runs out.
            </p>
          </div>
        ) : (
          <p className="text-label text-muted">
            Tap an answer before time runs out. Worth {points} points.
          </p>
        )}
      </div>
    </>
  );
}
