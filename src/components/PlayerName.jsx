// Long names are cut short, but "(you)" always shows
export default function PlayerName({ name, isYou }) {
  return (
    <span className="flex min-w-0 flex-1 gap-1.5 text-lead font-extrabold">
      <span className="truncate">{name}</span>
      {isYou && <span className="shrink-0">(you)</span>}
    </span>
  );
}
