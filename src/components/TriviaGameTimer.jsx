const RADIUS = 42;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const URGENT_SECONDS = 5;

export function TimerRing({ timeRemaining, duration }) {
  const isUrgent = timeRemaining <= URGENT_SECONDS;

  return (
    <div className="flex items-center gap-4">
      <span className="text-label font-semibold text-muted">Time left</span>
      <div
        role="timer"
        aria-label={`${timeRemaining} seconds left`}
        className="relative flex size-24 items-center justify-center"
      >
        <svg aria-hidden="true" viewBox="0 0 96 96" className="absolute inset-0">
          <circle
            cx="48"
            cy="48"
            r={RADIUS}
            strokeWidth="8"
            className="fill-stage stroke-line"
          />
          {timeRemaining > 0 && (
            <circle
              cx="48"
              cy="48"
              r={RADIUS}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE * (1 - timeRemaining / duration)}
              transform="rotate(-90 48 48)"
              className={`fill-none transition-[stroke-dashoffset] duration-1000 ease-linear ${
                isUrgent ? "stroke-buzzer-bright" : "stroke-spotlight"
              }`}
            />
          )}
        </svg>
        <span
          className={`relative font-display text-4xl ${
            isUrgent ? "text-coral" : "text-spotlight"
          }`}
        >
          {timeRemaining}
        </span>
      </div>
    </div>
  );
}

export function TimerBar({ timeRemaining, duration }) {
  return (
    <div
      role="timer"
      aria-label={`${timeRemaining} seconds left`}
      className="h-2 overflow-hidden rounded-full bg-line"
    >
      <div
        style={{ width: `${(timeRemaining / duration) * 100}%` }}
        className={`h-full rounded-full transition-[width] duration-1000 ease-linear ${
          timeRemaining <= URGENT_SECONDS ? "bg-buzzer-bright" : "bg-spotlight"
        }`}
      />
    </div>
  );
}
