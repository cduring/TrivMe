import { HiOutlineCheckCircle, HiOutlineXCircle } from "react-icons/hi2";
import { ANSWER_LETTERS } from "../utils/constants";
import { getRank, toOrdinal } from "../utils/standings";
import Avatar from "./Avatar";
import Button from "./Button";
import EndGameEarly from "./EndGameEarly";
import LetterBadge from "./LetterBadge";
import PlayerName from "./PlayerName";
import Tag from "./Tag";

// Wide screens show the whole round. Phones show how you did.
export default function TriviaGameResults({
  question,
  answers,
  players,
  currentPlayer,
  selectedAnswer,
  isHost,
  isLastQuestion,
  isAdvancing,
  onNextQuestion,
  onEndGame,
}) {
  const roundAnswers = answers.filter(
    ({ questionId }) => questionId === question.id
  );
  const scorerIds = new Set(
    roundAnswers.filter(({ isCorrect }) => isCorrect).map(({ playerId }) => playerId)
  );
  // Your own answer is known here before it comes back from the server
  if (currentPlayer && selectedAnswer === question.answer)
    scorerIds.add(currentPlayer.id);

  // After the last question, "See the results" already ends the game
  const canEndEarly = isHost && !isLastQuestion;

  const hostControls = (
    <>
      <Button
        variant="buzzer"
        size="xxl"
        className="shadow-buzzer-lg!"
        disabled={isAdvancing}
        onClick={onNextQuestion}
      >
        {isLastQuestion ? "See the results" : "Next question"}
      </Button>
      {canEndEarly && (
        <EndGameEarly onEndGame={onEndGame} disabled={isAdvancing} />
      )}
    </>
  );
  const hostText = canEndEarly
    ? "Only the host sees these buttons. Everyone else waits for you."
    : "Only the host sees this button. Everyone else waits for it.";
  const waitingText = isLastQuestion
    ? "Waiting for the host to show the final results."
    : "Waiting for the host to start the next question.";

  return (
    <>
      <div className="flex flex-1 flex-col gap-6.5 max-lg:hidden">
        <h1 className="max-w-275 text-3xl leading-tight font-extrabold break-words text-soft">
          {question.text}
        </h1>
        <div className="flex flex-1 gap-8">
          <AnswerReveal
            question={question}
            scorerCount={players.filter(({ id }) => scorerIds.has(id)).length}
            playerCount={players.length}
          />
          <div className="flex w-90 shrink-0 flex-col gap-3 xl:w-115">
            <RoundList
              players={players}
              currentPlayer={currentPlayer}
              scorerIds={scorerIds}
              points={question.points}
              hasExtraButton={canEndEarly}
            />
            <div className="mt-auto flex flex-col gap-3.5 pt-4">
              {isHost && hostControls}
              <p className="text-center text-label text-muted">
                {isHost ? hostText : waitingText}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-5 lg:hidden">
        <YourResult
          question={question}
          isCorrect={scorerIds.has(currentPlayer?.id)}
          hasAnswered={
            selectedAnswer !== null ||
            roundAnswers.some(({ playerId }) => playerId === currentPlayer?.id)
          }
        />
        {currentPlayer && (
          <YourStanding currentPlayer={currentPlayer} players={players} />
        )}
        {isHost ? (
          hostControls
        ) : (
          <p className="text-center text-label text-muted">{waitingText}</p>
        )}
      </div>
    </>
  );
}

function AnswerReveal({ question, scorerCount, playerCount }) {
  const { options, answer } = question;

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-4">
      <div className="flex flex-1 flex-col items-center justify-center gap-4.5 rounded-panel bg-correct p-8 text-center inset-ring-4 inset-ring-correct-edge">
        <p className="font-display text-lg tracking-kicker text-correct-label">
          THE CORRECT ANSWER
        </p>
        <div className="flex max-w-full items-center gap-6">
          <LetterBadge letter={ANSWER_LETTERS[answer]} tone="white" size="lg" />
          <p className="min-w-0 font-display text-headline leading-none break-words text-white">
            {options[answer]}
          </p>
        </div>
        <p className="text-lg text-correct-text">
          {scorerCount} of {playerCount}{" "}
          {playerCount === 1 ? "contestant" : "contestants"} got it
        </p>
      </div>
      <ul className="grid grid-cols-3 gap-3">
        {options.map(
          (option, i) =>
            i !== answer && (
              <li
                key={i}
                className="flex min-w-0 items-center gap-3 rounded-tile bg-stage px-3 py-4 opacity-75 xl:px-4.5"
              >
                <LetterBadge letter={ANSWER_LETTERS[i]} tone="muted" />
                <span className="min-w-0 text-base leading-tight font-extrabold break-words xl:text-xl">
                  {option}
                </span>
              </li>
            )
        )}
      </ul>
    </div>
  );
}

function RoundList({
  players,
  currentPlayer,
  scorerIds,
  points,
  hasExtraButton,
}) {
  // You first, then by name, so rows stay put while scores come in
  const rows = [...players].sort(
    (a, b) =>
      (b.id === currentPlayer?.id) - (a.id === currentPlayer?.id) ||
      a.nickname.localeCompare(b.nickname)
  );

  return (
    <section aria-labelledby="this-round" className="flex flex-col gap-3">
      <h2 id="this-round" className="mb-1 font-display text-[1.625rem] leading-tight">
        This round
      </h2>
      {/* Long lists scroll, so the host's buttons stay on screen */}
      <ul
        className={`flex flex-col gap-3 overflow-y-auto ${
          hasExtraButton
            ? "max-h-[max(10rem,calc(100dvh-30rem))]"
            : "max-h-[max(10rem,calc(100dvh-26rem))]"
        }`}
      >
        {rows.map(({ id, nickname }) => {
          const isYou = id === currentPlayer?.id;
          const isCorrect = scorerIds.has(id);

          return (
            <li
              key={id}
              className={`flex shrink-0 items-center gap-3.5 rounded-row bg-stage px-4.5 py-3.5 ${
                isYou ? "inset-ring-2 inset-ring-spotlight" : ""
              }`}
            >
              <Avatar name={nickname} />
              <PlayerName name={nickname} isYou={isYou} />
              <Tag tone={isCorrect ? "correct" : "missed"}>
                {isCorrect ? "CORRECT" : "MISSED"}
              </Tag>
              <span
                className={`min-w-13 text-right font-display text-xl ${
                  isCorrect ? "text-spotlight" : "text-faint"
                }`}
              >
                +{isCorrect ? points : 0}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function YourResult({ question, isCorrect, hasAnswered }) {
  const { options, answer, points } = question;
  const Icon = isCorrect ? HiOutlineCheckCircle : HiOutlineXCircle;
  const answerText = `${ANSWER_LETTERS[answer]}. ${options[answer]}`;

  let headline = "Correct!";
  if (!isCorrect) headline = hasAnswered ? "Not this time" : "Time's up!";

  return (
    <div
      className={`flex flex-1 flex-col items-center justify-center gap-3.5 rounded-panel px-6 py-8 text-center ${
        isCorrect
          ? "bg-correct inset-ring-3 inset-ring-correct-edge"
          : "bg-stage inset-ring-3 inset-ring-rim"
      }`}
    >
      <Icon
        aria-hidden="true"
        className={`size-24 ${isCorrect ? "text-white" : "text-coral"}`}
      />
      <h1 className="font-display text-[2.75rem] leading-none text-white">
        {headline}
      </h1>
      <p
        className={`font-display text-3xl ${
          isCorrect ? "text-spotlight-soft" : "text-faint"
        }`}
      >
        +{isCorrect ? points : 0} points
      </p>
      <p
        className={`text-md break-words ${isCorrect ? "text-correct-text" : "text-soft"}`}
      >
        {isCorrect ? answerText : `The answer was ${answerText}`}
      </p>
    </div>
  );
}

function YourStanding({ currentPlayer, players }) {
  const others = players.filter(({ id }) => id !== currentPlayer.id);
  const rank = getRank(currentPlayer.score, others);
  const isTied = others.some(({ score }) => score === currentPlayer.score);

  return (
    <div className="flex items-center justify-between rounded-card bg-stage px-5 py-4.5">
      <div className="flex flex-col gap-0.5">
        <p className="text-sm text-muted">Your standing</p>
        <p className="text-lead font-extrabold">
          {isTied && "Tied for "}
          {toOrdinal(rank)} of {others.length + 1}
        </p>
      </div>
      <span aria-hidden="true" className="font-display text-[2.5rem] text-spotlight">
        {rank}
      </span>
    </div>
  );
}
