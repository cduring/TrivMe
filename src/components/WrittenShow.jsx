import { useStartGame } from "../hooks/useStartGame";
import BulbRow from "./BulbRow";
import Button from "./Button";

const PREVIEW_COUNT = 5;

// The panel beside the cue card: empty, being written, or ready to play
export default function WrittenShow({ show, isWriting }) {
  const { startGame, isStartingGame } = useStartGame();

  if (isWriting)
    return (
      <div role="status" className="flex flex-col gap-3.5 rounded-card bg-stage p-6">
        <h2 className="font-display text-xl text-spotlight">
          Writing your show...
        </h2>
        <p className="text-label text-muted">
          Keep this page open until it's ready.
        </p>
        <BulbRow count={14} className="justify-between py-2" />
        {Array.from({ length: PREVIEW_COUNT }, (_, i) => (
          <QuestionRow key={i} number={i + 1}>
            <span
              aria-hidden="true"
              className="block h-3 w-4/5 animate-pulse rounded-full bg-line-soft motion-reduce:animate-none"
            />
          </QuestionRow>
        ))}
      </div>
    );

  if (!show)
    return (
      <div className="flex min-h-64 flex-col justify-center gap-2 rounded-card border-2 border-dashed border-rim p-6 text-center md:p-10">
        <h2 className="font-display text-xl">Your show goes here</h2>
        <p className="text-md text-pretty text-muted">
          Put a topic on the cue card and AI writes the title, the questions and
          the answers.
        </p>
      </div>
    );

  const { id, title, questions } = show;
  const hiddenCount = questions.length - PREVIEW_COUNT;

  return (
    <section
      aria-labelledby="written-show"
      className="flex flex-col gap-3.5 rounded-card bg-stage p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h2 id="written-show" className="font-display text-xl text-spotlight">
          Your show is written
        </h2>
        <span className="text-sm text-muted">{countQuestions(questions.length)}</span>
      </div>
      <p className="text-lead leading-snug font-extrabold break-words">{title}</p>
      <ol className="flex flex-col gap-3.5">
        {questions.slice(0, PREVIEW_COUNT).map((question, i) => (
          <QuestionRow as="li" key={i} number={i + 1}>
            {question.text}
          </QuestionRow>
        ))}
      </ol>
      {hiddenCount > 0 && (
        <p className="text-center text-sm text-muted">
          + {countQuestions(hiddenCount, "more ")}
        </p>
      )}
      <div className="flex flex-wrap justify-end gap-2.5 border-t border-line-soft pt-4">
        <Button variant="outline" to={`/create/${id}`}>
          Edit show
        </Button>
        <Button disabled={isStartingGame} onClick={() => startGame(id)}>
          {isStartingGame ? "Opening the lobby..." : "Play now"}
        </Button>
      </div>
    </section>
  );
}

function QuestionRow({ as = "div", number, children }) {
  const Element = as;

  return (
    <Element className="flex items-center gap-3.5 rounded-row bg-backstage px-4.5 py-4">
      <span
        aria-hidden="true"
        className="w-8 shrink-0 font-display text-lg text-spotlight"
      >
        {String(number).padStart(2, "0")}
      </span>
      <span className="min-w-0 flex-1 text-base leading-snug font-semibold break-words">
        {children}
      </span>
    </Element>
  );
}

function countQuestions(count, qualifier = "") {
  return `${count} ${qualifier}${count === 1 ? "question" : "questions"}`;
}
