import EditableQuestion from "./EditableQuestion";
import EmptyStage from "./EmptyStage";

// Longest wait before the last question lights up
const REVEAL_MS = 900;

// isRevealing lights the questions up one after another
export default function QuestionList({
  questions,
  isRevealing = false,
  emptyMessage = "No questions yet. Write the first one below.",
  renderQuestion = (question, number) => (
    <EditableQuestion question={question} number={number} />
  ),
}) {
  return (
    <section aria-labelledby="rundown" className="flex flex-col gap-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="rundown" className="font-display text-3xl">
          Rundown
        </h2>
        {questions.length > 0 && (
          <p className="text-label text-muted">Open a question to edit it</p>
        )}
      </div>
      {questions.length > 0 ? (
        <ol className="flex flex-col gap-2.5">
          {questions.map((question, i) => (
            <li
              key={question.id}
              className={
                isRevealing ? "animate-lights-up motion-reduce:animate-none" : ""
              }
              style={
                isRevealing
                  ? { animationDelay: `${(i / questions.length) * REVEAL_MS}ms` }
                  : undefined
              }
            >
              {renderQuestion(question, i + 1)}
            </li>
          ))}
        </ol>
      ) : (
        <EmptyStage>{emptyMessage}</EmptyStage>
      )}
    </section>
  );
}
