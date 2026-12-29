import { useId } from "react";
import { useUpdateSession } from "../hooks/useSession";
import { QUESTION_DURATIONS } from "../utils/constants";

// The host's pick for how long each question lasts. Saves as soon as it changes.
export default function QuestionDurationField({ sessionId, duration }) {
  const name = useId();
  const { updateSession, isUpdating, variables } = useUpdateSession();
  const selected = isUpdating ? variables.updates.questionDuration : duration;

  // A saved time that isn't one of the presets still gets its own option
  const options = QUESTION_DURATIONS.includes(duration)
    ? QUESTION_DURATIONS
    : [...QUESTION_DURATIONS, duration].sort((a, b) => a - b);

  function handleChange(questionDuration) {
    // One save at a time, so an older pick can't land last
    if (isUpdating) return;
    updateSession({ id: sessionId, updates: { questionDuration } });
  }

  return (
    <fieldset>
      <legend className="mb-2.5 text-label font-extrabold">
        Time per question
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((seconds) => (
          <label
            key={seconds}
            className="relative flex min-h-11 min-w-14 flex-1 cursor-pointer items-center justify-center rounded-full bg-backstage px-3 text-label font-extrabold text-cue inset-ring-2 inset-ring-rim outline-offset-2 outline-spotlight has-checked:bg-spotlight has-checked:text-studio has-checked:inset-ring-spotlight has-focus-visible:outline-3"
          >
            <input
              type="radio"
              name={name}
              aria-label={`${seconds} seconds`}
              checked={selected === seconds}
              onChange={() => handleChange(seconds)}
              className="sr-only"
            />
            {seconds}s
          </label>
        ))}
      </div>
    </fieldset>
  );
}
