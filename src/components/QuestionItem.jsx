import { HiXMark } from "react-icons/hi2";
import { ANSWER_LETTERS } from "../utils/constants";
import { replaceAt } from "../utils/questions";
import CueCard from "./CueCard";
import { Select, Textarea } from "./Input";
import LetterBadge from "./LetterBadge";
import { PointsInput } from "./PointsStepper";

// A new question that hasn't been saved yet
export default function QuestionItem({ question, number, onChange, onDelete }) {
  function handleChange(field, value) {
    onChange({ ...question, [field]: value });
  }

  return (
    <CueCard
      as="section"
      aria-label={`New question ${number}`}
      className="flex flex-col gap-3.5 p-4 shadow-none! md:p-5.5"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-display text-base">New question {number}</h3>
        <button
          type="button"
          aria-label={`Remove new question ${number}`}
          onClick={onDelete}
          className="flex size-11 cursor-pointer items-center justify-center rounded-field text-buzzer-dark hover:bg-cue-well"
        >
          <HiXMark className="size-5" />
        </button>
      </div>
      <Textarea
        aria-label="Question"
        rows={2}
        placeholder="Type your question"
        value={question.text}
        onChange={(e) => handleChange("text", e.target.value)}
        className="border-cue-edge!"
      />
      <div className="grid gap-2.5 sm:grid-cols-2">
        {question.options.map((option, i) => (
          <label
            key={i}
            className="flex min-w-0 items-center gap-2.5 rounded-field border-2 border-cue-edge bg-white px-2.5 py-1 outline-offset-2 outline-ink has-focus-visible:outline-3"
          >
            <LetterBadge letter={ANSWER_LETTERS[i]} tone="blank" size="sm" />
            <input
              aria-label={`Answer ${ANSWER_LETTERS[i]}`}
              placeholder={`Answer ${ANSWER_LETTERS[i]}`}
              value={option}
              onChange={(e) =>
                handleChange("options", replaceAt(question.options, i, e.target.value))
              }
              className="h-10 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-cue-placeholder"
            />
          </label>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-4 text-sm font-extrabold">
        <label className="flex items-center gap-2">
          Correct answer
          <Select
            value={question.answer ?? ""}
            onChange={(e) =>
              handleChange(
                "answer",
                e.target.value === "" ? null : Number(e.target.value)
              )
            }
            className="w-33"
          >
            <option value="">Choose…</option>
            {question.options.map((_, i) => (
              <option key={i} value={i}>
                {ANSWER_LETTERS[i]}
              </option>
            ))}
          </Select>
        </label>
        <label className="flex items-center gap-2">
          Points
          <PointsInput
            value={question.points}
            onChange={(points) => handleChange("points", points)}
          />
        </label>
      </div>
    </CueCard>
  );
}
