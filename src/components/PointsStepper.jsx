const STEP = 5;

const stepButton =
  "size-11 shrink-0 cursor-pointer rounded-field border-2 border-ink bg-white text-xl font-extrabold text-ink hover:bg-cue-well";

export function PointsInput({ value, onChange, ...props }) {
  return (
    <input
      inputMode="numeric"
      value={value}
      onChange={(e) => onChange(parseInt(e.target.value) || 0)}
      className="h-11 w-16 rounded-field border-2 border-ink bg-white text-center font-display text-lg text-ink"
      {...props}
    />
  );
}

export default function PointsStepper({ value, onChange }) {
  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        aria-label="Fewer points"
        className={stepButton}
        onClick={() => onChange(Math.max(STEP, value - STEP))}
      >
        −
      </button>
      <PointsInput aria-label="Points" value={value} onChange={onChange} />
      <button
        type="button"
        aria-label="More points"
        className={stepButton}
        onClick={() => onChange(value + STEP)}
      >
        +
      </button>
    </div>
  );
}
