import EditableQuestion from "./EditableQuestion";
import EmptyStage from "./EmptyStage";

export default function QuestionList({ questions }) {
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
            <li key={question.id}>
              <EditableQuestion question={question} number={i + 1} />
            </li>
          ))}
        </ol>
      ) : (
        <EmptyStage>No questions yet. Write the first one below.</EmptyStage>
      )}
    </section>
  );
}
