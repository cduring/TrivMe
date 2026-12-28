// Phones drop bulbs 2 and 3 of every 4, which keeps the blink alternating
export default function BulbRow({ count = 18, className = "justify-between" }) {
  return (
    <div aria-hidden="true" className={`flex ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="size-3 animate-blink rounded-full bg-bulb shadow-bulb even:[animation-delay:.8s] motion-reduce:animate-none max-sm:nth-[4n+2]:hidden max-sm:nth-[4n+3]:hidden"
        />
      ))}
    </div>
  );
}
