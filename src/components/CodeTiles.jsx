export default function CodeTiles({ code }) {
  return (
    <div role="img" aria-label={`Game code ${code}`} className="flex gap-1.5 sm:gap-2.5">
      {String(code)
        .split("")
        .map((digit, i) => (
          <span
            key={i}
            className="flex aspect-3/4 max-w-21 flex-1 items-center justify-center rounded-row bg-stage font-display text-code leading-none text-spotlight inset-ring-3 inset-ring-rim nth-3:mr-2 sm:nth-3:mr-5"
          >
            {digit}
          </span>
        ))}
    </div>
  );
}
