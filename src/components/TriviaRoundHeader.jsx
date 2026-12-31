import Avatar from "./Avatar";
import GameHeader from "./GameHeader";
import Tag from "./Tag";
import { TimerBar, TimerRing } from "./TriviaGameTimer";

// Wide screens show the logo, progress and clock. Phones show your score instead.
export default function TriviaRoundHeader({
  number,
  total,
  player,
  score,
  timeRemaining,
  duration,
  isRevealed,
  isEndedEarly,
  leaveButton,
}) {
  return (
    <>
      <div className="max-lg:hidden">
        <GameHeader
          left={
            <>
              <p className="font-display text-[1.375rem]">
                Question {String(number).padStart(2, "0")}{" "}
                <span className="text-faint">/ {total}</span>
              </p>
              {!isRevealed && <ProgressDots number={number} total={total} />}
            </>
          }
        >
          <div className="flex items-center gap-6">
            {isRevealed ? (
              <Tag tone="live" className="rounded-md! px-3.5! py-2! text-base!">
                {isEndedEarly ? "EVERYONE'S IN" : "TIME'S UP"}
              </Tag>
            ) : (
              <TimerRing timeRemaining={timeRemaining} duration={duration} />
            )}
            {leaveButton}
          </div>
        </GameHeader>
      </div>

      <div className="flex flex-col gap-5 lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <p className="shrink-0 font-display text-lg">
            Q{number} <span className="text-faint">/ {total}</span>
          </p>
          {player && (
            <p className="flex min-w-0 items-center gap-2 rounded-full bg-stage py-1.5 pr-3.5 pl-1.5">
              <Avatar name={player.nickname} tone="gold" size="sm" />
              <span className="truncate text-label font-extrabold">
                {player.nickname}
              </span>
              <span
                aria-label={`${score} points`}
                className="font-display text-label text-spotlight"
              >
                {score}
              </span>
            </p>
          )}
        </div>
        {!isRevealed && (
          <TimerBar timeRemaining={timeRemaining} duration={duration} />
        )}
      </div>
    </>
  );
}

function ProgressDots({ number, total }) {
  return (
    <span aria-hidden="true" className="flex gap-2 max-xl:hidden">
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={`size-3.5 rounded-full ${
            i < number ? "bg-bulb shadow-bulb" : "bg-line"
          }`}
        />
      ))}
    </span>
  );
}
