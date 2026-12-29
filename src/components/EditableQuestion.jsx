import { useState } from "react";
import toast from "react-hot-toast";
import { useDeleteQuestion, useUpdateQuestion } from "../hooks/useQuestions";
import { findQuestionProblem } from "../utils/questions";
import Button from "./Button";
import QuestionEditor from "./QuestionEditor";

const EDITABLE_FIELDS = ["text", "options", "answer", "points"];

// A question in a saved show. Changes are saved one question at a time.
export default function EditableQuestion({ question, number }) {
  const [draft, setDraft] = useState(question);
  const { updateQuestion, isUpdatingQuestion } = useUpdateQuestion();
  const { deleteQuestion, isDeletingQuestion } = useDeleteQuestion();

  const hasUnsavedChanges = EDITABLE_FIELDS.some(
    (field) => String(draft[field]) !== String(question[field])
  );

  function handleSave() {
    const problem = findQuestionProblem(draft);
    if (problem) {
      toast.error(problem);
      return;
    }
    updateQuestion({ id: question.id, question: draft });
  }

  return (
    <QuestionEditor
      question={question}
      draft={draft}
      number={number}
      notice={hasUnsavedChanges ? "Unsaved changes" : null}
      isDeleting={isDeletingQuestion}
      onChange={(field, value) =>
        setDraft((prev) => ({ ...prev, [field]: value }))
      }
      onDelete={() => deleteQuestion(question.id)}
      onSubmit={handleSave}
      renderActions={(close) => (
        <>
          <Button
            variant="cueOutline"
            onClick={() => {
              setDraft(question);
              close();
            }}
          >
            Discard changes
          </Button>
          <Button type="submit" variant="ink" disabled={isUpdatingQuestion}>
            {isUpdatingQuestion ? "Saving..." : "Save question"}
          </Button>
        </>
      )}
    />
  );
}
