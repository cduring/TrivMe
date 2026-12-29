import { useEffect, useState } from "react";
import { countLabel } from "../utils/questions";
import BulbRow from "./BulbRow";
import Button from "./Button";
import ShowBanner from "./ShowBanner";

const SLOW_AFTER_MS = 12_000;
const BAR_WIDTHS = ["w-4/5", "w-3/5", "w-2/3"];

// The review page while AI is still writing. It's laid out like the finished
// show, so the title and questions appear where their placeholders were.
export default function WritingShow({ attempt, onCancel }) {
  const { prompt, numQuestions } = attempt;
  const [isSlow, setIsSlow] = useState(false);

  useEffect(function () {
    // The form that led here may have been scrolled down
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setIsSlow(true), SLOW_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="mx-auto flex w-full max-w-230 flex-col gap-9">
      <ShowBanner
        kicker="Writing your show..."
        title="Coming up next"
        description={<span className="line-clamp-3">{prompt}</span>}
        footer={<BulbRow count={14} className="mt-1 h-6.5 items-center gap-3" />}
      >
        {/* As tall as the finished show's buttons, so the rundown stays put */}
        <div className="flex flex-col justify-center md:min-h-47 md:min-w-48">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </ShowBanner>
      <section aria-labelledby="rundown" className="flex flex-col gap-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 id="rundown" className="font-display text-3xl">
            Rundown
          </h2>
          <p role="status" className="text-label text-muted">
            {isSlow
              ? "Still writing. This one is taking a little longer."
              : `Writing ${countLabel(numQuestions)}`}
          </p>
        </div>
        <div aria-hidden="true" className="flex flex-col gap-2.5">
          {Array.from({ length: numQuestions }, (_, i) => (
            <PlaceholderQuestion key={i} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}

// The same size as a closed question. The pulse runs down the list.
function PlaceholderQuestion({ index }) {
  const bar = "h-3 animate-pulse rounded-full motion-reduce:animate-none";
  const style = { animationDelay: `${index * 150}ms` };

  return (
    <div className="flex items-center gap-3 rounded-tile bg-stage px-4.5 py-4 sm:gap-4">
      <span className="w-9 shrink-0 font-display text-lg text-spotlight">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="flex h-12 min-w-0 flex-1 flex-col justify-around">
        <span
          style={style}
          className={`${bar} bg-rim ${BAR_WIDTHS[index % BAR_WIDTHS.length]}`}
        />
        <span style={style} className={`${bar} w-1/4 bg-line-soft`} />
      </span>
    </div>
  );
}
