import { findQuestionProblem } from "../utils/questions";
import Button from "./Button";
import QuestionEditor from "./QuestionEditor";

// A question in a show that isn't saved yet. Every change goes straight into
// the draft, so saving the show can't miss edits in an open card.
export default function DraftQuestion({ question, number, onChange, onDelete }) {
  return (
    <QuestionEditor
      question={question}
      draft={question}
      number={number}
      notice={findQuestionProblem(question)}
      onChange={(field, value) => onChange({ ...question, [field]: value })}
      onDelete={onDelete}
      onSubmit={(close) => close()}
      renderActions={() => (
        <Button type="submit" variant="ink">
          Done
        </Button>
      )}
    />
  );
}
