import { useState } from "react";
import toast from "react-hot-toast";
import { useCreateQuestions } from "../hooks/useQuestions";
import { findQuestionProblem, replaceAt } from "../utils/questions";
import Button from "./Button";
import QuestionItem from "./QuestionItem";

const blankQuestion = {
  text: "",
  options: ["", "", "", ""],
  answer: null,
  points: 20,
};

// Drafts for the end of the rundown, saved together
export default function NewQuestions({ gameId, userId, firstNumber }) {
  const [drafts, setDrafts] = useState([blankQuestion]);
  const { createQuestions, isCreatingQuestions } = useCreateQuestions(gameId);

  function handleSave() {
    for (const [i, draft] of drafts.entries()) {
      const problem = findQuestionProblem(draft);
      if (problem) {
        toast.error(`Question ${firstNumber + i}: ${problem.toLowerCase()}`);
        return;
      }
    }

    createQuestions(
      drafts.map((draft) => ({ ...draft, gameId, user_id: userId })),
      { onSuccess: () => setDrafts([blankQuestion]) }
    );
  }

  return (
    <section
      aria-labelledby="new-questions"
      className="flex flex-col gap-4.5 rounded-panel border-2 border-dashed border-rim p-4 md:p-7"
    >
      <div className="flex flex-col gap-1">
        <h2 id="new-questions" className="font-display text-2xl leading-tight">
          Add new questions
        </h2>
        <p className="text-label text-muted">
          Build them one at a time, then save them all together.
        </p>
      </div>
      <fieldset
        disabled={isCreatingQuestions}
        className="flex min-w-0 flex-col gap-4.5 disabled:opacity-60"
      >
        {drafts.map((draft, i) => (
          <QuestionItem
            key={i}
            question={draft}
            number={firstNumber + i}
            onChange={(updated) => 
              setDrafts((prev) => replaceAt(prev, i, updated))
            }
            onDelete={() => setDrafts((prev) => prev.filter((_, j) => j !== i))}
          />
        ))}
      </fieldset>
      <div className="flex flex-wrap justify-end gap-3">
        <Button
          variant="outline"
          disabled={isCreatingQuestions}
          onClick={() => setDrafts((prev) => [...prev, blankQuestion])}
        >
          {drafts.length > 0 ? "+ Add another question" : "+ Add a question"}
        </Button>
        {drafts.length > 0 && (
          <Button disabled={isCreatingQuestions} onClick={handleSave}>
            {isCreatingQuestions ? "Saving..." : "Save new questions"}
          </Button>
        )}
      </div>
    </section>
  );
}
