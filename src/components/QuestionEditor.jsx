import { useId, useState } from "react";
import { HiChevronDown, HiChevronUp, HiOutlineTrash } from "react-icons/hi2";
import { ANSWER_LETTERS } from "../utils/constants";
import { replaceAt } from "../utils/questions";
import Button from "./Button";
import ConfirmAction from "./ConfirmAction";
import CueCard from "./CueCard";
import FormRow from "./FormRow";
import { Textarea } from "./Input";
import LetterBadge from "./LetterBadge";
import Modal from "./Modal";
import PointsStepper from "./PointsStepper";
import Tag from "./Tag";

// One line of the rundown. Opens into a cue card for editing.
// The line shows `question` and the card edits `draft`. `notice` replaces the
// answer on the line. onSubmit and renderActions receive a function that
// closes the card.
export default function QuestionEditor({
  question,
  draft,
  number,
  notice,
  isDeleting,
  onChange,
  onDelete,
  onSubmit,
  renderActions,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasToggled, setHasToggled] = useState(false);
  const radioName = useId();

  const paddedNumber = String(number).padStart(2, "0");

  // The row and the card swap places, so keyboard focus moves to the new one
  function toggle() {
    setIsOpen((open) => !open);
    setHasToggled(true);
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(toggle);
  }

  if (!isOpen)
    return (
      <button
        type="button"
        aria-expanded={false}
        autoFocus={hasToggled}
        onClick={toggle}
        className="flex w-full cursor-pointer items-center gap-3 rounded-tile bg-stage px-4.5 py-4 text-left hover:bg-line sm:gap-4"
      >
        <span className="w-9 shrink-0 font-display text-lg text-spotlight">
          {paddedNumber}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="text-md leading-snug font-extrabold break-words">
            {question.text}
          </span>
          <span className="text-sm break-words text-muted">
            {notice ? (
              <span className="font-semibold text-coral">{notice}</span>
            ) : (
              `Answer: ${question.options[question.answer]}`
            )}
            <span className="sm:hidden"> · {question.points} pts</span>
          </span>
        </span>
        <Tag tone="gold" className="max-sm:hidden">
          {question.points} PTS
        </Tag>
        <HiChevronDown aria-hidden="true" className="size-5 shrink-0 text-muted" />
      </button>
    );

  return (
    <CueCard
      as="form"
      noValidate
      aria-label={`Question ${number}`}
      onSubmit={handleSubmit}
      className="my-2.5 flex flex-col gap-5 p-4 md:p-7"
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-lg">Question {paddedNumber}</h3>
        <div className="flex items-center gap-2">
          <Modal>
            <Modal.Open opens="delete-question">
              <Button
                variant="cueDanger"
                size="sm"
                disabled={isDeleting}
              >
                <HiOutlineTrash aria-hidden="true" className="size-4.5" />
                {isDeleting ? "Deleting..." : "Delete"}
              </Button>
            </Modal.Open>
            <Modal.Window name="delete-question">
              <ConfirmAction
                kicker={`Delete question ${paddedNumber}?`}
                title={question.text}
                description="This removes it from the show for good."
                confirmLabel="Delete question"
                cancelLabel="Keep it"
                onAction={onDelete}
              />
            </Modal.Window>
          </Modal>
          <button
            type="button"
            aria-label="Close question"
            aria-expanded={true}
            autoFocus
            onClick={toggle}
            className="flex size-11 cursor-pointer items-center justify-center rounded-field bg-cue-well hover:bg-cue-rule"
          >
            <HiChevronUp className="size-5" />
          </button>
        </div>
      </div>

      <FormRow label="Question">
        <Textarea
          rows={2}
          value={draft.text}
          onChange={(e) => onChange("text", e.target.value)}
          className="text-xl! font-semibold!"
        />
      </FormRow>

      <fieldset className="flex min-w-0 flex-col gap-2.5">
        <legend className="mb-2 text-sm font-extrabold">
          Answers{" "}
          <span className="font-normal text-cue-muted">
            · mark the correct one
          </span>
        </legend>
        {draft.options.map((option, i) => {
          const letter = ANSWER_LETTERS[i];
          const isCorrect = draft.answer === i;

          return (
            <div
              key={i}
              className={`flex items-center gap-2 rounded-row p-2 sm:gap-3 sm:pl-2.5 ${
                isCorrect
                  ? "bg-correct-tint inset-ring-2 inset-ring-correct"
                  : "bg-cue-row"
              }`}
            >
              <LetterBadge letter={letter} tone={isCorrect ? "correct" : "ink"} />
              <input
                aria-label={`Answer ${letter}`}
                value={option}
                onChange={(e) =>
                  onChange("options", replaceAt(draft.options, i, e.target.value))
                }
                className="h-11 min-w-0 flex-1 rounded-chip bg-white px-3.5 text-md font-semibold"
              />
              <label
                className={`flex min-h-11 cursor-pointer items-center gap-2 px-2.5 text-sm font-extrabold ${
                  isCorrect ? "text-correct" : "text-cue-muted"
                }`}
              >
                <input
                  type="radio"
                  name={radioName}
                  aria-label={`${letter} is correct`}
                  checked={isCorrect}
                  onChange={() => onChange("answer", i)}
                  className="size-5 accent-correct"
                />
                <span className="max-sm:hidden">Correct</span>
              </label>
            </div>
          );
        })}
      </fieldset>

      <div className="flex flex-wrap items-end justify-between gap-4 border-t-2 border-cue-rule pt-5">
        <div className="flex flex-col gap-2 text-sm font-extrabold">
          <span>Points</span>
          <PointsStepper
            value={draft.points}
            onChange={(points) => onChange("points", points)}
          />
        </div>
        <div className="flex flex-wrap gap-2.5">
          {renderActions(toggle)}
        </div>
      </div>
    </CueCard>
  );
}
