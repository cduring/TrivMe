export default function Kicker({ className = "", children }) {
  return (
    <p
      className={`font-display text-sm tracking-kicker text-coral uppercase ${className}`}
    >
      {children}
    </p>
  );
}
