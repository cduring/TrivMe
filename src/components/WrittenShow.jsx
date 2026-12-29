import { countLabel } from "../utils/questions";
import BulbRow from "./BulbRow";
import Button from "./Button";

// The panel beside the cue card: empty, being written, or waiting for review
export default function WrittenShow({ draft, isWriting, onReview }) {
  if (isWriting)
    return (
      <div className="flex flex-col gap-3.5 rounded-card bg-stage p-6">
        <h2 className="font-display text-xl text-spotlight">
          Writing your show...
        </h2>
        <p className="text-label text-muted">
          You can look around while you wait.
        </p>
        <BulbRow count={14} className="justify-between py-2" />
        <div className="flex justify-end border-t border-line-soft pt-4">
          <Button to="/create/review">See how it's going</Button>
        </div>
      </div>
    );

  if (!draft)
    return (
      <div className="flex min-h-64 flex-col justify-center gap-2 rounded-card border-2 border-dashed border-rim p-6 text-center md:p-10">
        <h2 className="font-display text-xl">Your show goes here</h2>
        <p className="text-md text-pretty text-muted">
          Put a topic on the cue card and AI writes the title, the questions and
          the answers.
        </p>
      </div>
    );

  return (
    <section
      aria-labelledby="unsaved-show"
      className="flex flex-col gap-3.5 rounded-card bg-stage p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h2 id="unsaved-show" className="font-display text-xl text-spotlight">
          Your unsaved show
        </h2>
        <span className="text-sm text-muted">
          {countLabel(draft.questions.length)}
        </span>
      </div>
      <p className="text-lead leading-snug font-extrabold break-words">
        {draft.title}
      </p>
      <p className="text-label text-muted">
        Review it and save it to keep it. Writing a new show replaces it.
      </p>
      <div className="flex justify-end border-t border-line-soft pt-4">
        <Button to="/create/review" onClick={onReview}>
          Continue reviewing
        </Button>
      </div>
    </section>
  );
}
